import express from 'express'
import fs from 'fs'
import path from 'path'
import {
  Product,
  PricePoint,
  StoreData,
  StoreId,
  CategoryId,
  CATEGORY_IDS,
  STORE_IDS,
  SearchResult,
  SearchStoreStatus
} from '../shared/types'

import { SEED_DEFS } from './seedData'
import { assertSafePublicUrl, fetchSafePublicUrl } from './safeFetch'
import { searchCatalog } from '../shared/search'

const app = express()
const PORT = Number(process.env.PORT || 3000)

app.use(express.json({ limit: '1mb' }))
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'SAMEORIGIN')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  const origin = req.headers.origin
  const allowedOrigins = new Set([
    'https://morgadoxss.github.io',
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173'
  ])
  if (typeof origin === 'string' && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }
  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }
  next()
})

const MAX_HISTORY_POINTS = 180
const rateBuckets = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now()
  if (rateBuckets.size > 500) {
    for (const [k, b] of rateBuckets.entries()) {
      if (now > b.resetAt) rateBuckets.delete(k)
    }
  }
  const bucket = rateBuckets.get(key)
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  if (bucket.count >= maxRequests) return false
  bucket.count += 1
  return true
}

function getClientIp(req: express.Request): string {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return fwd || req.socket.remoteAddress || 'unknown'
}

function pushPricePoint(p: Product, point: PricePoint): void {
  p.history.push(point)
  if (p.history.length > MAX_HISTORY_POINTS) {
    p.history = p.history.slice(-MAX_HISTORY_POINTS)
  }
}

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', '..', 'data')
const DATA_FILE = path.join(DATA_DIR, 'store.json')

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

// Exemplos na linha do projeto: eletrônicos de consumo, peças e periféricos
// de PC, consoles e jogos, casa inteligente, eletros de cozinha, áudio e
// gadgets. Os dados vivem em ./seedData.ts (gerado por scripts/harvest.mjs
// a partir das buscas das lojas): cada exemplo tem link real da página do
// produto, e os colhidos já nascem com o preço verificado como primeira
// entrada do histórico — nunca preço inventado, o preço só aparece depois
// de uma leitura real da loja.
function seedExamples(): Product[] {
  const now = new Date().toISOString()
  return SEED_DEFS.map((d, i) => ({
    id: `${uid()}-ex${i + 1}`,
    name: d.name,
    store: d.store,
    url: d.url,
    targetPrice: d.targetPrice,
    category: d.category,
    imageUrl: d.imageUrl ?? null,
    createdAt: now,
    example: true,
    history:
      d.price !== undefined
        ? [{ price: d.price, checkedAt: d.checkedAt ?? now, source: 'auto' as const }]
        : [],
    lastError: null,
    lastCheckedAt: d.price !== undefined ? (d.checkedAt ?? now) : null
  }))
}

function loadStore(): StoreData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8')
      const parsed = JSON.parse(raw) as StoreData
      if (parsed && Array.isArray(parsed.products)) return parsed
    }
  } catch {
    // corrupted file: start fresh below
  }
  const seeded: StoreData = { products: seedExamples() }
  saveStore(seeded)
  return seeded
}

function saveStore(data: StoreData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  const tmpFile = `${DATA_FILE}.${process.pid}.${Date.now()}.tmp`
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8')
  fs.renameSync(tmpFile, DATA_FILE)
}

let store: StoreData = loadStore()

// ---------- price + image fetching ----------

const FETCH_TIMEOUT_MS = 15000
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'

// Tentativas quando a loja limita as consultas (503/429): a Amazon faz
// isso quando o IP pede muitas páginas seguidas — o limite costuma ser
// temporário, então espera e tenta de novo antes de desistir.
// Verificação avulsa ("Verificar este"): até 3 tentativas (10s, 30s).
// Lotes ("Verificar preços agora" e boot): esperas menores para o lote
// não demorar minutos.
const PRICE_CHECK_RETRY_DELAYS_MS = [10_000, 30_000]
const BATCH_RETRY_DELAYS_MS = [5_000, 15_000]
// Espaçamento entre verificações: depois de um produto da Amazon, espera
// antes do próximo — a loja vê um fio, não uma enxurrada. As outras lojas
// (Americanas/Carrefour, APIs VTEX) aguentam o ritmo.
const AMAZON_GAP_MS = 4000

async function fetchText(url: string): Promise<{ status: number; text: string }> {
  const res = await fetchSafePublicUrl(
    url,
    {
      headers: {
        'User-Agent': UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
      }
    },
    FETCH_TIMEOUT_MS
  )
  const text = await res.text()
  return { status: res.status, text }
}

function parseBRL(raw: string): number | null {
  const cleaned = raw.replace(/[^\d.,]/g, '').trim()
  if (!cleaned) return null
  // "1.234,56" -> 1234.56 ; "1234,56" -> 1234.56 ; "1234.56" -> 1234.56
  let normalized: string
  if (cleaned.includes(',')) {
    normalized = cleaned.replace(/\./g, '').replace(',', '.')
  } else {
    normalized = cleaned
  }
  const n = Number(normalized)
  return Number.isFinite(n) && n > 0 ? n : null
}

function jsonLdBlocks(html: string): unknown[] {
  const out: unknown[] = []
  const tags = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
  if (!tags) return out
  for (const tag of tags) {
    const inner = tag.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '')
    try {
      const data = JSON.parse(inner)
      if (Array.isArray(data)) out.push(...data)
      else out.push(data)
    } catch {
      // ignore malformed blocks
    }
  }
  return out
}

function extractPriceFromHtml(html: string, url: string): number | null {
  // 1) JSON-LD offers.price
  for (const item of jsonLdBlocks(html)) {
    const offers = (item as { offers?: unknown })?.offers
    const list = Array.isArray(offers) ? offers : offers ? [offers] : []
    for (const offer of list) {
      const o = offer as { price?: unknown }
      if (o?.price !== undefined && o?.price !== null) {
        const p = parseBRL(String(o.price))
        if (p !== null) return p
      }
    }
  }
  // 2) meta tags
  const metaPatterns = [
    /<meta[^>]*property=["']product:price:amount["'][^>]*content=["']([\d.,]+)["']/i,
    /<meta[^>]*property=["']og:price:amount["'][^>]*content=["']([\d.,]+)["']/i,
    /<meta[^>]*itemprop=["']price["'][^>]*content=["']([\d.,]+)["']/i
  ]
  for (const re of metaPatterns) {
    const m = html.match(re)
    if (m) {
      const p = parseBRL(m[1])
      if (p !== null) return p
    }
  }
  // 3) Amazon: "priceAmount":230.90 no JSON embutido
  const amount = html.match(/"priceAmount"\s*:\s*"?([\d]+(?:[.,][\d]{1,2})?)"?/i)
  if (amount) {
    const p = parseBRL(amount[1])
    if (p !== null) return p
  }
  // Na Amazon, os passos genéricos abaixo só valem dentro da região da caixa
  // de compra (marcador corePrice). O primeiro a-price-whole ou o primeiro
  // "R$" da página pode ser de um carrossel ("quem viu também comprou") e não
  // do produto — já aconteceu com o Xbox Series S, que leu R$ 389,00 de outro
  // produto do carrossel enquanto o preço do console nem estava no HTML.
  if (/amazon\./i.test(url)) {
    const coreIdx = html.indexOf('corePrice')
    if (coreIdx === -1) return null
    const region = html.slice(coreIdx, coreIdx + 60000)
    // 4) Amazon: preço dividido em whole + fraction
    const whole = region.match(/a-price-whole[^>]*>\s*([\d.]+)/i)
    if (whole) {
      const frac = region.match(/a-price-fraction[^>]*>\s*(\d{2})/i)
      const p = parseBRL(`${whole[1]},${frac ? frac[1] : '00'}`)
      if (p !== null) return p
    }
    // 5) common "price": 1234.56 patterns in embedded JSON
    const jsonPrice = region.match(/"price"\s*:\s*"?([\d]+[.,][\d]{2})"?/i)
    if (jsonPrice) {
      const p = parseBRL(jsonPrice[1])
      if (p !== null) return p
    }
    // 6) R$ 1.234,56 visible in the page
    const brl = region.match(/R\$\s*([\d]{1,3}(?:\.[\d]{3})*,[\d]{2})/)
    if (brl) {
      const p = parseBRL(brl[1])
      if (p !== null) return p
    }
    return null
  }
  // 4) preço dividido em whole + fraction (lojas não-Amazon)
  const whole = html.match(/a-price-whole[^>]*>\s*([\d.]+)/i)
  if (whole) {
    const frac = html.match(/a-price-fraction[^>]*>\s*(\d{2})/i)
    const p = parseBRL(`${whole[1]},${frac ? frac[1] : '00'}`)
    if (p !== null) return p
  }
  // 5) common "price": 1234.56 patterns in embedded JSON
  const jsonPrice = html.match(/"price"\s*:\s*"?([\d]+[.,][\d]{2})"?/i)
  if (jsonPrice) {
    const p = parseBRL(jsonPrice[1])
    if (p !== null) return p
  }
  // 6) R$ 1.234,56 visible in the page
  const brl = html.match(/R\$\s*([\d]{1,3}(?:\.[\d]{3})*,[\d]{2})/)
  if (brl) {
    const p = parseBRL(brl[1])
    if (p !== null) return p
  }
  return null
}

function cleanImageUrl(u: string): string {
  // VTEX serve miniaturas como /ids/123-96-96/foto.jpg — tira o tamanho e
  // fica a imagem original.
  return u.replace(/(\/arquivos\/ids\/\d+)-\d+-\d+(\/)/, '$1$2')
}

function extractImageFromHtml(html: string): string | null {
  // 1) og:image / twitter:image (qualquer ordem dos atributos) / image_src
  const metaRes = [
    /<meta[^>]*(?:property|name)=["'](?:og:image|twitter:image)["'][^>]*content=["']([^"']+)["']/i,
    /<meta[^>]*content=["']([^"']+)["'][^>]*(?:property|name)=["'](?:og:image|twitter:image)["']/i,
    /<link[^>]*rel=["']image_src["'][^>]*href=["']([^"']+)["']/i
  ]
  for (const re of metaRes) {
    const m = html.match(re)
    if (m && /^https?:\/\//i.test(m[1])) return cleanImageUrl(m[1])
  }
  // 2) JSON-LD image (string, array ou objeto com url)
  for (const item of jsonLdBlocks(html)) {
    const img = (item as { image?: unknown })?.image
    if (typeof img === 'string' && /^https?:\/\//i.test(img)) return cleanImageUrl(img)
    if (Array.isArray(img) && typeof img[0] === 'string' && /^https?:\/\//i.test(img[0])) {
      return cleanImageUrl(img[0])
    }
    if (img && typeof img === 'object' && typeof (img as { url?: unknown }).url === 'string') {
      const u = (img as { url: string }).url
      if (/^https?:\/\//i.test(u)) return cleanImageUrl(u)
    }
  }
  // 3) Amazon: galeria de imagens (colorImages large/hiRes)
  const amz = html.match(
    /"(?:large|hiRes)"\s*:\s*"(https:\/\/m\.media-amazon\.com\/images\/I\/[^"]+\.(?:jpg|png|webp))"/i
  )
  if (amz) return amz[1]
  // 4) VTEX (Americanas, Carrefour e outras): imagem do produto no HTML
  const vtex = html.match(
    /"(https:\/\/(?:[\w-]+\.)?vtexassets\.com\/arquivos\/ids\/\d+(?:-\d+-\d+)?\/[^"\\]+\.(?:jpg|png|webp))"/i
  )
  if (vtex) return cleanImageUrl(vtex[1])
  return null
}

interface FetchResult {
  price: number | null
  imageUrl: string | null
  error: string | null
}

async function fetchPageData(
  url: string,
  retryDelays: number[] = PRICE_CHECK_RETRY_DELAYS_MS
): Promise<FetchResult> {
  for (let attempt = 0; ; attempt++) {
    let status = 0
    let text = ''
    try {
      const r = await fetchText(url)
      status = r.status
      text = r.text
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'erro de rede'
      if (msg.toLowerCase().includes('abort')) {
        return { price: null, imageUrl: null, error: 'A loja demorou demais para responder (tempo esgotado).' }
      }
      return { price: null, imageUrl: null, error: `Não consegui acessar a página da loja (${msg}).` }
    }
    // 503/429: a loja limitou as consultas (a Amazon faz isso quando o IP
    // pede muitas páginas seguidas). Espera e tenta de novo — se ainda
    // falhar depois de todas as tentativas, cai no erro honesto abaixo,
    // sem inventar preço.
    if ((status === 503 || status === 429) && attempt < retryDelays.length) {
      await new Promise((r) => setTimeout(r, retryDelays[attempt]))
      continue
    }
    if (status === 403 || status === 401) {
      return { price: null, imageUrl: null, error: 'A loja bloqueou a leitura automática (acesso negado).' }
    }
    if (status === 404) {
      return { price: null, imageUrl: null, error: 'Página do produto não encontrada (404).' }
    }
    if (status === 429) {
      return { price: null, imageUrl: null, error: 'A loja limitou as consultas (muitas requisições). Tente mais tarde.' }
    }
    if (status >= 400) {
      return { price: null, imageUrl: null, error: `A loja respondeu com erro HTTP ${status}.` }
    }
    if (/captcha/i.test(text) && !/price/i.test(text.slice(0, 20000))) {
      return { price: null, imageUrl: null, error: 'A loja pediu verificação de robô (CAPTCHA).' }
    }
    const price = extractPriceFromHtml(text, url)
    const imageUrl = extractImageFromHtml(text)
    if (price === null) {
      return {
        price: null,
        imageUrl,
        error: 'Não consegui encontrar o preço na página (a loja pode ter mudado o layout).'
      }
    }
    return { price, imageUrl, error: null }
  }
}

async function fetchJson(url: string, referer?: string): Promise<unknown> {
  const headers: Record<string, string> = {
    'User-Agent': UA,
    Accept: 'application/json',
    'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
  }
  if (referer) headers.Referer = referer
  const res = await fetchSafePublicUrl(url, { headers }, FETCH_TIMEOUT_MS)
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`) as Error & { status?: number }
    err.status = res.status
    throw err
  }
  return (await res.json()) as unknown
}

function decodeHtmlEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim()
}

// ---------- busca de produtos nas lojas (estilo Buscapé) ----------

interface StoreSearchOutcome {
  results: SearchResult[]
  error: string | null
}

function searchErrorMessage(e: unknown): string {
  const status = (e as { status?: number } | null)?.status
  if (status === 403 || status === 401) return 'A loja bloqueou a busca automática (acesso negado).'
  if (status === 429) return 'A loja limitou as consultas (muitas requisições). Tente mais tarde.'
  if (status) return `A loja respondeu com erro HTTP ${status}.`
  const msg = e instanceof Error ? e.message : ''
  if (msg.toLowerCase().includes('abort')) return 'A loja demorou demais para responder.'
  return 'Não consegui buscar nessa loja agora.'
}

function parseAmazonSearch(html: string, out: SearchResult[] = [], limit = 30): SearchResult[] {
  const seen = new Set<string>(out.map((r) => r.url))
  const blocks = html.split('data-component-type="s-search-result"')
  for (const block of blocks.slice(1)) {
    if (out.length >= limit) break
    const asinMatch = block.match(/data-asin="([A-Z0-9]{10})"/)
    if (!asinMatch) continue
    const asin = asinMatch[1]
    const url = `https://www.amazon.com.br/dp/${asin}`
    if (seen.has(url)) continue
    const titleMatch = block.match(/<h2[^>]*>\s*<span[^>]*>([^<]{5,300})<\/span>/)
    if (!titleMatch) continue
    const name = decodeHtmlEntities(titleMatch[1])
    if (!name || /patrocinado/i.test(name)) continue
    // Foto: tag img.s-image (src ou data-src); prefere versão maior.
    const imgTag = block.match(/<img[^>]*class="s-image"[^>]*>/)
    let imageUrl: string | null = null
    if (imgTag) {
      const src = imgTag[0].match(/(?:data-src|src)="([^"]+)"/)
      if (src && /^https?:\/\//i.test(src[1])) {
        imageUrl = src[1].replace('_AC_UL320_', '_AC_SL500_')
      }
    }
    // Preço: primeiro a-price do bloco (o preço do produto, não do carrossel).
    const priceMatch = block.match(
      /<span class="a-price"[^>]*>\s*<span class="a-offscreen">([^<]+)<\/span>/
    )
    const price = priceMatch ? parseBRL(priceMatch[1]) : null
    if (price === null) continue
    seen.add(url)
    out.push({ name, store: 'amazon', price, imageUrl, url })
  }
  return out
}

interface VtexProduct {
  productName?: unknown
  link?: unknown
  linkText?: unknown
  priceRange?: { sellingPrice?: { lowPrice?: unknown } }
  items?: {
    images?: { imageUrl?: unknown }[]
    sellers?: { commertialOffer?: { Price?: unknown; AvailableQuantity?: unknown } }[]
  }[]
}

function parseVtexProducts(data: unknown, baseUrl: string): SearchResult[] {
  const out: SearchResult[] = []
  const seen = new Set<string>()
  const products = (data as { products?: unknown })?.products
  if (!Array.isArray(products)) return out
  for (const raw of products) {
    if (out.length >= 30) break
    const p = raw as VtexProduct
    if (typeof p.productName !== 'string' || !p.productName.trim()) continue
    const priceRaw = p.priceRange?.sellingPrice?.lowPrice
    const price = typeof priceRaw === 'number' && priceRaw > 0 ? priceRaw : null
    if (price === null) continue
    const link = typeof p.link === 'string' ? p.link : ''
    if (!link) continue
    const url = /^https?:\/\//i.test(link) ? link : baseUrl + link
    if (seen.has(url)) continue
    const imageUrl =
      typeof p.items?.[0]?.images?.[0]?.imageUrl === 'string'
        ? (p.items[0].images[0].imageUrl as string)
        : null
    seen.add(url)
    out.push({ name: p.productName.trim(), store: 'americanas', price, imageUrl, url })
  }
  return out
}

async function searchAmazon(query: string): Promise<StoreSearchOutcome> {
  // A Amazon às vezes devolve 503 na busca quando o IP fez muitas
  // consultas seguidas — tenta de novo uma vez antes de desistir.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const url = `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}`
      const { status, text } = await fetchText(url)
      if (status === 503 || status === 429) {
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 2000))
          continue
        }
        return {
          results: [],
          error: 'A loja limitou as consultas (muitas requisições). Tente mais tarde.'
        }
      }
      if (status === 403 || status === 401) {
        return { results: [], error: 'A loja bloqueou a busca automática (acesso negado).' }
      }
      if (status >= 400) {
        return { results: [], error: `A loja respondeu com erro HTTP ${status}.` }
      }
      if (/captcha/i.test(text.slice(0, 20000)) && !/s-search-result/i.test(text)) {
        return { results: [], error: 'A loja pediu verificação de robô (CAPTCHA).' }
      }
      const results = parseAmazonSearch(text)
      // Página de bloqueio disfarçada: tem "captcha" no HTML e nenhum
      // resultado legível — diz isso em vez de fingir que não achou nada.
      if (results.length === 0 && /captcha/i.test(text)) {
        return { results: [], error: 'A loja pediu verificação de robô (CAPTCHA).' }
      }
      // A primeira página da busca traz ~16 resultados — se vieram menos
      // de 30, completa com as páginas 2 e 3 (sem duplicar: os links já
      // lidos são ignorados pelo parse). Cada página extra é uma requisição
      // a mais, então só pede a próxima se ainda faltar resultado — e se a
      // loja limitar (503/429), para por aí sem insistir.
      for (let page = 2; page <= 3 && results.length < 30; page++) {
        try {
          const next = await fetchText(
            `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}&page=${page}`
          )
          if (next.status === 200) {
            parseAmazonSearch(next.text, results)
          } else {
            break
          }
        } catch {
          // página extra não veio — fica só com o que já foi lido
          break
        }
      }
      return { results, error: null }
    } catch (e) {
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 2000))
        continue
      }
      return { results: [], error: searchErrorMessage(e) }
    }
  }
  return { results: [], error: 'Não consegui buscar nessa loja agora.' }
}

const AMERICANAS_BASE = 'https://www.americanas.com.br'
const CARREFOUR_BASE = 'https://www.carrefour.com.br'

async function searchVtexIntelligent(
  baseUrl: string,
  store: StoreId,
  query: string
): Promise<StoreSearchOutcome> {
  try {
    // Americanas entende melhor o termo com hífen; o Carrefour prefere o
    // termo com espaço (com hífen ele devolve zero resultados).
    const q = store === 'americanas' ? query.trim().replace(/\s+/g, '-') : query.trim()
    const url = `${baseUrl}/api/io/_v/api/intelligent-search/product_search/?query=${encodeURIComponent(
      q
    )}&page=1&pageSize=30`
    const data = await fetchJson(url)
    const results = parseVtexProducts(data, baseUrl).map((r) => ({ ...r, store }))
    return { results, error: null }
  } catch (e) {
    return { results: [], error: searchErrorMessage(e) }
  }
}

async function searchAmericanas(query: string): Promise<StoreSearchOutcome> {
  const first = await searchVtexIntelligent(AMERICANAS_BASE, 'americanas', query)
  if (first.error) return first
  if (first.results.length > 0) return first
  // A busca inteligente às vezes devolve zero e redireciona o termo para
  // uma categoria — a API de catálogo (com os cabeçalhos certos) cobre
  // esses casos.
  try {
    const url = `${AMERICANAS_BASE}/api/catalog_system/pub/products/search?ft=${encodeURIComponent(
      query
    )}&_from=0&_to=29`
    const data = await fetchJson(url, `${AMERICANAS_BASE}/s?q=${encodeURIComponent(query)}`)
    if (!Array.isArray(data)) return { results: [], error: null }
    const out: SearchResult[] = []
    const seen = new Set<string>()
    for (const raw of data) {
      if (out.length >= 30) break
      const p = raw as VtexProduct
      if (typeof p.productName !== 'string' || !p.productName.trim()) continue
      const sellers = p.items?.[0]?.sellers ?? []
      let price: number | null = null
      for (const s of sellers) {
        const offer = s.commertialOffer
        const qty = Number(offer?.AvailableQuantity ?? 0)
        const val = Number(offer?.Price ?? 0)
        if (qty > 0 && val > 0) {
          price = val
          break
        }
      }
      if (price === null) continue
      const url = typeof p.link === 'string' ? p.link : ''
      if (!url || seen.has(url)) continue
      const imageUrl =
        typeof p.items?.[0]?.images?.[0]?.imageUrl === 'string'
          ? (p.items[0].images[0].imageUrl as string)
          : null
      seen.add(url)
      out.push({ name: p.productName.trim(), store: 'americanas', price, imageUrl, url })
    }
    return { results: out, error: null }
  } catch (e) {
    return { results: [], error: searchErrorMessage(e) }
  }
}

async function searchCarrefour(query: string): Promise<StoreSearchOutcome> {
  return searchVtexIntelligent(CARREFOUR_BASE, 'carrefour', query)
}

async function checkProduct(
  p: Product,
  retryDelays: number[] = PRICE_CHECK_RETRY_DELAYS_MS
): Promise<Product> {
  const now = new Date().toISOString()
  // Todas as lojas do site usam a leitura genérica da página (JSON-LD,
  // meta tags e preço embutido). Mercado Livre e Shopee foram removidos em
  // 11/12/2026 porque bloqueiam a leitura a partir do servidor no Render.
  const result = await fetchPageData(p.url, retryDelays)
  p.lastCheckedAt = now
  // A foto é guardada na primeira vez que conseguimos ler a página — mesmo
  // que o preço não venha (a foto nunca some depois).
  if (result.imageUrl && !p.imageUrl) {
    p.imageUrl = result.imageUrl
  }
  if (result.price !== null) {
    const point: PricePoint = { price: result.price, checkedAt: now, source: 'auto' }
    pushPricePoint(p, point)
    p.lastError = null
  } else {
    p.lastError = result.error
  }
  return p
}

async function checkList(
  list: Product[],
  retryDelays: number[] = BATCH_RETRY_DELAYS_MS
): Promise<void> {
  for (let i = 0; i < list.length; i++) {
    const p = list[i]
    try {
      await checkProduct(p, retryDelays)
    } catch {
      // um produto com erro não pode travar os outros
    }
    // Espaçamento: a Amazon limita quando o IP pede muitas páginas
    // seguidas — depois de um produto da Amazon, espera antes do próximo
    // para a loja ver um fio, não uma enxurrada. As outras lojas aguentam
    // o ritmo, então só a Amazon tem essa pausa maior. O lote de 50
    // continua rápido porque produtos da Amazon são minoria no catálogo.
    if (i < list.length - 1 && p.store === 'amazon') {
      await new Promise((r) => setTimeout(r, AMAZON_GAP_MS))
    }
  }
  saveStore(store)
}

// ---------- verificação automática contínua ----------
// Promoção pode ser instantânea: a cada 5 minutos verifica um lote de
// 50 produtos (prioridade: sem preço, com preço-alvo, depois os mais
// antigos sem verificação). Com 3.229 produtos, o rodízio completo leva
// ~5-6 horas — é o ritmo mais rápido sem tomar bloqueio das lojas
// (verificar tudo de uma vez travaria o servidor e a Amazon barra).
const AUTO_CHECK_INTERVAL_MS = 5 * 60 * 1000
const AUTO_CHECK_BATCH = 50
let autoCheckRunning = false
let autoCheckLastRunAt: string | null = null
let autoCheckLastCount = 0

async function autoCheckBatch(): Promise<void> {
  if (autoCheckRunning) return
  autoCheckRunning = true
  try {
    const sorted = [...store.products].sort((a, b) => {
      const rank = (p: Product) =>
        p.history.length === 0 ? 0 : p.targetPrice !== null ? 1 : 2
      return (
        rank(a) - rank(b) ||
        (a.lastCheckedAt ?? '').localeCompare(b.lastCheckedAt ?? '')
      )
    })
    const batch = sorted.slice(0, AUTO_CHECK_BATCH)
    await checkList(batch)
    autoCheckLastRunAt = new Date().toISOString()
    autoCheckLastCount = batch.length
    console.log(
      `Verificação automática: ${batch.length} produtos às ${autoCheckLastRunAt}`
    )
  } catch {
    // um lote com erro não pode matar o verificador
  } finally {
    autoCheckRunning = false
  }
}

// ---------- API ----------

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    products: store.products.length,
    autoCheck: {
      everyMinutes: AUTO_CHECK_INTERVAL_MS / 60000,
      batch: AUTO_CHECK_BATCH,
      lastRunAt: autoCheckLastRunAt,
      lastCount: autoCheckLastCount,
      running: autoCheckRunning
    }
  })
})

// ---------- busca também no catálogo do site ----------

// Normaliza para comparar nomes sem acento/maiúscula (ex.: "65C6K" casa
// com "65c6k", "TCL" casa com "tcl").
function normalizeSearchText(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[""]/g, '"')
}

function queryTokens(q: string): string[] {
  return normalizeSearchText(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0)
}

function normalizeUrlKey(url: string): string {
  return url.split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase()
}

// Produtos do catálogo do site que casam com a busca: todos os termos
// precisam aparecer no nome (ex.: "TCL C6K" casa com "Smart TV 4K TCL
// 55C6K..."). O preço é o último verificado no histórico — nunca inventado.
function catalogMatches(q: string): SearchResult[] {
  const { results, matchMode } = searchCatalog(store.products, q)
  return matchMode === 'exact' ? results : []
}

// Ordem da busca: primeiro o modelo exato, depois o menor preço.
// Um acessório que só cita o modelo (ex.: controle "compatível com C6K")
// não pode ficar na frente da TV que É o modelo: o modelo exato é o
// código do produto (ex.: "65C6K") no nome; a citação solta no meio do
// nome vale menos. Só os termos com número funcionam como "modelo"
// (C6K, 4060, 55): "TCL" sozinho não diz qual modelo é, então não pode
// subir o ranking — senão toda TV TCL empataria na frente.
const ACCESSORY_WORDS = [
  'controle',
  'remoto',
  'capa',
  'pelicula',
  'suporte',
  'cabo',
  'adaptador',
  'carregador',
  'pilha',
  'protetor'
]

function modelTier(name: string, tokens: string[]): number {
  const words = normalizeSearchText(name)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0)
  if (words.length === 0) return 2
  const modelTokens = tokens.filter((t) => t.length >= 2 && /\d/.test(t))
  if (modelTokens.length === 0) return 2
  const isAccessory = words.some((w) => ACCESSORY_WORDS.includes(w))
  const tail = words.slice(-3)
  let tier = 2
  for (const t of modelTokens) {
    // Código do modelo no fim do nome (ex.: "... - 65C6K") ou embutido
    // num código maior (ex.: "55C6K" contém "C6K").
    if (tail.some((w) => /\d/.test(w) && w.includes(t))) {
      tier = 0
      break
    }
    if (words.some((w) => /\d/.test(w) && w.length > t.length && w.includes(t))) {
      tier = 0
      break
    }
  }
  if (tier === 2) {
    for (const t of modelTokens) {
      if (words.some((w) => w === t || (/\d/.test(w) && w.includes(t)))) {
        tier = 1
        break
      }
    }
  }
  // Acessório que cita o modelo nunca fica na frente do produto que É o
  // modelo — mesmo quando o nome dele traz o código (ex.: controle
  // "compatível com 75C6K").
  if (isAccessory && tier === 0) tier = 1
  return tier
}

// Relevância: quantos termos da busca o nome realmente casa. Termo de
// modelo (com número) vale muito mais que termo comum — numa busca pelo
// nome inteiro de uma TV, os termos genéricos (smart, 4k, google) casam
// com qualquer TV, e era o menor preço que decidia: o modelo exato
// afundava atrás de outras TVs mais baratas.
function relevanceScore(name: string, tokens: string[]): number {
  const words = normalizeSearchText(name)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0)
  if (words.length === 0) return 0
  const modelTokens = tokens.filter((t) => t.length >= 2 && /\d/.test(t))
  let score = 0
  for (const t of tokens) {
    const hit = words.some((w) => w === t || (/\d/.test(w) && w.includes(t)))
    if (!hit) continue
    score += modelTokens.includes(t) ? 10 : 1
  }
  // Acessório que cita o modelo não fica na frente do produto que É o
  // modelo (a menos que a busca seja pelo acessório).
  const isAccessory = words.some((w) => ACCESSORY_WORDS.includes(w))
  const wantsAccessory = tokens.some((t) => ACCESSORY_WORDS.includes(t))
  if (isAccessory && !wantsAccessory && modelTokens.length > 0) {
    score = Math.min(score, 5)
  }
  return score
}

function sortSearchResults(results: SearchResult[], tokens: string[]): SearchResult[] {
  return [...results].sort((a, b) => {
    const sa = relevanceScore(a.name, tokens)
    const sb = relevanceScore(b.name, tokens)
    if (sa !== sb) return sb - sa
    const ta = modelTier(a.name, tokens)
    const tb = modelTier(b.name, tokens)
    if (ta !== tb) return ta - tb
    if (a.price === null && b.price === null) return 0
    if (a.price === null) return 1
    if (b.price === null) return -1
    return a.price - b.price
  })
}

function dedupeSearchResults(results: SearchResult[]): SearchResult[] {
  const seenUrl = new Set<string>()
  const seenName = new Set<string>()
  const out: SearchResult[] = []
  for (const r of results) {
    const urlKey = normalizeUrlKey(r.url)
    const nameKey = `${r.store}|${normalizeSearchText(r.name)}`
    if (urlKey && seenUrl.has(urlKey)) continue
    if (seenName.has(nameKey)) continue
    if (urlKey) seenUrl.add(urlKey)
    seenName.add(nameKey)
    out.push(r)
  }
  return out
}

// Busca estilo Buscapé: procura o termo nas 3 lojas que leem preço e foto
// (Amazon, Americanas e Carrefour) em paralelo e devolve os resultados
// unificados, ordenados primeiro pelo modelo exato e depois pelo menor
// preço — e inclui os produtos do catálogo do site, senão uma TV que já
// está monitorada (ex.: TCL 65C6K) nunca aparecia nos resultados. Se uma
// loja bloquear a busca, a resposta diz isso honestamente — nunca inventa
// resultados.
app.get('/api/search', async (req, res) => {
  if (!checkRateLimit(`search:${getClientIp(req)}`, 20, 60_000)) {
    res.status(429).json({ error: 'Muitas buscas em sequência. Aguarde um minuto e tente novamente.' })
    return
  }
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
  if (q.length < 2) {
    res.status(400).json({ error: 'Digite ao menos 2 letras para buscar.' })
    return
  }
  const tokens = queryTokens(q)
  const [amz, ame, car] = await Promise.all([
    searchAmazon(q),
    searchAmericanas(q),
    searchCarrefour(q)
  ])
  const catalog = catalogMatches(q)
  const byStore = (storeId: StoreId, live: SearchResult[]): SearchResult[] =>
    sortSearchResults(
      dedupeSearchResults([...live, ...catalog.filter((r) => r.store === storeId)]),
      tokens
    ).slice(0, 60)
  const amzAll = byStore('amazon', amz.results)
  const ameAll = byStore('americanas', ame.results)
  const carAll = byStore('carrefour', car.results)
  const otherAll = sortSearchResults(
    dedupeSearchResults(catalog.filter((r) => r.store === 'outra')),
    tokens
  ).slice(0, 60)
  const stores: SearchStoreStatus[] = [
    { store: 'amazon', ok: amz.error === null, count: amzAll.length, error: amz.error },
    { store: 'americanas', ok: ame.error === null, count: ameAll.length, error: ame.error },
    { store: 'carrefour', ok: car.error === null, count: carAll.length, error: car.error }
  ]
  const results = sortSearchResults([...amzAll, ...ameAll, ...carAll, ...otherAll], tokens)
  res.json({ query: q, results, stores })
})

app.get('/api/products', (req, res) => {
  const hasLimit = req.query.limit !== undefined
  const hasOffset = req.query.offset !== undefined
  if (!hasLimit && !hasOffset) {
    res.json({ products: store.products })
    return
  }
  const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 100))
  const offset = Math.max(0, Number(req.query.offset) || 0)
  res.json({
    products: store.products.slice(offset, offset + limit),
    total: store.products.length,
    limit,
    offset
  })
})

app.post('/api/products', async (req, res) => {
  const {
    name,
    store: storeId,
    url,
    targetPrice,
    category,
    imageUrl
  } = req.body as {
    name?: unknown
    store?: unknown
    url?: unknown
    targetPrice?: unknown
    category?: unknown
    imageUrl?: unknown
  }
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 200) {
    res.status(400).json({ error: 'Informe o nome do produto (até 200 caracteres).' })
    return
  }
  if (typeof url !== 'string' || url.trim().length > 1000 || !/^https?:\/\//i.test(url.trim())) {
    res.status(400).json({ error: 'Informe um link válido do produto (começando com http).' })
    return
  }
  try {
    await assertSafePublicUrl(url.trim())
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : 'Link do produto não permitido.' })
    return
  }
  if (typeof storeId !== 'string' || !(STORE_IDS as string[]).includes(storeId)) {
    res.status(400).json({ error: 'Escolha uma loja válida.' })
    return
  }
  const target =
    targetPrice === null || targetPrice === undefined || targetPrice === ''
      ? null
      : Number(targetPrice)
  if (target !== null && (!Number.isFinite(target) || target <= 0)) {
    res.status(400).json({ error: 'O preço-alvo deve ser um valor maior que zero.' })
    return
  }
  const cat: CategoryId =
    typeof category === 'string' && (CATEGORY_IDS as string[]).includes(category)
      ? (category as CategoryId)
      : 'outros'
  let manualImage: string | null = null
  if (typeof imageUrl === 'string' && imageUrl.trim()) {
    if (imageUrl.trim().length > 1000 || !/^https?:\/\//i.test(imageUrl.trim())) {
      res.status(400).json({ error: 'O link da foto deve começar com http (até 1000 caracteres).' })
      return
    }
    manualImage = imageUrl.trim()
  }
  const product: Product = {
    id: uid(),
    name: name.trim(),
    store: storeId as StoreId,
    url: url.trim(),
    targetPrice: target,
    category: cat,
    imageUrl: manualImage,
    createdAt: new Date().toISOString(),
    history: [],
    lastError: null,
    lastCheckedAt: null
  }
  store.products.unshift(product)
  saveStore(store)
  // Busca o preço e a foto em segundo plano — o produto já aparece no site
  // e o preço entra sozinho em alguns segundos.
  checkProduct(product)
    .then(() => saveStore(store))
    .catch(() => {})
  res.status(201).json({ product })
})

app.delete('/api/products/:id', (req, res) => {
  const before = store.products.length
  store.products = store.products.filter((p) => p.id !== req.params.id)
  if (store.products.length === before) {
    res.status(404).json({ error: 'Produto não encontrado.' })
    return
  }
  saveStore(store)
  res.json({ ok: true })
})

app.post('/api/products/:id/check', async (req, res) => {
  const p = store.products.find((x) => x.id === req.params.id)
  if (!p) {
    res.status(404).json({ error: 'Produto não encontrado.' })
    return
  }
  await checkProduct(p)
  saveStore(store)
  res.json({ product: p })
})

app.post('/api/products/:id/price', (req, res) => {
  const p = store.products.find((x) => x.id === req.params.id)
  if (!p) {
    res.status(404).json({ error: 'Produto não encontrado.' })
    return
  }
  const price = Number((req.body as { price?: unknown }).price)
  if (!Number.isFinite(price) || price <= 0) {
    res.status(400).json({ error: 'Informe um preço válido maior que zero.' })
    return
  }
  const now = new Date().toISOString()
  pushPricePoint(p, { price, checkedAt: now, source: 'manual' })
  p.lastCheckedAt = now
  p.lastError = null
  saveStore(store)
  res.json({ product: p })
})

// Verificação em lotes: com 1.000+ produtos, verificar tudo numa só
// requisição travaria o servidor e tomaria limite das lojas. O botão
// "Verificar preços agora" chama em lotes (padrão 50) até zerar: cada lote
// pega os menos recentemente verificados desde o início da rodada
// (fresh=true começa uma rodada nova) e devolve o progresso.
let checkRoundStart: string | null = null
let manualCheckRunning = false
app.post('/api/check', async (req, res) => {
  if (!checkRateLimit(`check:${getClientIp(req)}`, 6, 60_000)) {
    res.status(429).json({ error: 'Muitas verificações seguidas. Aguarde um minuto e tente novamente.' })
    return
  }
  if (manualCheckRunning) {
    res.status(429).json({ error: 'Já existe uma verificação em lote em andamento. Aguarde concluir.' })
    return
  }
  manualCheckRunning = true
  try {
    const body = (req.body ?? {}) as { limit?: unknown; fresh?: unknown }
    const limit = Math.min(100, Math.max(1, Number(body.limit) || 50))
    if (body.fresh === true || checkRoundStart === null) {
      checkRoundStart = new Date().toISOString()
    }
    const roundStart = checkRoundStart
    const pending = store.products
      .filter((p) => p.lastCheckedAt === null || p.lastCheckedAt < roundStart)
      .sort((a, b) => (a.lastCheckedAt ?? '').localeCompare(b.lastCheckedAt ?? ''))
    const batch = pending.slice(0, limit)
    await checkList(batch)
    const remaining = store.products.filter(
      (p) => p.lastCheckedAt === null || p.lastCheckedAt < roundStart
    ).length
    if (remaining === 0) checkRoundStart = null
    res.json({ checked: batch.length, remaining, total: store.products.length })
  } finally {
    manualCheckRunning = false
  }
})

// Serve frontend
const distDir = path.join(__dirname, '..', '..', 'dist')
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
} else {
  app.get('/', (_req, res) => {
    res.json({ ok: true, message: 'Monitor de Preços — API no ar. Faça o build do frontend para ver o site.' })
  })
}

app.listen(PORT, () => {
  console.log(`Monitor de Preços rodando na porta ${PORT}`)
  // Primeira verificação automática: só os produtos que nasceram sem
  // preço (os 51 exemplos originais). Os colhidos já nascem com preço
  // verificado, então não entram aqui — com 1.000+ produtos, verificar
  // tudo no boot travaria o servidor e tomaria limite das lojas. A
  // verificação completa fica no botão "Verificar preços agora" (em lotes).
  const missing = store.products.filter((p) => p.history.length === 0).slice(0, 50)
  if (missing.length > 0) {
    setTimeout(() => {
      checkList(missing)
        .then(() => console.log('Primeira verificação automática concluída.'))
        .catch(() => {})
    }, 8000)
  }
  // Verificação automática contínua a cada 5 minutos (lote de 50).
  setTimeout(() => {
    autoCheckBatch().catch(() => {})
    setInterval(() => {
      autoCheckBatch().catch(() => {})
    }, AUTO_CHECK_INTERVAL_MS)
  }, 30_000)
})
