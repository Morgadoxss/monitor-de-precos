// Colheita programática de produtos para o seed do Monitor de Preços.
// Uso: node scripts/harvest.mjs [--amazon]
// - Americanas e Carrefour: API intelligent-search da VTEX (estável).
// - Amazon: só como complemento (--amazon), via /api/search do servidor
//   local em http://localhost:3101, com pausas; para se der CAPTCHA/503.
// Saída: /tmp/mp-harvest.json — produtos únicos com preço + foto reais.
// Nada aqui é inventado: tudo vem da resposta da loja.
import fs from 'fs'

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const normUrl = (u) =>
  u.split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase()

// [categoria, termo]
const TERMS = [
  ['tv-video', 'smart tv 43'],
  ['tv-video', 'smart tv 50'],
  ['tv-video', 'smart tv 55'],
  ['tv-video', 'smart tv 65'],
  ['tv-video', 'tv 32 smart'],
  ['tv-video', 'smart tv 75'],
  ['monitores', 'monitor gamer'],
  ['monitores', 'monitor 27 polegadas'],
  ['monitores', 'monitor 4k'],
  ['monitores', 'monitor ultrawide'],
  ['informatica', 'notebook'],
  ['informatica', 'notebook gamer'],
  ['informatica', 'tablet samsung'],
  ['informatica', 'impressora hp'],
  ['informatica', 'webcam full hd'],
  ['informatica', 'roteador wifi'],
  ['celulares', 'smartphone samsung'],
  ['celulares', 'smartphone motorola'],
  ['celulares', 'iphone'],
  ['celulares', 'smartphone xiaomi'],
  ['celulares', 'celular samsung galaxy'],
  ['perifericos', 'teclado mecanico'],
  ['perifericos', 'teclado gamer'],
  ['perifericos', 'teclado sem fio'],
  ['perifericos', 'mouse gamer'],
  ['perifericos', 'mouse sem fio'],
  ['perifericos', 'mouse logitech'],
  ['pc-gamer', 'placa de video'],
  ['pc-gamer', 'placa de video rtx 4060'],
  ['pc-gamer', 'gabinete gamer'],
  ['pc-gamer', 'water cooler'],
  ['pc-gamer', 'ventoinha rgb'],
  ['pc-gamer', 'kit ventoinha'],
  ['console', 'playstation 5'],
  ['console', 'xbox series x'],
  ['console', 'xbox series s'],
  ['console', 'nintendo switch'],
  ['console', 'controle ps5'],
  ['console', 'controle xbox'],
  ['console', 'jogo ps5'],
  ['console', 'jogo xbox'],
  ['processadores', 'processador ryzen 5'],
  ['processadores', 'processador ryzen 7'],
  ['processadores', 'processador intel i5'],
  ['processadores', 'processador intel i7'],
  ['processadores', 'processador ryzen 9'],
  ['placas-mae', 'placa mae am5'],
  ['placas-mae', 'placa mae am4'],
  ['placas-mae', 'placa mae intel'],
  ['placas-mae', 'placa mae b650'],
  ['memoria', 'memoria ram 16gb'],
  ['memoria', 'memoria ram 32gb'],
  ['memoria', 'memoria ddr5'],
  ['armazenamento', 'ssd 1tb'],
  ['armazenamento', 'ssd nvme'],
  ['armazenamento', 'hd externo'],
  ['armazenamento', 'pendrive 128gb'],
  ['fontes', 'fonte 650w'],
  ['fontes', 'fonte 750w'],
  ['fontes', 'fonte modular'],
  ['audio', 'fone bluetooth'],
  ['audio', 'headset gamer'],
  ['audio', 'caixa de som bluetooth'],
  ['audio', 'microfone'],
  ['audio', 'fone de ouvido'],
  ['cozinha', 'air fryer'],
  ['cozinha', 'liquidificador'],
  ['cozinha', 'cafeteira'],
  ['cozinha', 'panela de pressao eletrica'],
  ['cozinha', 'microondas'],
  ['cozinha', 'batedeira'],
  ['cozinha', 'sanduicheira'],
  ['cozinha', 'fritadeira eletrica'],
  ['casa-inteligente', 'echo dot'],
  ['casa-inteligente', 'alexa'],
  ['casa-inteligente', 'lampada inteligente'],
  ['casa-inteligente', 'aspirador robo'],
  ['casa-inteligente', 'fechadura digital'],
  ['casa-inteligente', 'camera de seguranca wifi'],
  ['casa-ferramentas', 'furadeira'],
  ['casa-ferramentas', 'parafusadeira'],
  ['casa-ferramentas', 'lavadora de alta pressao'],
  ['casa-ferramentas', 'serra circular'],
  ['casa-ferramentas', 'aspirador de po'],
  ['software', 'windows 11'],
  ['software', 'microsoft 365'],
  ['software', 'antivirus'],
  ['software', 'gift card xbox']
]

const AMERICANAS_BASE = 'https://www.americanas.com.br'
const CARREFOUR_BASE = 'https://www.carrefour.com.br'

async function fetchJson(url, referer) {
  const headers = {
    'User-Agent': UA,
    Accept: 'application/json',
    'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
  }
  if (referer) headers.Referer = referer
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 15000)
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers, redirect: 'follow' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

function parseVtex(data, baseUrl, store) {
  const out = []
  const products = data?.products
  if (!Array.isArray(products)) return out
  for (const p of products) {
    if (typeof p.productName !== 'string' || !p.productName.trim()) continue
    const priceRaw = p.priceRange?.sellingPrice?.lowPrice
    const price = typeof priceRaw === 'number' && priceRaw > 0 ? priceRaw : null
    if (price === null) continue
    const link = typeof p.link === 'string' ? p.link : ''
    if (!link) continue
    const url = /^https?:\/\//i.test(link) ? link : baseUrl + link
    const imageUrl =
      typeof p.items?.[0]?.images?.[0]?.imageUrl === 'string'
        ? p.items[0].images[0].imageUrl
        : null
    if (!imageUrl) continue
    out.push({ name: p.productName.trim(), store, price, imageUrl, url })
  }
  return out
}

async function searchVtex(baseUrl, store, query) {
  const q = store === 'americanas' ? query.trim().replace(/\s+/g, '-') : query.trim()
  const results = []
  for (const page of [1, 2]) {
    const url = `${baseUrl}/api/io/_v/api/intelligent-search/product_search/?query=${encodeURIComponent(
      q
    )}&page=${page}&pageSize=30`
    try {
      const data = await fetchJson(url)
      const batch = parseVtex(data, baseUrl, store)
      results.push(...batch)
      if (batch.length < 30) break // sem mais páginas
    } catch (e) {
      console.log(`  [${store}] "${query}" pág ${page}: ${e.message}`)
      break
    }
    await sleep(250)
  }
  // Fallback de catálogo da Americanas quando a busca inteligente zerou.
  if (store === 'americanas' && results.length === 0) {
    try {
      const url = `${baseUrl}/api/catalog_system/pub/products/search?ft=${encodeURIComponent(
        query
      )}&_from=0&_to=29`
      const data = await fetchJson(url, `${baseUrl}/s?q=${encodeURIComponent(query)}`)
      if (Array.isArray(data)) {
        for (const p of data) {
          if (typeof p.productName !== 'string' || !p.productName.trim()) continue
          const sellers = p.items?.[0]?.sellers ?? []
          let price = null
          for (const s of sellers) {
            const offer = s.commertialOffer
            if (Number(offer?.AvailableQuantity ?? 0) > 0 && Number(offer?.Price ?? 0) > 0) {
              price = Number(offer.Price)
              break
            }
          }
          if (price === null) continue
          const link = typeof p.link === 'string' ? p.link : ''
          if (!link) continue
          const imageUrl =
            typeof p.items?.[0]?.images?.[0]?.imageUrl === 'string'
              ? p.items[0].images[0].imageUrl
              : null
          if (!imageUrl) continue
          results.push({ name: p.productName.trim(), store, price, imageUrl, url: link })
        }
      }
    } catch (e) {
      console.log(`  [americanas-catálogo] "${query}": ${e.message}`)
    }
  }
  return results
}

async function main() {
  const existing = JSON.parse(fs.readFileSync('/tmp/mp-existing.json', 'utf8'))
  const existingUrls = new Set(existing.map((e) => normUrl(e.url)))
  const seen = new Set()
  const collected = []
  const stats = { americanas: 0, carrefour: 0, amazon: 0 }

  for (const [cat, term] of TERMS) {
    let termTotal = 0
    for (const [base, store] of [
      [AMERICANAS_BASE, 'americanas'],
      [CARREFOUR_BASE, 'carrefour']
    ]) {
      const batch = await searchVtex(base, store, term)
      for (const r of batch) {
        const n = normUrl(r.url)
        if (seen.has(n) || existingUrls.has(n)) continue
        seen.add(n)
        collected.push({ category: cat, query: term, ...r })
        stats[store]++
        termTotal++
      }
      await sleep(250)
    }
    console.log(`[${cat}] "${term}" -> +${termTotal} novos (total: ${collected.length})`)
  }

  console.log(`\nVTEX: ${collected.length} únicos novos. Por loja:`, stats)

  // Fase Amazon (só se precisar e só com --amazon): via /api/search local.
  const wantAmazon = process.argv.includes('--amazon')
  if (wantAmazon && collected.length < 949) {
    console.log('\nFase Amazon via /api/search local...')
    const amzTerms = [...new Set(TERMS.map(([, t]) => t))]
    let stopAmazon = false
    for (const term of amzTerms) {
      if (stopAmazon || collected.length >= 949) break
      try {
        const res = await fetch(
          `http://localhost:3101/api/search?q=${encodeURIComponent(term)}`
        )
        const data = await res.json()
        const amz = data.stores.find((s) => s.store === 'amazon')
        if (amz && !amz.ok) {
          console.log(`  Amazon "${term}": bloqueada (${amz.error}) — parando Amazon.`)
          stopAmazon = true
          break
        }
        let added = 0
        for (const r of data.results.filter((x) => x.store === 'amazon')) {
          if (!r.price || !r.imageUrl) continue
          const n = normUrl(r.url)
          if (seen.has(n) || existingUrls.has(n)) continue
          seen.add(n)
          const cat = TERMS.find(([, t]) => t === term)?.[0] ?? 'outros'
          collected.push({ category: cat, query: term, name: r.name, store: 'amazon', price: r.price, imageUrl: r.imageUrl, url: r.url })
          stats.amazon++
          added++
        }
        console.log(`  Amazon "${term}" -> +${added} (total: ${collected.length})`)
      } catch (e) {
        console.log(`  Amazon "${term}": falha ${e.message}`)
      }
      await sleep(5000)
    }
  }

  fs.writeFileSync('/tmp/mp-harvest.json', JSON.stringify(collected, null, 2))
  const byCat = {}
  const byStore = {}
  for (const c of collected) {
    byCat[c.category] = (byCat[c.category] || 0) + 1
    byStore[c.store] = (byStore[c.store] || 0) + 1
  }
  console.log(`\nTOTAL colhido: ${collected.length} (meta: 949 novos)`)
  console.log('Por loja:', byStore)
  console.log('Por categoria:', byCat)
}

main().catch((e) => {
  console.error('ERRO FATAL', e)
  process.exit(1)
})
