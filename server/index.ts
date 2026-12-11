import express from 'express'
import fs from 'fs'
import path from 'path'
import { Product, PricePoint, StoreData, StoreId } from '../shared/types'

const app = express()
const PORT = Number(process.env.PORT || 3000)

app.use(express.json({ limit: '1mb' }))

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', '..', 'data')
const DATA_FILE = path.join(DATA_DIR, 'store.json')

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

function seedExamples(): Product[] {
  const now = new Date().toISOString()
  return [
    {
      id: uid() + '-ex1',
      name: 'SSD Kingston A400 480GB (exemplo)',
      store: 'kabum' as StoreId,
      url: 'https://www.kabum.com.br/busca/ssd-kingston-a400-480gb',
      targetPrice: 250,
      createdAt: now,
      example: true,
      history: [],
      lastError: null,
      lastCheckedAt: null
    },
    {
      id: uid() + '-ex2',
      name: 'Headset Gamer HyperX Cloud Stinger (exemplo)',
      store: 'amazon' as StoreId,
      url: 'https://www.amazon.com.br/s?k=headset+gamer+hyperx+cloud+stinger',
      targetPrice: 200,
      createdAt: now,
      example: true,
      history: [],
      lastError: null,
      lastCheckedAt: null
    },
    {
      id: uid() + '-ex3',
      name: 'Placa de vídeo RTX 4060 8GB (exemplo)',
      store: 'pichau' as StoreId,
      url: 'https://www.pichau.com.br/search?q=rtx%204060',
      targetPrice: 2200,
      createdAt: now,
      example: true,
      history: [],
      lastError: null,
      lastCheckedAt: null
    }
  ]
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

// ---------- price fetching ----------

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

function extractPriceFromHtml(html: string): number | null {
  // 1) JSON-LD offers.price
  const ldMatches = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
  if (ldMatches) {
    for (const tag of ldMatches) {
      const inner = tag.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '')
      try {
        const data = JSON.parse(inner)
        const items = Array.isArray(data) ? data : [data]
        for (const item of items) {
          const offers = item?.offers
          const list = Array.isArray(offers) ? offers : offers ? [offers] : []
          for (const offer of list) {
            if (offer?.price !== undefined && offer?.price !== null) {
              const p = parseBRL(String(offer.price))
              if (p !== null) return p
            }
          }
        }
      } catch {
        // keep trying other strategies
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
  // 3) common "price": 1234.56 patterns in embedded JSON
  const jsonPrice = html.match(/"price"\s*:\s*"?([\d]+[.,][\d]{2})"?/i)
  if (jsonPrice) {
    const p = parseBRL(jsonPrice[1])
    if (p !== null) return p
  }
  // 4) R$ 1.234,56 visible in the page
  const brl = html.match(/R\$\s*([\d]{1,3}(?:\.[\d]{3})*,[\d]{2})/)
  if (brl) {
    const p = parseBRL(brl[1])
    if (p !== null) return p
  }
  return null
}

function extractMlbId(url: string): string | null {
  const m = url.match(/MLB-?(\d{6,})/i)
  return m ? `MLB${m[1]}` : null
}

async function fetchMercadoLivrePrice(url: string): Promise<{ price: number | null; error: string | null }> {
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
          const data = (await res.json()) as { price?: number; currency_id?: string }
          if (typeof data.price === 'number' && data.price > 0) {
            return { price: data.price, error: null }
          }
          return { price: null, error: 'Anúncio encontrado, mas sem preço na API do Mercado Livre.' }
        }
        if (res.status === 404) {
          return { price: null, error: 'Anúncio não encontrado no Mercado Livre (pode ter sido removido).' }
        }
      } finally {
        clearTimeout(timer)
      }
    } catch {
      // fall through to page fetch
    }
  }
  // Fallback: read the page itself
  return fetchPagePrice(url)
}

async function fetchPagePrice(url: string): Promise<{ price: number | null; error: string | null }> {
  let status = 0
  let text = ''
  try {
    const r = await fetchText(url)
    status = r.status
    text = r.text
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'erro de rede'
    if (msg.toLowerCase().includes('abort')) {
      return { price: null, error: 'A loja demorou demais para responder (tempo esgotado).' }
    }
    return { price: null, error: `Não consegui acessar a página da loja (${msg}).` }
  }
  if (status === 403 || status === 401) {
    return { price: null, error: 'A loja bloqueou a leitura automática (acesso negado).' }
  }
  if (status === 404) {
    return { price: null, error: 'Página do produto não encontrada (404).' }
  }
  if (status === 429) {
    return { price: null, error: 'A loja limitou as consultas (muitas requisições). Tente mais tarde.' }
  }
  if (status >= 400) {
    return { price: null, error: `A loja respondeu com erro HTTP ${status}.` }
  }
  if (/captcha/i.test(text) && !/price/i.test(text.slice(0, 20000))) {
    return { price: null, error: 'A loja pediu verificação de robô (CAPTCHA).' }
  }
  const price = extractPriceFromHtml(text)
  if (price === null) {
    return { price: null, error: 'Não consegui encontrar o preço na página (a loja pode ter mudado o layout).' }
  }
  return { price, error: null }
}

async function checkProduct(p: Product): Promise<Product> {
  const now = new Date().toISOString()
  const result =
    p.store === 'mercado-livre' ? await fetchMercadoLivrePrice(p.url) : await fetchPagePrice(p.url)
  p.lastCheckedAt = now
  if (result.price !== null) {
    const point: PricePoint = { price: result.price, checkedAt: now, source: 'auto' }
    p.history.push(point)
    p.lastError = null
  } else {
    p.lastError = result.error
  }
  return p
}

// ---------- API ----------

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, products: store.products.length })
})

app.get('/api/products', (_req, res) => {
  res.json({ products: store.products })
})

app.post('/api/products', (req, res) => {
  const { name, store: storeId, url, targetPrice } = req.body as {
    name?: unknown
    store?: unknown
    url?: unknown
    targetPrice?: unknown
  }
  if (typeof name !== 'string' || !name.trim()) {
    res.status(400).json({ error: 'Informe o nome do produto.' })
    return
  }
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url.trim())) {
    res.status(400).json({ error: 'Informe um link válido do produto (começando com http).' })
    return
  }
  const validStores = [
    'amazon',
    'mercado-livre',
    'shopee',
    'kabum',
    'magazine-luiza',
    'aliexpress',
    'pichau',
    'outra'
  ]
  if (typeof storeId !== 'string' || !validStores.includes(storeId)) {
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
  const product: Product = {
    id: uid(),
    name: name.trim(),
    store: storeId as StoreId,
    url: url.trim(),
    targetPrice: target,
    createdAt: new Date().toISOString(),
    history: [],
    lastError: null,
    lastCheckedAt: null
  }
  store.products.unshift(product)
  saveStore(store)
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
})
