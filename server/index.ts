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
  STORE_IDS
} from '../shared/types'

const app = express()
const PORT = Number(process.env.PORT || 3000)

app.use(express.json({ limit: '1mb' }))

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', '..', 'data')
const DATA_FILE = path.join(DATA_DIR, 'store.json')

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

// Exemplos na linha do projeto: eletrônicos de consumo, peças e periféricos
// de PC, consoles e jogos, casa inteligente, eletros de cozinha, áudio e
// gadgets. Todos com link real da página do produto — nunca preço inventado:
// o preço só aparece depois da primeira verificação automática.
function seedExamples(): Product[] {
  const now = new Date().toISOString()
  const defs: {
    name: string
    store: StoreId
    url: string
    targetPrice: number
    category: CategoryId
  }[] = [
    {
      name: 'SSD Kingston A400 480GB (exemplo)',
      store: 'kabum',
      url: 'https://www.kabum.com.br/produto/85198/ssd-kingston-a400-480gb-sata-iii-2-5-leitura-500mb-s-gravacao-450mb-s-preto-sa400s37-480g',
      targetPrice: 650,
      category: 'pc-gamer'
    },
    {
      name: 'Headset Gamer HyperX Cloud Stinger 2 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0B8PGDMWK',
      targetPrice: 200,
      category: 'audio'
    },
    {
      name: 'Smart TV Samsung 43" The Frame 4K (exemplo)',
      store: 'americanas',
      url: 'https://www.americanas.com.br/smart-tv-samsung-43-polegadas-the-frame-4k-ls03h-2026-dolby-atmos-e-com-alexa-integrada-1787574h509w00g4/p',
      targetPrice: 3400,
      category: 'tv-video'
    },
    {
      name: 'Notebook Lenovo IdeaPad 1 R3 7320U 4GB 256GB (exemplo)',
      store: 'magazine-luiza',
      url: 'https://www.magazineluiza.com.br/notebook-lenovo-ideapad-1-r3-7320u-4gb-256gb-ssd-linux-15-6-82x5s00600-cloud-grey/p/chag491531/in/leip/',
      targetPrice: 2400,
      category: 'informatica'
    },
    {
      name: 'Monitor Gamer LG 24" 144Hz (exemplo)',
      store: 'shopee',
      url: 'https://shopee.com.br/product/344381236/43985198558',
      targetPrice: 450,
      category: 'pc-gamer'
    },
    {
      name: 'Placa de vídeo Galax RTX 4060 1-Click OC 8GB (exemplo)',
      store: 'pichau',
      url: 'https://www.pichau.com.br/placa-de-video-galax-geforce-rtx-4060-1-click-oc-2x-8gb-gddr6-128-bit-46nsl8md8loc',
      targetPrice: 2200,
      category: 'pc-gamer'
    },
    {
      name: 'Smartphone Samsung Galaxy A36 5G 128GB (exemplo)',
      store: 'mercado-livre',
      url: 'https://produto.mercadolivre.com.br/MLB-61641045',
      targetPrice: 1300,
      category: 'celulares'
    },
    {
      name: 'Mouse Gamer ZIFRIEND M6 PAW3395 (exemplo)',
      store: 'aliexpress',
      url: 'https://www.aliexpress.com/item/1005006096146278.html',
      targetPrice: 90,
      category: 'perifericos'
    },
    {
      name: 'Console PlayStation 5 Slim Digital 825GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0FPGF9J2J',
      targetPrice: 3900,
      category: 'console'
    },
    {
      name: 'Echo Dot 5ª geração com Alexa (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B09B8XVSDP',
      targetPrice: 350,
      category: 'casa-inteligente'
    },
    {
      name: 'Air Fryer Philips Walita Série 1000 6,2L (exemplo)',
      store: 'americanas',
      url: 'https://www.americanas.com.br/air-fryer-philips-walita-serie-1000-na130-00-preto-com-timer-62l-8298818/p',
      targetPrice: 280,
      category: 'cozinha'
    },
    {
      name: 'Lavadora de Alta Pressão Electrolux Easywash 1600psi (exemplo)',
      store: 'leroy-merlin',
      url: 'https://www.leroymerlin.com.br/lavadora-de-alta-pressao-electrolux-1600psi-1400w-easywash-com-engate-rapido--qws1600--220v_1572416331',
      targetPrice: 380,
      category: 'casa-ferramentas'
    }
  ]
  return defs.map((d, i) => ({
    id: `${uid()}-ex${i + 1}`,
    name: d.name,
    store: d.store,
    url: d.url,
    targetPrice: d.targetPrice,
    category: d.category,
    imageUrl: null,
    createdAt: now,
    example: true,
    history: [],
    lastError: null,
    lastCheckedAt: null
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
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8')
}

let store: StoreData = loadStore()

// ---------- price + image fetching ----------

const FETCH_TIMEOUT_MS = 15000
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'

async function fetchText(url: string): Promise<{ status: number; text: string }> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
      },
      redirect: 'follow'
    })
    const text = await res.text()
    return { status: res.status, text }
  } finally {
    clearTimeout(timer)
  }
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

function extractPriceFromHtml(html: string): number | null {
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
  // 4) Amazon: preço dividido em whole + fraction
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

async function fetchPageData(url: string): Promise<FetchResult> {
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
  const price = extractPriceFromHtml(text)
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

function extractMlbId(url: string): string | null {
  const m = url.match(/MLB-?(\d{6,})/i)
  return m ? `MLB${m[1]}` : null
}

async function fetchMercadoLivrePrice(url: string): Promise<FetchResult> {
  const id = extractMlbId(url)
  if (id) {
    try {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
      try {
        const res = await fetch(`https://api.mercadolibre.com/items/${id}`, {
          signal: ctrl.signal,
          headers: { Accept: 'application/json' }
        })
        if (res.ok) {
          const data = (await res.json()) as {
            price?: number
            thumbnail?: string
            pictures?: { secure_url?: string }[]
          }
          let imageUrl: string | null = null
          if (Array.isArray(data.pictures) && data.pictures[0]?.secure_url) {
            imageUrl = data.pictures[0].secure_url
          } else if (typeof data.thumbnail === 'string' && data.thumbnail) {
            imageUrl = data.thumbnail.replace(/^http:\/\//i, 'https://')
          }
          if (typeof data.price === 'number' && data.price > 0) {
            return { price: data.price, imageUrl, error: null }
          }
          return {
            price: null,
            imageUrl,
            error: 'Anúncio encontrado, mas sem preço na API do Mercado Livre.'
          }
        }
        if (res.status === 404) {
          return { price: null, imageUrl: null, error: 'Anúncio não encontrado no Mercado Livre (pode ter sido removido).' }
        }
      } finally {
        clearTimeout(timer)
      }
    } catch {
      // fall through to page fetch
    }
  }
  // Fallback: read the page itself
  return fetchPageData(url)
}

function extractShopeeIds(url: string): { shopId: string; itemId: string } | null {
  const m1 = url.match(/shopee\.com\.br\/product\/(\d+)\/(\d+)/i)
  if (m1) return { shopId: m1[1], itemId: m1[2] }
  const m2 = url.match(/shopee\.com\.br\/[^/]*-i\.(\d+)\.(\d+)/i)
  if (m2) return { shopId: m2[1], itemId: m2[2] }
  return null
}

async function fetchShopeePrice(url: string): Promise<FetchResult> {
  const ids = extractShopeeIds(url)
  if (ids) {
    try {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
      try {
        const res = await fetch(
          `https://shopee.com.br/api/v4/item/get?itemid=${ids.itemId}&shopid=${ids.shopId}`,
          {
            signal: ctrl.signal,
            headers: {
              'User-Agent': UA,
              Accept: 'application/json',
              'Accept-Language': 'pt-BR,pt;q=0.9',
              Referer: url
            }
          }
        )
        if (res.ok) {
          const data = (await res.json()) as {
            data?: {
              price?: number
              images?: string[]
            }
          }
          const d = data?.data
          if (d && typeof d.price === 'number' && d.price > 0) {
            // A API da Shopee devolve o preço em centésimos de milhar (÷100000).
            const price = d.price / 100000
            let imageUrl: string | null = null
            if (Array.isArray(d.images) && d.images.length > 0) {
              imageUrl = `https://down-br.img.susercontent.com/file/${d.images[0]}`
            }
            return { price, imageUrl, error: null }
          }
        }
      } finally {
        clearTimeout(timer)
      }
    } catch {
      // fall through to page fetch
    }
  }
  // Fallback: a página da Shopee é só JavaScript e raramente traz o preço
  // no HTML — na prática o resultado honesto é o erro abaixo.
  return fetchPageData(url)
}

async function checkProduct(p: Product): Promise<Product> {
  const now = new Date().toISOString()
  const result =
    p.store === 'mercado-livre'
      ? await fetchMercadoLivrePrice(p.url)
      : p.store === 'shopee'
        ? await fetchShopeePrice(p.url)
        : await fetchPageData(p.url)
  p.lastCheckedAt = now
  // A foto é guardada na primeira vez que conseguimos ler a página — mesmo
  // que o preço não venha (a foto nunca some depois).
  if (result.imageUrl && !p.imageUrl) {
    p.imageUrl = result.imageUrl
  }
  if (result.price !== null) {
    const point: PricePoint = { price: result.price, checkedAt: now, source: 'auto' }
    p.history.push(point)
    p.lastError = null
  } else {
    p.lastError = result.error
  }
  return p
}

async function checkAllProducts(): Promise<void> {
  for (const p of store.products) {
    try {
      await checkProduct(p)
    } catch {
      // um produto com erro não pode travar os outros
    }
  }
  saveStore(store)
}

// ---------- API ----------

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, products: store.products.length })
})

app.get('/api/products', (_req, res) => {
  res.json({ products: store.products })
})

app.post('/api/products', (req, res) => {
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
  if (typeof name !== 'string' || !name.trim()) {
    res.status(400).json({ error: 'Informe o nome do produto.' })
    return
  }
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url.trim())) {
    res.status(400).json({ error: 'Informe um link válido do produto (começando com http).' })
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
    if (!/^https?:\/\//i.test(imageUrl.trim())) {
      res.status(400).json({ error: 'O link da foto deve começar com http.' })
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
  p.history.push({ price, checkedAt: now, source: 'manual' })
  p.lastCheckedAt = now
  p.lastError = null
  saveStore(store)
  res.json({ product: p })
})

app.post('/api/check', async (_req, res) => {
  const results = []
  for (const p of store.products) {
    await checkProduct(p)
    results.push({ id: p.id, name: p.name, ok: p.lastError === null })
  }
  saveStore(store)
  res.json({ checked: results.length, results })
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
  // Primeira verificação automática: os exemplos nascem sem preço — o
  // servidor busca preço e foto de todos sozinho logo após subir, sem
  // ninguém precisar clicar em "Verificar preços agora".
  if (store.products.some((p) => p.history.length === 0)) {
    setTimeout(() => {
      checkAllProducts()
        .then(() => console.log('Primeira verificação automática concluída.'))
        .catch(() => {})
    }, 8000)
  }
})
