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
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B075BKXSCQ',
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
      name: 'Notebook Acer Aspire 16 Core Ultra 5 16GB 1TB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B08293MH76',
      targetPrice: 3200,
      category: 'informatica'
    },
    {
      name: 'Monitor Gamer Samsung Odyssey G30 24" (exemplo)',
      store: 'americanas',
      url: 'https://www.americanas.com.br/monitor-gamer-samsung-odyssey-g30-24-ls24bg300elmzd-7511840486/p',
      targetPrice: 1100,
      category: 'monitores'
    },
    {
      name: 'Placa de vídeo MSI RTX 4060 Ventus 2X Black OC 8GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0C7W8GZMJ',
      targetPrice: 2800,
      category: 'pc-gamer'
    },
    {
      name: 'Smartphone Samsung Galaxy A36 5G 128GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0DYVQW78L',
      targetPrice: 1300,
      category: 'celulares'
    },
    {
      name: 'Mouse Gamer Redragon Cobra Pro M711 Pro (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0CWB2H58J',
      targetPrice: 150,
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
      name: 'Lavadora de Alta Pressão Electrolux EasyWash QWS1650 1650PSI (exemplo)',
      store: 'americanas',
      url: 'https://www.americanas.com.br/lavadora-de-alta-pressao-electrolux-1650psi-1400w-easywash-qws1650-y178429n8885j837/p',
      targetPrice: 380,
      category: 'casa-ferramentas'
    },
    {
      name: 'Smart TV LG 50" 4K UHD 50UQ7950 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0BS6Z2P4G',
      targetPrice: 1900,
      category: 'tv-video'
    },
    {
      name: 'Smart TV AOC 50" Roku 4K 50U6125 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0C2QG3ZNN',
      targetPrice: 1700,
      category: 'tv-video'
    },
    {
      name: 'Smart TV Philco 49" UHD 4K Roku P49CRA (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07YQGD9MG',
      targetPrice: 1600,
      category: 'tv-video'
    },
    {
      name: 'Smart TV TCL 55" QLED C635 4K (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0BQJNGHHC',
      targetPrice: 2400,
      category: 'tv-video'
    },
    {
      name: 'Smart TV LG 43" Full HD 43LR6700 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0D3J6CQNB',
      targetPrice: 1400,
      category: 'tv-video'
    },
    {
      name: 'Teclado Mecânico Gamer Redragon Mitra RGB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0789XC815',
      targetPrice: 200,
      category: 'perifericos'
    },
    {
      name: 'Teclado Gamer HyperX Alloy Core RGB ABNT2 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07TV9B7Z3',
      targetPrice: 250,
      category: 'perifericos'
    },
    {
      name: 'Teclado Logitech K120 com fio (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B00DH8A9IK',
      targetPrice: 80,
      category: 'perifericos'
    },
    {
      name: 'Mouse sem fio Logitech M185 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B004YAVF8I',
      targetPrice: 60,
      category: 'perifericos'
    },
    {
      name: 'Mouse sem fio Logitech M170 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B074L9L5KZ',
      targetPrice: 55,
      category: 'perifericos'
    },
    {
      name: 'Mouse Gamer Logitech G502 HERO (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07JM7DR7K',
      targetPrice: 250,
      category: 'perifericos'
    },
    {
      name: 'Console Xbox Series X (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B088GHBH92',
      targetPrice: 5200,
      category: 'console'
    },
    {
      name: 'Controle sem fio Xbox Carbon Black (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B08DF248LD',
      targetPrice: 350,
      category: 'console'
    },
    {
      name: 'Console Nintendo Switch OLED Branco (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B098RKWHHZ',
      targetPrice: 2200,
      category: 'console'
    },
    {
      name: 'Controle DualSense PS5 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B088GNW267',
      targetPrice: 350,
      category: 'console'
    },
    {
      name: 'Placa de vídeo MSI RTX 5060 Shadow 2X OC 8GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B09729YMPT',
      targetPrice: 3200,
      category: 'pc-gamer'
    },
    {
      name: 'Processador AMD Ryzen 5 5600X (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B08166SLDF',
      targetPrice: 800,
      category: 'processadores'
    },
    {
      name: 'Processador AMD Ryzen 7 5700X (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B09VCHQHZ6',
      targetPrice: 1000,
      category: 'processadores'
    },
    {
      name: 'Processador AMD Ryzen 3 3200G (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07STGHZK8',
      targetPrice: 400,
      category: 'processadores'
    },
    {
      name: 'Placa-mãe ASUS PRIME B550M-K ARGB AM4 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07ML1X93G',
      targetPrice: 550,
      category: 'placas-mae'
    },
    {
      name: 'Placa-mãe Gigabyte B650M H AM5 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B083RVGW2G',
      targetPrice: 700,
      category: 'placas-mae'
    },
    {
      name: 'Memória RAM Rise Mode Diamond 16GB DDR4 3200MHz (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B01B95BDRS',
      targetPrice: 250,
      category: 'memoria'
    },
    {
      name: 'SSD Kingston A400 960GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B079XC5PVV',
      targetPrice: 400,
      category: 'armazenamento'
    },
    {
      name: 'Fonte Gamemax GP650 650W 80 Plus Bronze (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B01MTDJ6VP',
      targetPrice: 300,
      category: 'fontes'
    },
    {
      name: 'Gabinete Gamer Cougar Archon 2 Mesh RGB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B09P4TZYZQ',
      targetPrice: 400,
      category: 'pc-gamer'
    },
    {
      name: 'Kit 3 Ventoinhas Rise Mode 120mm RGB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B01B95BD0K',
      targetPrice: 120,
      category: 'pc-gamer'
    },
    {
      name: 'Monitor Gamer Samsung Odyssey 27" FHD 165Hz (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0B9PHQWPH',
      targetPrice: 750,
      category: 'monitores'
    },
    {
      name: 'Fone Bluetooth JBL Tune 500BT (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07HGG85HL',
      targetPrice: 180,
      category: 'audio'
    },
    {
      name: 'Microfone Gamer HyperX QuadCast (exemplo)',
      store: 'americanas',
      url: 'https://www.americanas.com.br/microfone-gamer-profissional-hyperx-quadcast-8411162/p',
      targetPrice: 700,
      category: 'audio'
    },
    {
      name: 'Webcam Logitech C270 HD (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B003PAOAWG',
      targetPrice: 150,
      category: 'informatica'
    },
    {
      name: 'Notebook Acer Aspire 5 Ryzen 5 5500U 8GB 256GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B082Y9DXG4',
      targetPrice: 2600,
      category: 'informatica'
    },
    {
      name: 'Smartphone Motorola Moto G84 5G 256GB (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0CGVYYF4K',
      targetPrice: 1100,
      category: 'celulares'
    },
    {
      name: 'Liquidificador Mondial Turbo L-900 FB 900W (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07C91RQZ4',
      targetPrice: 150,
      category: 'cozinha'
    },
    {
      name: 'Cafeteira Elétrica Mondial Dolce Arome C-32 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B07FZ8Q2VB',
      targetPrice: 120,
      category: 'cozinha'
    },
    {
      name: 'Panela de Pressão Elétrica Philips Walita Daily (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B01I78MAHW',
      targetPrice: 350,
      category: 'cozinha'
    },
    {
      name: 'Echo Show 5 (nova geração) com Alexa (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B09B2TSNNN',
      targetPrice: 450,
      category: 'casa-inteligente'
    },
    {
      name: 'Lâmpada Inteligente Positivo Casa Inteligente Wi-Fi (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B082FTRR76',
      targetPrice: 60,
      category: 'casa-inteligente'
    },
    {
      name: 'Microsoft 365 Family com Copilot 12 meses (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B0F94JN228',
      targetPrice: 400,
      category: 'software'
    },
    {
      name: 'Grand Theft Auto V - PlayStation 5 (exemplo)',
      store: 'amazon',
      url: 'https://www.amazon.com.br/dp/B09WZ4ZH5Z',
      targetPrice: 150,
      category: 'software'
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

async function fetchJson(url: string, referer?: string): Promise<unknown> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS)
  try {
    const headers: Record<string, string> = {
      'User-Agent': UA,
      Accept: 'application/json',
      'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
    }
    if (referer) headers.Referer = referer
    const res = await fetch(url, { signal: ctrl.signal, headers, redirect: 'follow' })
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`) as Error & { status?: number }
      err.status = res.status
      throw err
    }
    return (await res.json()) as unknown
  } finally {
    clearTimeout(timer)
  }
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

async function checkProduct(p: Product): Promise<Product> {
  const now = new Date().toISOString()
  // Todas as lojas do site usam a leitura genérica da página (JSON-LD,
  // meta tags e preço embutido). Mercado Livre e Shopee foram removidos em
  // 11/12/2026 porque bloqueiam a leitura a partir do servidor no Render.
  const result = await fetchPageData(p.url)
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

// Busca estilo Buscapé: procura o termo nas 3 lojas que leem preço e foto
// (Amazon, Americanas e Carrefour) em paralelo e devolve os resultados
// unificados, ordenados pelo menor preço. Se uma loja bloquear a busca, a
// resposta diz isso honestamente — nunca inventa resultados.
app.get('/api/search', async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
  if (q.length < 2) {
    res.status(400).json({ error: 'Digite ao menos 2 letras para buscar.' })
    return
  }
  const [amz, ame, car] = await Promise.all([
    searchAmazon(q),
    searchAmericanas(q),
    searchCarrefour(q)
  ])
  const stores: SearchStoreStatus[] = [
    { store: 'amazon', ok: amz.error === null, count: amz.results.length, error: amz.error },
    { store: 'americanas', ok: ame.error === null, count: ame.results.length, error: ame.error },
    { store: 'carrefour', ok: car.error === null, count: car.results.length, error: car.error }
  ]
  const results = [...amz.results, ...ame.results, ...car.results].sort((a, b) => {
    if (a.price === null && b.price === null) return 0
    if (a.price === null) return 1
    if (b.price === null) return -1
    return a.price - b.price
  })
  res.json({ query: q, results, stores })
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
