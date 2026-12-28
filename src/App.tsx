import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import {
  Product,
  StoreId,
  CategoryId,
  SearchResult,
  SearchStoreStatus,
  STORE_IDS,
  STORE_LABELS,
  CATEGORY_IDS,
  CATEGORY_LABELS,
  currentPrice,
  lowestPrice,
  highestPrice,
  isDeal,
  discountFromHighest,
  formatBRL
} from '../shared/types'
import { buildLiveStoreLinks, getAutocompleteSuggestions } from '../shared/search'
import {
  listProducts,
  addProduct,
  deleteProduct,
  checkProduct,
  checkAll,
  addManualPrice,
  searchProducts
} from './api'

function timeAgo(iso: string | null): string {
  if (!iso) return 'nunca'
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.floor(diff / 60000)
  if (min < 1) return 'agora mesmo'
  if (min < 60) return `há ${min} min`
  const h = Math.floor(min / 60)
  if (h < 24) return `há ${h}h`
  const d = Math.floor(h / 24)
  return `há ${d} dia${d > 1 ? 's' : ''}`
}

function normalizeUrl(url: string): string {
  return url
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+$/, '')
    .toLowerCase()
}

function cleanSearchName(name: string): string {
  return name
    .replace(/\s*\(exemplo\)\s*/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// "Ver em outras lojas": buscar pelo nome inteiro do produto traz outras
// TVs/produtos parecidos na frente (a loja entende os termos genéricos —
// Smart, 4K, Google TV — e o modelo exato afunda na lista). O que
// identifica o produto é marca + código do modelo (ex.: "TCL 65C6K",
// "MSI RTX 4060"), então a comparação busca só isso.
const COMPARE_BRANDS = [
  'tcl', 'samsung', 'lg', 'philips', 'philco', 'aoc', 'hisense', 'toshiba',
  'sony', 'msi', 'asus', 'gigabyte', 'logitech', 'hyperx', 'redragon',
  'kingston', 'amd', 'intel', 'nvidia', 'apple', 'motorola', 'xiaomi',
  'acer', 'dell', 'lenovo', 'hp', 'jbl', 'philips', 'electrolux',
  'brastemp', 'consul', 'mondial', 'philco', 'positivo', 'multilaser'
]
// Termos de especificação que parecem código mas não identificam o modelo.
const COMPARE_SPEC = /^(4k|8k|uhd|fhd|fullhd|led|oled|qled|miniled|wifi|hdmi|usb|bluetooth|hdr10|dolby|google|android|smart|tv|\d+(hz|gb|tb|mb|w|v|mah|mp|pol|polegadas?|bits?|rpm|ml|l|kg|cm|mm))$/

function compareQuery(name: string): string {
  const cleaned = cleanSearchName(name)
  const tokens = cleaned
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0)
  const brand = tokens.find((t) => COMPARE_BRANDS.includes(t))
  // Código do modelo: mistura de letra+número (65c6k, a400, g502, ls03h)
  // ou número puro de 3+ dígitos (4060), fora especificações (120hz, 16gb).
  const models: string[] = []
  tokens.forEach((t, i) => {
    if (COMPARE_SPEC.test(t)) return
    const isCode = /[a-z]/.test(t) && /\d/.test(t) && t.length >= 3
    const isNumberModel = /^\d{3,}$/.test(t) && !/^(19|20)\d{2}$/.test(t)
    if (!isCode && !isNumberModel) return
    // "RTX 4060": a palavrinha antes do número faz parte do modelo.
    if (isNumberModel && i > 0 && /^[a-z]{2,5}$/.test(tokens[i - 1]) && !COMPARE_SPEC.test(tokens[i - 1])) {
      const pair = `${tokens[i - 1]} ${t}`
      if (!models.includes(pair)) models.push(pair)
      return
    }
    if (!models.includes(t)) models.push(t)
  })
  // O modelo costuma vir no fim do nome; códigos maiores são mais
  // específicos (65c6k > c6k). Fica com os 2 melhores.
  const best = models
    .map((m, i) => ({ m, score: m.replace(/ /g, '').length * 10 + i }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((x) => x.m)
  const parts = [brand, ...best].filter(
    (p, i, arr): p is string => !!p && arr.indexOf(p) === i
  )
  if (parts.length > 0 && best.length > 0) return parts.join(' ').toUpperCase()
  // Sem código no nome (ex.: "Smart TV Samsung 43 The Frame"): marca +
  // palavras que distinguem o produto, sem os termos genéricos.
  const words = tokens.filter(
    (t) => t.length >= 2 && !COMPARE_SPEC.test(t) && !['de', 'com', 'para', 'e', 'a', 'o'].includes(t)
  )
  return words.slice(0, 4).join(' ') || cleaned
}

function Sparkline({ points }: { points: { price: number; checkedAt: string }[] }) {
  if (points.length < 2) {
    return <p className="text-xs text-[var(--pm-muted)]">Sem histórico suficiente para o gráfico ainda.</p>
  }
  const values = points.map((p) => p.price)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const w = 260
  const h = 64
  const pad = 6
  const span = max - min || 1
  const coords = values.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (values.length - 1)
    const y = h - pad - ((v - min) / span) * (h - pad * 2)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full text-[var(--pm-text)]">
      <polyline
        points={coords.join(' ')}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {coords.map((c, i) => {
        const [x, y] = c.split(',')
        return <circle key={i} cx={x} cy={y} r="2.5" fill="currentColor" />
      })}
    </svg>
  )
}

// Produto salvo (coração, igual ao Buscapé): fica guardado no navegador
// e aparece na seção "Seus produtos salvos".
type SavedItem = {
  url: string
  name: string
  store: string
  price: number | null
  imageUrl: string | null
  savedAt: number
}

function HeartButton({
  saved,
  onToggle,
  name
}: {
  saved: boolean
  onToggle: () => void
  name: string
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onToggle()
      }}
      aria-label={saved ? `Remover ${name} dos salvos` : `Salvar ${name}`}
      title={saved ? 'Remover dos salvos' : 'Salvar produto'}
      className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pm-surface)] shadow ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={saved ? '#e11d48' : 'none'}
        stroke={saved ? '#e11d48' : 'currentColor'}
        strokeWidth={1.8}
        className="h-5 w-5 text-[var(--pm-text)]"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </button>
  )
}

function ProductImage({ src, name, compact }: { src?: string | null; name: string; compact?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className={`flex ${compact ? 'h-24' : 'h-32'} w-full items-center justify-center rounded-[10px] bg-[var(--pm-photo)] text-xs font-medium text-[var(--pm-muted)]`}>
        Sem foto disponível
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${compact ? 'h-24' : 'h-32'} w-full rounded-[10px] bg-[var(--pm-photo)] object-contain p-2`}
    />
  )
}

// Acessório é o que o nome anuncia logo no começo (Moldura para..., Cabo
// de..., Suporte de parede para...). A palavra solta no meio não conta:
// a TV da Amazon traz "Suporte de parede incluso" e é a TV mesmo.
const ACCESSORY_WORDS = [
  'controle', 'remoto', 'capa', 'pelicula', 'suporte', 'cabo', 'adaptador',
  'carregador', 'pilha', 'protetor', 'moldura', 'cord', 'cable'
]

function isAccessoryName(name: string): boolean {
  const words = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0)
  if (words.includes('compativel') || words.includes('compatible')) return true
  return words.slice(0, 8).some((w) => ACCESSORY_WORDS.includes(w))
}

// O item é exatamente o que foi pesquisado? Casa todos os termos com
// número da busca (o modelo, ex.: C6K dentro de 55C6K) e não é acessório.
// Esses vão pra cima, do mais barato pro mais caro; o resto é "similar".
function isExactSearchResult(name: string, query: string | null): boolean {
  if (!query) return false
  const norm = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const modelTokens = norm(query)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && /\d/.test(t))
  if (modelTokens.length === 0) return false
  if (isAccessoryName(name)) return false
  const words = norm(name).split(/[^a-z0-9]+/).filter((t) => t.length > 0)
  return modelTokens.every((t) =>
    words.some((w) => w === t || (/\d/.test(w) && w.includes(t)))
  )
}

// Código do modelo pra mostrar no card (o título cortado escondia o
// "55C6K" no fim do nome da Amazon).
function modelCode(name: string): string | null {
  const tokens = name
    .toUpperCase()
    .split(/[^A-Z0-9]+/)
    .filter((t) => t.length >= 4 && /[A-Z]/.test(t) && /\d/.test(t) && !COMPARE_SPEC.test(t.toLowerCase()))
  if (tokens.length === 0) return null
  // O modelo costuma ser o código mais específico, geralmente no fim.
  return tokens[tokens.length - 1]
}

// Filtros extras: marca e tipo de produto saem do nome do produto
// (ex.: "Smart TV TCL 65C6K" → marca TCL, tipo TV; "Placa de vídeo MSI
// RTX 4060" → marca MSI, tipo Placa de vídeo).
const FILTER_BRANDS: { id: string; label: string }[] = [
  'tcl', 'samsung', 'lg', 'philips', 'philco', 'aoc', 'hisense', 'toshiba',
  'sony', 'msi', 'asus', 'gigabyte', 'galax', 'zotac', 'pny', 'logitech',
  'hyperx', 'redragon', 'razer', 'corsair', 'kingston', 'amd', 'intel',
  'nvidia', 'apple', 'motorola', 'xiaomi', 'acer', 'dell', 'lenovo', 'hp',
  'jbl', 'electrolux', 'brastemp', 'consul', 'mondial', 'positivo',
  'multilaser', 'tramontina', 'philips', 'kian', 'elgin', 'britania',
  'oster', 'arno', 'cadence', 'midea', 'gree', 'daikin', 'fujitsu'
]
  .filter((b, i, arr) => arr.indexOf(b) === i)
  .map((id) => ({
    id,
    label:
      id.length <= 3
        ? id.toUpperCase()
        : id.charAt(0).toUpperCase() + id.slice(1)
  }))

function normName(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function productBrand(name: string): string | null {
  const words = normName(name).split(/[^a-z0-9]+/)
  return FILTER_BRANDS.find((b) => words.includes(b.id))?.id ?? null
}

const PRODUCT_TYPES: { id: string; label: string; keywords: string[] }[] = [
  { id: 'tv', label: 'TV', keywords: ['smart tv', 'televisor'] },
  { id: 'placa-video', label: 'Placa de vídeo', keywords: ['placa de video', 'rtx', 'gtx', 'radeon rx', 'geforce'] },
  { id: 'monitor', label: 'Monitor', keywords: ['monitor'] },
  { id: 'processador', label: 'Processador', keywords: ['processador', 'ryzen', 'core i'] },
  { id: 'placa-mae', label: 'Placa-mãe', keywords: ['placa-mae', 'placa mae', 'motherboard'] },
  { id: 'memoria', label: 'Memória RAM', keywords: ['memoria ram', 'memoria ddr', 'ddr4', 'ddr5'] },
  { id: 'ssd-hd', label: 'SSD / HD', keywords: ['ssd', 'hd externo', 'disco rigido'] },
  { id: 'fonte', label: 'Fonte', keywords: ['fonte de alimentacao', 'fonte atx', 'fonte 500w', 'fonte 600w', 'fonte 650w', 'fonte 700w', 'fonte 750w', 'fonte 850w'] },
  { id: 'gabinete', label: 'Gabinete', keywords: ['gabinete'] },
  { id: 'teclado', label: 'Teclado', keywords: ['teclado'] },
  { id: 'mouse', label: 'Mouse', keywords: ['mouse'] },
  { id: 'headset-fone', label: 'Headset / Fone', keywords: ['headset', 'fone de ouvido', 'fone bluetooth', 'airpods', 'earbuds'] },
  { id: 'console', label: 'Console', keywords: ['playstation', 'ps5', 'xbox', 'nintendo switch'] },
  { id: 'celular', label: 'Celular', keywords: ['smartphone', 'iphone', 'celular'] },
  { id: 'notebook', label: 'Notebook', keywords: ['notebook', 'macbook'] },
  { id: 'air-fryer', label: 'Air fryer', keywords: ['air fryer', 'fritadeira'] },
  { id: 'geladeira', label: 'Geladeira', keywords: ['geladeira', 'refrigerador'] },
  { id: 'ar-condicionado', label: 'Ar-condicionado', keywords: ['ar-condicionado', 'ar condicionado'] },
  { id: 'caixa-som', label: 'Caixa de som', keywords: ['caixa de som', 'soundbar', 'alexa', 'echo dot'] },
  { id: 'relogio', label: 'Relógio / Smartwatch', keywords: ['smartwatch', 'relogio inteligente'] }
]

function matchesType(name: string, typeId: string): boolean {
  const type = PRODUCT_TYPES.find((t) => t.id === typeId)
  if (!type) return true
  const n = normName(name)
  // Acessório não é o produto: controle remoto de TV não entra em "TV".
  if (isAccessoryName(name)) return false
  // Notebook/PC que cita a placa não é placa avulsa.
  if (
    typeId === 'placa-video' &&
    (/(notebook|pc gamer|computador|desktop|processador)/.test(n) &&
      !n.trimStart().startsWith('placa de video'))
  ) {
    return false
  }
  if (
    typeId === 'processador' &&
    !n.includes('processador') &&
    /(notebook|pc gamer|computador|desktop)/.test(n)
  ) {
    return false
  }
  return type.keywords.some((k) => n.includes(k))
}

const PRICE_RANGES: { id: string; label: string; min: number; max: number }[] = [
  { id: 'ate-100', label: 'Até R$ 100', min: 0, max: 100 },
  { id: '100-500', label: 'R$ 100 a 500', min: 100, max: 500 },
  { id: '500-1000', label: 'R$ 500 a 1.000', min: 500, max: 1000 },
  { id: '1000-3000', label: 'R$ 1.000 a 3.000', min: 1000, max: 3000 },
  { id: 'acima-3000', label: 'Acima de R$ 3.000', min: 3000, max: Infinity }
]

// Logo + nome da loja, pra reconhecer de relance quem está vendendo.
const STORE_DOMAINS: Record<string, string> = {
  amazon: 'amazon.com.br',
  americanas: 'americanas.com.br',
  carrefour: 'carrefour.com.br',
  magalu: 'magazineluiza.com.br',
  'casas-bahia': 'casasbahia.com.br',
  ponto: 'ponto.com.br',
  extra: 'extra.com.br',
  kabum: 'kabum.com.br',
  pichau: 'pichau.com.br',
  'mercado-livre': 'mercadolivre.com.br',
  shopee: 'shopee.com.br'
}

function StoreBadge({ store, label, big }: { store: string; label: string; big?: boolean }) {
  const domain = STORE_DOMAINS[store]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[var(--pm-surface2)] font-extrabold text-[var(--pm-text)] ring-1 ring-[var(--pm-border)] ${
        big ? 'px-3.5 py-2 text-base' : 'px-2.5 py-1 text-sm'
      }`}
    >
      {domain && (
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`${big ? 'h-6 w-6' : 'h-5 w-5'} rounded-[5px] bg-white object-contain p-[1px]`}
        />
      )}
      {label}
    </span>
  )
}

// Lojas que bloqueiam a leitura automática de preço: entram na comparação
// como atalho pra busca direto nelas (sem preço inventado).
const EXTRA_STORES: { id: string; label: string; searchUrl: (q: string, slug: string) => string }[] = [
  { id: 'magalu', label: 'Magalu', searchUrl: (q) => `https://www.magazineluiza.com.br/busca/${encodeURIComponent(q)}/` },
  { id: 'casas-bahia', label: 'Casas Bahia', searchUrl: (_q, slug) => `https://www.casasbahia.com.br/${slug}-busca/b` },
  { id: 'ponto', label: 'Ponto', searchUrl: (_q, slug) => `https://www.ponto.com.br/${slug}-busca/b` },
  { id: 'extra', label: 'Extra', searchUrl: (_q, slug) => `https://www.extra.com.br/${slug}-busca/b` },
  { id: 'kabum', label: 'KaBuM!', searchUrl: (_q, slug) => `https://www.kabum.com.br/busca/${slug}` },
  { id: 'pichau', label: 'Pichau', searchUrl: (q) => `https://www.pichau.com.br/search?q=${encodeURIComponent(q)}` },
  { id: 'mercado-livre', label: 'Mercado Livre', searchUrl: (_q, slug) => `https://lista.mercadolivre.com.br/${slug}` },
  { id: 'shopee', label: 'Shopee', searchUrl: (q) => `https://shopee.com.br/search?keyword=${encodeURIComponent(q)}` }
]

// Painel de comparação de um produto específico: quem vende e por quanto
// (gráfico de barras por loja), menor/maior preço já visto, preço atual,
// gráfico do histórico e atalhos pra buscar em mais lojas.
function ComparePanel({
  product,
  results,
  query,
  searching
}: {
  product: Product
  results: SearchResult[]
  query: string
  searching: boolean
}) {
  const cur = currentPrice(product)
  const low = lowestPrice(product)
  const high = highestPrice(product)
  // Só entra no painel quem vende ESTE produto: nome casando com todos os
  // termos da comparação (marca + modelo) e sem ser acessório. Sem isso,
  // o "menor preço" do painel era um cabo de R$ 92 no lugar da TV.
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  const queryTokens = norm(query).split(/[^a-z0-9]+/).filter((t) => t.length > 0)
  const isExact = (r: SearchResult) => {
    const words = norm(r.name).split(/[^a-z0-9]+/).filter((t) => t.length > 0)
    if (isAccessoryName(r.name)) return false
    return queryTokens.every((t) =>
      words.some((w) => w === t || (/\d/.test(w) && w.includes(t)))
    )
  }
  let exactResults = results.filter(isExact)
  if (exactResults.length === 0) {
    // Sem casamento completo, fica com quem casa o código do modelo.
    const modelTokens = queryTokens.filter((t) => /\d/.test(t))
    exactResults = results.filter((r) => {
      const words = norm(r.name).split(/[^a-z0-9]+/).filter((t) => t.length > 0)
      if (isAccessoryName(r.name)) return false
      return modelTokens.length > 0 && modelTokens.every((t) =>
        words.some((w) => w === t || (/\d/.test(w) && w.includes(t)))
      )
    })
  }
  // Oferta mais barata de cada loja que vende o produto.
  const byStore = new Map<string, SearchResult>()
  for (const r of exactResults) {
    if (r.price === null) continue
    const prev = byStore.get(r.store)
    if (!prev || (prev.price !== null && r.price < prev.price)) byStore.set(r.store, r)
  }
  const offers = [...byStore.values()].sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
  const cheapest = offers.length > 0 ? offers[0] : null
  const maxOffer = offers.length > 0 ? Math.max(...offers.map((o) => o.price ?? 0)) : 0
  const slug = query
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  const stats: { label: string; value: number | null }[] = [
    { label: 'Preço atual', value: cur },
    { label: 'Menor já visto', value: low },
    { label: 'Maior já visto', value: high },
    { label: 'Menor nas lojas agora', value: cheapest?.price ?? null }
  ]
  return (
    <div className="mb-4 rounded-[10px] border-2 border-[var(--pm-accent)] bg-[var(--pm-surface)] p-3 sm:p-4">
      <div className="flex gap-3">
        <div className="w-24 shrink-0 sm:w-32">
          <ProductImage src={product.imageUrl} name={product.name} compact />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--pm-muted)]">
            Comparando este produto
          </p>
          <h3 className="line-clamp-3 font-extrabold leading-snug text-[var(--pm-text)]">
            {cleanSearchName(product.name)}
          </h3>
          <div className="mt-1.5">
            <StoreBadge store={product.store} label={STORE_LABELS[product.store] ?? product.store} />
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[10px] bg-[var(--pm-surface2)] px-3 py-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--pm-muted)]">{s.label}</p>
            <p className="text-lg font-extrabold text-[var(--pm-price)]">
              {s.value !== null ? formatBRL(s.value) : '—'}
            </p>
          </div>
        ))}
      </div>

      {product.history.length >= 2 ? (
        <div className="mt-3">
          <p className="mb-1 text-xs font-bold text-[var(--pm-text)]">
            Histórico de preço ({product.history.length} registros)
          </p>
          <Sparkline points={product.history} />
        </div>
      ) : (
        <p className="mt-3 text-xs text-[var(--pm-muted)]">
          Histórico ainda curto ({product.history.length} registro) — o gráfico aparece conforme o
          preço for verificado de novo.
        </p>
      )}

      <p className="mb-2 mt-4 text-sm font-extrabold text-[var(--pm-text)]">
        Quem está vendendo{searching ? ' — buscando nas lojas...' : ''}
      </p>
      {offers.length === 0 && !searching ? (
        <p className="text-sm text-[var(--pm-muted)]">
          Nenhuma loja com preço lido agora. Tenta as outras lojas abaixo.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {offers.map((o) => (
            <a
              key={o.store}
              href={o.url}
              target="_blank"
              rel="noreferrer"
              className={`block rounded-[10px] border p-2.5 hover:bg-[var(--pm-surface2)] ${
                cheapest && o.store === cheapest.store
                  ? 'border-2 border-[var(--pm-accent)]'
                  : 'border-[var(--pm-border)]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <StoreBadge store={o.store} label={STORE_LABELS[o.store] ?? o.store} big />
                {cheapest && o.store === cheapest.store && (
                  <span className="rounded-full bg-[var(--pm-badge)] px-2 py-0.5 text-xs font-extrabold text-[var(--pm-badge-text)]">
                    MENOR PREÇO
                  </span>
                )}
                <span className="ml-auto text-xl font-extrabold text-[var(--pm-price)]">
                  {o.price !== null ? formatBRL(o.price) : '—'}
                </span>
              </div>
              {/* Barra do preço em relação à loja mais cara */}
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--pm-surface2)]">
                <div
                  className="h-full rounded-full bg-[var(--pm-accent)]"
                  style={{
                    width: `${maxOffer > 0 ? Math.max(12, ((o.price ?? 0) / maxOffer) * 100) : 0}%`
                  }}
                />
              </div>
              <p className="mt-1.5 line-clamp-1 text-xs text-[var(--pm-muted)]">{o.name}</p>
            </a>
          ))}
        </div>
      )}

      <p className="mb-2 mt-4 text-sm font-extrabold text-[var(--pm-text)]">Buscar em mais lojas</p>
      <p className="mb-2 text-xs text-[var(--pm-muted)]">
        Essas lojas bloqueiam a leitura automática de preço, então o botão abre a busca do produto
        direto nelas.
      </p>
      <div className="flex flex-wrap gap-2">
        {EXTRA_STORES.map((s) => (
          <a
            key={s.id}
            href={s.searchUrl(query, slug)}
            target="_blank"
            rel="noreferrer"
            className="rounded-full ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]"
          >
            <StoreBadge store={s.id} label={s.label} big />
          </a>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const isDemoCatalog = products.some((p) => p.example)

  // Produtos salvos no coração — guardados no navegador da pessoa.
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => {
    try {
      const raw = localStorage.getItem('ta-barato-salvos')
      return raw ? (JSON.parse(raw) as SavedItem[]) : []
    } catch {
      return []
    }
  })
  const savedUrls = useMemo(() => new Set(savedItems.map((s) => s.url)), [savedItems])
  function toggleSaved(item: Omit<SavedItem, 'savedAt'>) {
    setSavedItems((prev) => {
      const next = prev.some((s) => s.url === item.url)
        ? prev.filter((s) => s.url !== item.url)
        : [{ ...item, savedAt: Date.now() }, ...prev]
      try {
        localStorage.setItem('ta-barato-salvos', JSON.stringify(next))
      } catch {
        // sem storage, vale só nesta visita
      }
      return next
    })
  }
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const [checkingId, setCheckingId] = useState<string | null>(null)
  const [checkProgress, setCheckProgress] = useState<string | null>(null)

  // Paginação do dashboard: com 1.000+ produtos, renderizar tudo de uma
  // vez pesa no navegador — mostra 60 por vez e carrega mais ao clicar.
  const PAGE_SIZE = 60
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE)


  const [storeFilter, setStoreFilter] = useState<'todas' | StoreId>('todas')
  const [categoryFilter, setCategoryFilter] = useState<'todas' | CategoryId>('todas')
  const [brandFilter, setBrandFilter] = useState<string>('todas')
  const [typeFilter, setTypeFilter] = useState<string>('todos')
  const [priceFilter, setPriceFilter] = useState<string>('todos')

  // Painel de filtros recolhível: as fileiras de loja e categoria ficam
  // dentro do botão "Filtros" em vez de ocuparem linhas no topo.
  const [showFilters, setShowFilters] = useState(false)
  const activeFilterCount =
    (storeFilter !== 'todas' ? 1 : 0) +
    (categoryFilter !== 'todas' ? 1 : 0) +
    (brandFilter !== 'todas' ? 1 : 0) +
    (typeFilter !== 'todos' ? 1 : 0) +
    (priceFilter !== 'todos' ? 1 : 0)
  const [sortBy, setSortBy] = useState<'desconto' | 'menor-preco' | 'recentes'>('desconto')

  const [manualPrice, setManualPrice] = useState<Record<string, string>>({})

  // Tema claro/escuro: salvo no navegador; na primeira visita usa a
  // preferência do sistema operacional/navegador.
  type Theme = 'light' | 'dark'
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem('monitor-de-precos-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('monitor-de-precos-theme', theme)
  }, [theme])

  // Busca estilo Buscapé
  const [searchQuery, setSearchQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [searchStores, setSearchStores] = useState<SearchStoreStatus[]>([])
  const [searchedQuery, setSearchedQuery] = useState<string | null>(null)
  const [searchMatchMode, setSearchMatchMode] = useState<'exact' | 'similar' | 'empty'>('exact')
  const [searchIsLocalCatalog, setSearchIsLocalCatalog] = useState(false)
  const [searchCatalogTotal, setSearchCatalogTotal] = useState(0)
  const [searchFocused, setSearchFocused] = useState(false)
  const [showManualAdd, setShowManualAdd] = useState(false)
  const [manualAddName, setManualAddName] = useState('')
  const [manualAddUrl, setManualAddUrl] = useState('')
  const [manualAddTarget, setManualAddTarget] = useState('')
  const [manualAddBusy, setManualAddBusy] = useState(false)
  const [compareFor, setCompareFor] = useState<string | null>(null)
  const [compareProduct, setCompareProduct] = useState<Product | null>(null)

  // Ordenação dos resultados da busca: relevância (a ordem do servidor —
  // modelo exato primeiro, depois menor preço), menor ou maior preço.
  type SearchSort = 'relevancia' | 'menor-preco' | 'maior-preco'
  const [searchSort, setSearchSort] = useState<SearchSort>('relevancia')
  const [monitoringUrl, setMonitoringUrl] = useState<string | null>(null)
  const searchRef = useRef<HTMLElement>(null)
  const searchBoxRef = useRef<HTMLDivElement>(null)
  const dealsRef = useRef<HTMLDivElement>(null)
  // Contador de buscas: dispara a rolagem até os resultados a cada busca,
  // mesmo repetindo o mesmo termo.
  const [searchNonce, setSearchNonce] = useState(0)
  // Busca salva: atualizar a página não perde a pesquisa nem o item que
  // estava na tela. O termo fica na URL (?q=) e no navegador, e a posição
  // da rolagem fica guardada pra voltar pro mesmo lugar.
  const suppressScrollRef = useRef(false)
  const pendingRestoreYRef = useRef<number | null>(null)

  // Ao buscar, a página desce sozinha até os resultados. Sem isso, no
  // celular a tela ficava no topo (cabeçalho + ofertas) e os resultados
  // nasciam escondidos abaixo — parecia que a busca não levava ao produto.
  useEffect(() => {
    if (searchNonce === 0) return
    if (suppressScrollRef.current) {
      suppressScrollRef.current = false
      return
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [searchNonce])

  // Fecha o dropdown de sugestões ao clicar fora da caixa de busca.
  useEffect(() => {
    const onDocMouseDown = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [])

  // Guarda a posição da rolagem o tempo todo.
  useEffect(() => {
    const save = () => {
      try {
        sessionStorage.setItem('ta-barato-scroll', String(window.scrollY))
      } catch {
        // sem storage, sem restauração — a busca continua salva na URL
      }
    }
    window.addEventListener('scroll', save, { passive: true })
    window.addEventListener('beforeunload', save)
    return () => {
      window.removeEventListener('scroll', save)
      window.removeEventListener('beforeunload', save)
    }
  }, [])

  // Ao abrir/atualizar: se tinha uma busca salva, refaz ela e volta pra
  // posição onde a pessoa estava.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    let saved = params.get('q')
    if (!saved) {
      try {
        saved = localStorage.getItem('ta-barato-busca')
      } catch {
        saved = null
      }
    }
    if (saved && saved.trim().length >= 2) {
      try {
        const y = Number(sessionStorage.getItem('ta-barato-scroll'))
        if (Number.isFinite(y) && y > 0) pendingRestoreYRef.current = y
      } catch {
        // segue sem posição salva
      }
      suppressScrollRef.current = true
      setSearchQuery(saved)
      runSearch(saved)
    }
    // só na abertura da página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Carrossel "Ofertas agora": rola os cards para o lado.
  function scrollDeals(dir: 1 | -1) {
    const el = dealsRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  async function refresh() {
    try {
      const list = await listProducts()
      setProducts(list)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui carregar os produtos.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  // Enquanto algum produto ainda não tem preço nem foto (verificação
  // automática do servidor ainda rodando), atualiza a lista sozinha a cada
  // 8 s por até ~3 min — assim o preço e a foto aparecem sem precisar
  // recarregar a página.
  const pollCount = useRef(0)
  const hasUnchecked = products.some((p) => p.history.length === 0)
  useEffect(() => {
    if (loading || !hasUnchecked || pollCount.current >= 22) return
    const t = setInterval(() => {
      pollCount.current += 1
      if (pollCount.current > 22) {
        clearInterval(t)
        return
      }
      refresh()
    }, 8000)
    return () => clearInterval(t)
  }, [loading, hasUnchecked])

  // Completude do card: foto vale mais que preço. Os 51 exemplos originais
  // nascem sem foto nem preço (a foto só vem numa leitura da loja, e a
  // Amazon costuma bloquear) — sem este critério eles ocupavam a primeira
  // página inteira e o site parecia estar "tudo sem foto", mesmo com o
  // catálogo inteiro com foto logo atrás.
  const completeness = (p: Product) =>
    (p.imageUrl ? 2 : 0) + (currentPrice(p) !== null ? 1 : 0)

  // "Ofertas agora": primeiro quem bateu o preço-alvo; depois completa o
  // carrossel até 40 opções pra arrastar — melhores descontos e preços do
  // catálogo, misturando as categorias pra não virar 40 teclados seguidos.
  const deals = useMemo(() => {
    const targetDeals = products
      .filter(isDeal)
      .sort((a, b) => completeness(b) - completeness(a))
    const seen = new Set(targetDeals.map((p) => p.id))
    const fill = products
      .filter((p) => !seen.has(p.id) && p.imageUrl && currentPrice(p) !== null)
      .sort(
        (a, b) =>
          (discountFromHighest(b) ?? 0) - (discountFromHighest(a) ?? 0) ||
          (currentPrice(a) ?? Infinity) - (currentPrice(b) ?? Infinity)
      )
    const byCategory = new Map<string, Product[]>()
    for (const p of fill) {
      const cat = p.category || 'outros'
      if (!byCategory.has(cat)) byCategory.set(cat, [])
      byCategory.get(cat)!.push(p)
    }
    const mixed: Product[] = []
    let round = 0
    while (mixed.length < fill.length) {
      let added = false
      for (const list of byCategory.values()) {
        if (list[round]) {
          mixed.push(list[round])
          added = true
        }
      }
      if (!added) break
      round++
    }
    return [...targetDeals, ...mixed].slice(0, 40)
  }, [products])

  const trackedUrls = useMemo(
    () => new Set(products.map((p) => normalizeUrl(p.url))),
    [products]
  )

  const categoriesInUse = useMemo(() => {
    const seen = new Set<CategoryId>()
    for (const p of products) seen.add(p.category || 'outros')
    return CATEGORY_IDS.filter((c) => seen.has(c))
  }, [products])

  // Marcas e tipos que realmente existem no catálogo, com contagem —
  // as opções mudam conforme loja/categoria escolhidas.
  const brandOptions = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of products) {
      if (storeFilter !== 'todas' && p.store !== storeFilter) continue
      if (categoryFilter !== 'todas' && (p.category || 'outros') !== categoryFilter) continue
      const brand = productBrand(p.name)
      if (brand) counts.set(brand, (counts.get(brand) ?? 0) + 1)
    }
    return FILTER_BRANDS.filter((b) => counts.has(b.id))
      .map((b) => ({ ...b, count: counts.get(b.id)! }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 24)
  }, [products, storeFilter, categoryFilter])

  const typeOptions = useMemo(
    () =>
      PRODUCT_TYPES.map((t) => ({
        ...t,
        count: products.filter((p) => matchesType(p.name, t.id)).length
      })).filter((t) => t.count > 0),
    [products]
  )

  const visible = useMemo(() => {
    let list = [...products]
    if (storeFilter !== 'todas') list = list.filter((p) => p.store === storeFilter)
    if (categoryFilter !== 'todas') list = list.filter((p) => (p.category || 'outros') === categoryFilter)
    if (brandFilter !== 'todas') list = list.filter((p) => productBrand(p.name) === brandFilter)
    if (typeFilter !== 'todos') list = list.filter((p) => matchesType(p.name, typeFilter))
    if (priceFilter !== 'todos') {
      const range = PRICE_RANGES.find((r) => r.id === priceFilter)
      if (range) {
        list = list.filter((p) => {
          const cur = currentPrice(p)
          return cur !== null && cur >= range.min && cur < range.max
        })
      }
    }
    if (sortBy === 'desconto') {
      list.sort(
        (a, b) =>
          (discountFromHighest(b) ?? -1) - (discountFromHighest(a) ?? -1) ||
          completeness(b) - completeness(a)
      )
    } else if (sortBy === 'menor-preco') {
      list.sort(
        (a, b) =>
          (currentPrice(a) ?? Infinity) - (currentPrice(b) ?? Infinity) ||
          completeness(b) - completeness(a)
      )
    } else {
      list.sort(
        (a, b) =>
          +new Date(b.createdAt) - +new Date(a.createdAt) ||
          completeness(b) - completeness(a)
      )
    }
    return list
  }, [products, storeFilter, categoryFilter, brandFilter, typeFilter, priceFilter, sortBy])

  async function runSearch(query: string, compareName?: string | null, product?: Product | null) {
    const q = query.trim()
    if (q.length < 2) {
      setError('Digite ao menos 2 letras para buscar.')
      return
    }
    setError(null)
    setNotice(null)
    setSearching(true)
    setSearchFocused(false)
    setShowManualAdd(false)
    setManualAddName(q)
    setManualAddUrl('')
    setManualAddTarget('')
    setCompareFor(compareName ?? null)
    setCompareProduct(product ?? null)
    // Salva a busca na URL e no navegador: atualizar a página mantém a
    // pesquisa (e dá pra compartilhar o link já com a busca).
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('q', q)
      window.history.replaceState(null, '', url)
      localStorage.setItem('ta-barato-busca', q)
    } catch {
      // se o navegador bloquear, a busca funciona do mesmo jeito
    }
    // Mostra a seção de resultados já no início (com "Buscando nas
    // lojas...") e rola até ela — o usuário vê a busca acontecendo no
    // lugar certo em vez de ficar olhando pro topo da página.
    setSearchResults([])
    setSearchStores([])
    setSearchMatchMode('exact')
    setSearchIsLocalCatalog(false)
    setSearchCatalogTotal(0)
    setSearchedQuery(q)
    setSearchNonce((n) => n + 1)
    try {
      const r = await searchProducts(q)
      setSearchResults(r.results)
      setSearchStores(r.stores)
      setSearchedQuery(r.query)
      setSearchMatchMode(r.matchMode ?? (r.results.length > 0 ? 'exact' : 'empty'))
      setSearchIsLocalCatalog(Boolean(r.isLocalCatalog))
      setSearchCatalogTotal(r.catalogTotal ?? 0)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui buscar agora. Tente de novo.')
    } finally {
      setSearching(false)
      // Voltando de um atualizar: retorna pro item onde estava. Duas
      // tentativas porque os produtos ainda podem estar carregando e
      // mudando a altura da página.
      const y = pendingRestoreYRef.current
      if (y !== null) {
        pendingRestoreYRef.current = null
        setTimeout(() => window.scrollTo(0, y), 250)
        setTimeout(() => window.scrollTo(0, y), 1200)
      }
    }
  }

  async function handleMonitor(result: SearchResult) {
    setMonitoringUrl(result.url)
    setError(null)
    try {
      const p = await addProduct({
        name: result.name,
        store: result.store,
        url: result.url,
        targetPrice: null,
        category: 'outros',
        imageUrl: result.imageUrl
      })
      setProducts((prev) => [p, ...prev])
      setNotice(`"${result.name}" entrou para o monitoramento! O preço vai ser verificado de tempos em tempos.`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui adicionar o produto.')
    } finally {
      setMonitoringUrl(null)
    }
  }

  function clearSearch() {
    setSearchQuery('')
    setSearchFocused(false)
    setSearchedQuery(null)
    setSearchResults([])
    setSearchStores([])
    setSearchMatchMode('exact')
    setSearchIsLocalCatalog(false)
    setSearchCatalogTotal(0)
    setShowManualAdd(false)
    setCompareFor(null)
    setCompareProduct(null)
    try {
      const url = new URL(window.location.href)
      url.searchParams.delete('q')
      window.history.replaceState(null, '', url)
      localStorage.removeItem('ta-barato-busca')
      sessionStorage.removeItem('ta-barato-scroll')
    } catch {
      // limpa a tela do mesmo jeito
    }
  }

  function detectStoreFromUrl(url: string): StoreId {
    const lower = url.toLowerCase()
    if (lower.includes('amazon.com')) return 'amazon'
    if (lower.includes('americanas.com')) return 'americanas'
    if (lower.includes('carrefour.com')) return 'carrefour'
    return 'outra'
  }

  async function handleManualAddFromSearch(e: React.FormEvent) {
    e.preventDefault()
    const cleanUrl = manualAddUrl.trim()
    const cleanName = manualAddName.trim() || searchedQuery || ''
    if (!cleanName || !cleanUrl) {
      setError('Informe o nome e o link (https://...) do produto.')
      return
    }
    const rawTarget = manualAddTarget.replace(',', '.').trim()
    const targetPrice = rawTarget ? Number(rawTarget) : null
    if (targetPrice !== null && (!Number.isFinite(targetPrice) || targetPrice <= 0)) {
      setError('Informe um preço-alvo válido maior que zero.')
      return
    }
    setManualAddBusy(true)
    setError(null)
    try {
      const created = await addProduct({
        name: cleanName,
        store: detectStoreFromUrl(cleanUrl),
        url: cleanUrl,
        targetPrice,
        category: 'outros',
        imageUrl: null
      })
      setProducts((prev) => [created, ...prev])
      setShowManualAdd(false)
      setManualAddUrl('')
      setManualAddTarget('')
      setNotice(`"${created.name}" foi adicionado ao monitoramento!`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não consegui adicionar o produto.')
    } finally {
      setManualAddBusy(false)
    }
  }

  const autocompleteItems = useMemo(
    () => (searchFocused ? getAutocompleteSuggestions(products, searchQuery, 6) : []),
    [products, searchQuery, searchFocused]
  )

  const QUICK_SEARCH_CHIPS = [
    'TCL C6K',
    'RTX 4060',
    'PS5',
    'Air Fryer',
    'iPhone',
    'Monitor 144Hz',
    'SSD NVMe',
    'Cafeteira'
  ]

  function handleCompare(p: Product) {
    // Marca + modelo (ex.: "TCL 65C6K"), não o nome inteiro — senão as
    // lojas devolvem produtos parecidos e o exato afunda na lista.
    const q = compareQuery(p.name)
    setSearchQuery(q)
    runSearch(q, p.name, p)
  }

  async function handleCheckAll() {
    setChecking(true)
    setNotice(null)
    setCheckProgress(null)
    try {
      // A verificação completa roda em lotes de 50 (o servidor verifica os
      // menos recentemente verificados) com progresso na tela — com 1.000+
      // produtos, tudo de uma vez travaria o servidor.
      let remaining = Infinity
      let total = products.length
      let checkedTotal = 0
      let first = true
      while (remaining > 0) {
        const r = await checkAll(50, first)
        first = false
        checkedTotal += r.checked
        remaining = r.remaining
        total = r.total
        setCheckProgress(`Verificando preços... ${total - remaining} de ${total} conferidos.`)
        if (r.checked === 0) break
      }
      await refresh()
      setNotice(`Preços verificados: ${checkedTotal} produto(s). Veja os alertas abaixo.`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Falha ao verificar os preços.')
    } finally {
      setChecking(false)
      setCheckProgress(null)
    }
  }

  async function handleCheckOne(id: string) {
    setCheckingId(id)
    try {
      const p = await checkProduct(id)
      setProducts((prev) => prev.map((x) => (x.id === id ? p : x)))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Falha ao verificar este produto.')
    } finally {
      setCheckingId(null)
    }
  }

  async function handleDelete(id: string, label: string) {
    if (!window.confirm(`Remover "${label}" do monitoramento?`)) return
    try {
      await deleteProduct(id)
      setProducts((prev) => prev.filter((x) => x.id !== id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui remover o produto.')
    }
  }

  async function handleManualPrice(id: string) {
    const raw = (manualPrice[id] || '').replace(',', '.')
    const price = Number(raw)
    if (!Number.isFinite(price) || price <= 0) {
      setError('Informe um preço válido para registrar manualmente.')
      return
    }
    try {
      const p = await addManualPrice(id, price)
      setProducts((prev) => prev.map((x) => (x.id === id ? p : x)))
      setManualPrice((prev) => ({ ...prev, [id]: '' }))
      setNotice('Preço registrado manualmente.')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui registrar o preço.')
    }
  }

  // O selo "Menor preço" é o menor preço entre TODOS os resultados — a
  // lista agora ordena primeiro pelo modelo exato, então o primeiro
  // resultado nem sempre é o mais barato.
  // Selo "Menor preço": é o menor entre o que foi realmente pesquisado
  // (modelo exato). Acessório (cabo, moldura...) e similar mais barato
  // não contam — senão o selo vai parar num cabo de R$ 92 ou numa TV
  // menor no meio das C6K.
  const exactPriced = searchResults.filter((r) => isExactSearchResult(r.name, searchedQuery))
  const priced = (exactPriced.length > 0 ? exactPriced : searchResults)
    .filter((r) => !isAccessoryName(r.name))
    .map((r) => r.price)
    .filter((p): p is number => p !== null)
  const cheapestPrice = priced.length > 0 ? Math.min(...priced) : null

  // Total de resultados da busca (contagens por loja, incluindo o catálogo).
  const totalSearchCount = searchStores.reduce((acc, s) => acc + (s.ok ? s.count : 0), 0)

  // Ordenação dos resultados aplicada no navegador: não muda a ordem que o
  // servidor devolve nem os filtros — só reordena o que está na tela.
  // Preços ausentes (null) vão sempre para o fim, em qualquer ordenação.
  const sortedSearchResults = useMemo(() => {
    const byPrice = (dir: 1 | -1) => (a: SearchResult, b: SearchResult) => {
      if (a.price === null && b.price === null) return 0
      if (a.price === null) return 1
      if (b.price === null) return -1
      return (a.price - b.price) * dir
    }
    if (searchSort !== 'relevancia') {
      return [...searchResults].sort(byPrice(searchSort === 'menor-preco' ? 1 : -1))
    }
    if (searchMatchMode === 'similar') {
      return searchResults
    }
    // Relevância: quando a busca tem código de modelo, prioriza o modelo
    // exato do mais barato pro mais caro; depois os similares.
    const exact = searchResults
      .filter((r) => isExactSearchResult(r.name, searchedQuery))
      .sort(byPrice(1))
    if (exact.length === 0) return searchResults
    const similar = searchResults.filter((r) => !isExactSearchResult(r.name, searchedQuery))
    return [...exact, ...similar]
  }, [searchResults, searchSort, searchedQuery, searchMatchMode])

  return (
    <div className="min-h-screen bg-[var(--pm-bg)]">
      <header className="sticky top-0 z-20 border-b border-[var(--pm-border)] bg-[var(--pm-surface)]">
        <div className="mx-auto max-w-6xl px-3 pb-2 pt-2 sm:px-4 sm:pb-3 sm:pt-4">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6.5px] bg-[#2563EB] text-base font-extrabold text-white sm:h-10 sm:w-10 sm:text-lg">
                R$
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-extrabold leading-tight tracking-[-0.02em] text-[var(--pm-text)] sm:text-2xl">
                  Tá Barato?
                </h1>
                <p className="hidden text-xs text-[var(--pm-muted)] sm:block">Compare preços antes de comprar</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
                title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)] sm:h-10 sm:w-10"
              >
                {theme === 'dark' ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
                    />
                  </svg>
                )}
              </button>
              <button
                onClick={handleCheckAll}
                disabled={checking || products.length === 0}
                aria-label="Verificar preços agora"
                title="Verificar preços agora"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--pm-accent)] text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)] disabled:cursor-not-allowed disabled:opacity-50 sm:h-auto sm:w-auto sm:px-4 sm:py-2 sm:text-sm sm:font-semibold"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className={`h-5 w-5 sm:hidden ${checking ? 'animate-spin' : ''}`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                  />
                </svg>
                <span className="hidden sm:inline">
                  {checking ? (checkProgress ?? 'Verificando...') : 'Verificar preços agora'}
                </span>
              </button>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              runSearch(searchQuery)
            }}
            className="mt-2 flex gap-2 sm:mt-3"
          >
            <div ref={searchBoxRef} className="relative flex-1 min-w-0">
              <input
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setSearchFocused(true)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchFocused(false)
                }}
                placeholder="Buscar qualquer produto... ex.: TCL C6K, RTX 4060, air fryer"
                className="h-10 w-full rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface2)] pl-3 pr-9 text-sm text-[var(--pm-text)] placeholder:text-[var(--pm-muted)] focus:border-[var(--pm-accent)] focus:outline-none sm:h-12 sm:pl-4 sm:pr-10 sm:text-base"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Limpar busca"
                  title="Limpar busca"
                  className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-sm font-bold text-[var(--pm-muted)] hover:bg-[var(--pm-border)] hover:text-[var(--pm-text)]"
                >
                  ×
                </button>
              )}
              {searchFocused && searchQuery.trim().length >= 2 && (
                <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface)] shadow-xl">
                  {autocompleteItems.length > 0 ? (
                    <ul className="divide-y divide-[var(--pm-border)]">
                      {autocompleteItems.map((item) => (
                        <li key={`${item.store}-${item.url}`}>
                          <button
                            type="button"
                            onClick={() => {
                              const clean = cleanSearchName(item.name)
                              setSearchQuery(clean)
                              setSearchFocused(false)
                              runSearch(clean)
                            }}
                            className="flex w-full items-center gap-2.5 px-3 py-2 text-left hover:bg-[var(--pm-surface2)]"
                          >
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt=""
                                className="h-9 w-9 shrink-0 rounded bg-white object-contain p-0.5"
                              />
                            ) : (
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[var(--pm-surface2)] text-[10px] font-bold text-[var(--pm-muted)]">
                                R$
                              </span>
                            )}
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-xs font-bold text-[var(--pm-text)] sm:text-sm">
                                {cleanSearchName(item.name)}
                              </span>
                              <span className="text-[11px] text-[var(--pm-muted)]">
                                {STORE_LABELS[item.store] ?? item.store}
                              </span>
                            </span>
                            <span className="shrink-0 text-xs font-extrabold text-[var(--pm-price)] sm:text-sm">
                              {item.price !== null ? formatBRL(item.price) : '—'}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-3 py-2.5 text-xs text-[var(--pm-muted)]">
                      Nenhum item exato no catálogo — toque abaixo para buscar ao vivo nas lojas.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => runSearch(searchQuery)}
                    className="block w-full border-t border-[var(--pm-border)] bg-[var(--pm-surface2)] px-3 py-2 text-left text-xs font-bold text-[var(--pm-accent)] hover:underline"
                  >
                    Buscar &ldquo;{searchQuery.trim()}&rdquo; em todas as lojas →
                  </button>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={searching}
              className="h-10 shrink-0 rounded-[10px] bg-[var(--pm-accent)] px-4 text-sm font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)] disabled:opacity-50 sm:h-12 sm:px-5 sm:text-base"
            >
              {searching ? 'Buscando...' : 'Buscar'}
            </button>
          </form>
          {checking && checkProgress && (
            <p className="mt-2 text-center text-xs font-medium text-[var(--pm-text)] sm:hidden">
              {checkProgress}
            </p>
          )}
          <p className="mt-2 hidden text-center text-xs text-[var(--pm-muted)] sm:block">
            Busca ao mesmo tempo na <strong>Amazon</strong>, <strong>Americanas</strong> e{' '}
            <strong>Carrefour</strong> — e mostra o menor preço primeiro.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-4 sm:py-6">
        {isDemoCatalog && (
          <div className="mb-4 rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface2)] px-4 py-3 text-sm text-[var(--pm-text)]">
            <strong>Demonstração — catálogo de exemplo.</strong>{' '}
            Os produtos e preços abaixo são dados de demonstração para mostrar como o
            comparador funciona; confira o preço atual na loja antes de comprar.
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-[10px] border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 px-4 py-3 text-sm text-red-800 dark:text-red-200">
            {error}
          </div>
        )}
        {notice && (
          <div className="mb-4 rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface2)] px-4 py-3 text-sm text-[var(--pm-text)]">
            {notice}
          </div>
        )}

        {searchedQuery !== null && (
          <section ref={searchRef} className="mb-8 scroll-mt-28 sm:scroll-mt-40">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold text-[var(--pm-text)]">
                {compareFor ? `Comparando preços de: ${compareFor}` : `Resultados para "${searchedQuery}"`}
              </h2>
              <button
                onClick={clearSearch}
                className="rounded-full bg-[var(--pm-surface)] px-3 py-1 text-xs font-semibold text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]"
              >
                Limpar busca
              </button>
              <label className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-[var(--pm-muted)]">
                Ordenar:
                <select
                  value={searchSort}
                  onChange={(e) => setSearchSort(e.target.value as SearchSort)}
                  className="rounded-[7px] border border-[var(--pm-border)] bg-[var(--pm-surface)] px-2.5 py-1 text-xs font-bold text-[var(--pm-text)] focus:border-[var(--pm-accent)] focus:outline-none"
                >
                  <option value="relevancia">Relevância</option>
                  <option value="menor-preco">Menor preço</option>
                  <option value="maior-preco">Maior preço</option>
                </select>
              </label>
            </div>

            <p className="mb-3 flex flex-wrap items-center gap-x-1.5 text-xs text-[var(--pm-muted)]">
              <span className="font-bold text-[var(--pm-text)]">
                {totalSearchCount} resultado(s){searchIsLocalCatalog && searchCatalogTotal > 0 ? ` no catálogo (${searchCatalogTotal} itens)` : ''}
              </span>
              {searchStores.map((st) => (
                <span
                  key={st.store}
                  className={st.ok ? '' : 'font-semibold text-amber-700 dark:text-amber-300'}
                >
                  · {STORE_LABELS[st.store]} {st.ok ? st.count : st.error || 'não foi possível ler'}
                </span>
              ))}
            </p>

            {searchMatchMode === 'similar' && searchResults.length > 0 && (
              <div className="mb-3 rounded-[10px] border border-amber-300/60 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/50 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200 sm:text-sm">
                Não encontrei exatamente <strong>&ldquo;{searchedQuery}&rdquo;</strong> no catálogo — mostrando{' '}
                <strong>{searchResults.length}</strong> produto(s) parecido(s) abaixo.
              </div>
            )}

            {searchResults.length > 0 && (searchIsLocalCatalog || searchMatchMode === 'similar') && (
              <div className="mb-4 rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface)] px-3 py-2.5">
                <p className="mb-2 text-xs font-bold text-[var(--pm-text)]">
                  Buscar &ldquo;{searchedQuery}&rdquo; ao vivo nas lojas:
                </p>
                <div className="flex flex-wrap gap-2">
                  {buildLiveStoreLinks(searchedQuery).map((store) => (
                    <a
                      key={store.id}
                      href={store.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[var(--pm-border)] bg-[var(--pm-surface2)] px-3 py-1 text-xs font-bold text-[var(--pm-text)] hover:border-[var(--pm-accent)] hover:text-[var(--pm-accent)]"
                    >
                      {store.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            )}

            {compareProduct && (
              <ComparePanel
                product={compareProduct}
                results={searchResults}
                query={searchedQuery}
                searching={searching}
              />
            )}

            {searching ? (
              compareProduct ? null : (
                <p className="rounded-[10px] border border-dashed border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 text-center text-sm text-[var(--pm-muted)]">
                  Buscando produtos...
                </p>
              )
            ) : searchResults.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-[var(--pm-border)] bg-[var(--pm-surface)] p-5 text-center">
                <p className="text-sm font-bold text-[var(--pm-text)]">
                  Nenhum item para &ldquo;{searchedQuery}&rdquo; no catálogo de demonstração
                  {searchCatalogTotal > 0 ? ` (${searchCatalogTotal} itens)` : ''}.
                </p>
                <p className="mt-1 text-xs text-[var(--pm-muted)]">
                  Pesquise ao vivo direto nas lojas com 1 toque ou cole o link do produto para monitorar aqui:
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {buildLiveStoreLinks(searchedQuery).map((store) => (
                    <a
                      key={store.id}
                      href={store.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[8px] bg-[var(--pm-accent)] px-3.5 py-2 text-xs font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)] sm:text-sm"
                    >
                      Buscar na {store.label} ↗
                    </a>
                  ))}
                </div>

                <div className="mt-5 border-t border-[var(--pm-border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setShowManualAdd((v) => !v)}
                    className="rounded-[8px] border border-[var(--pm-accent)] px-4 py-2 text-xs font-bold text-[var(--pm-text)] hover:bg-[var(--pm-surface2)] sm:text-sm"
                  >
                    {showManualAdd ? 'Fechar formulário' : '+ Colar link do produto para monitorar'}
                  </button>
                  {showManualAdd && (
                    <form
                      onSubmit={handleManualAddFromSearch}
                      className="mx-auto mt-3 max-w-lg space-y-2.5 rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface2)] p-3 text-left"
                    >
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[var(--pm-text)]">
                          Nome do produto
                        </label>
                        <input
                          value={manualAddName}
                          onChange={(e) => setManualAddName(e.target.value)}
                          placeholder="Ex.: Smart TV TCL 55C6K"
                          className="h-9 w-full rounded-[8px] border border-[var(--pm-border)] bg-[var(--pm-surface)] px-3 text-xs text-[var(--pm-text)] focus:border-[var(--pm-accent)] focus:outline-none sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[var(--pm-text)]">
                          Link da loja (http/https)
                        </label>
                        <input
                          value={manualAddUrl}
                          onChange={(e) => setManualAddUrl(e.target.value)}
                          placeholder="https://www.amazon.com.br/dp/..."
                          className="h-9 w-full rounded-[8px] border border-[var(--pm-border)] bg-[var(--pm-surface)] px-3 text-xs text-[var(--pm-text)] focus:border-[var(--pm-accent)] focus:outline-none sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-[var(--pm-text)]">
                          Preço-alvo opcional (R$)
                        </label>
                        <input
                          value={manualAddTarget}
                          onChange={(e) => setManualAddTarget(e.target.value)}
                          inputMode="decimal"
                          placeholder="Ex.: 2499,90"
                          className="h-9 w-full rounded-[8px] border border-[var(--pm-border)] bg-[var(--pm-surface)] px-3 text-xs text-[var(--pm-text)] focus:border-[var(--pm-accent)] focus:outline-none sm:text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={manualAddBusy}
                        className="w-full rounded-[8px] bg-[var(--pm-accent)] px-4 py-2 text-xs font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)] disabled:opacity-50 sm:text-sm"
                      >
                        {manualAddBusy ? 'Adicionando...' : 'Adicionar ao monitoramento'}
                      </button>
                    </form>
                  )}
                </div>

                <div className="mt-5 border-t border-[var(--pm-border)] pt-4">
                  <p className="mb-2 text-xs font-semibold text-[var(--pm-muted)]">
                    Ou experimente buscar no catálogo:
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {QUICK_SEARCH_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          setSearchQuery(chip)
                          runSearch(chip)
                        }}
                        className="rounded-full bg-[var(--pm-surface2)] px-3 py-1 text-xs font-bold text-[var(--pm-text)] ring-1 ring-[var(--pm-border)] hover:border-[var(--pm-accent)]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {sortedSearchResults.map((r, idx) => {
                  const already = trackedUrls.has(normalizeUrl(r.url))
                  const isCheapest = cheapestPrice !== null && r.price === cheapestPrice
                  const hasModelExact = searchMatchMode === 'exact' && sortedSearchResults.some((x) => isExactSearchResult(x.name, searchedQuery))
                  const exact = isExactSearchResult(r.name, searchedQuery)
                  const prevExact =
                    idx > 0 && isExactSearchResult(sortedSearchResults[idx - 1].name, searchedQuery)
                  const showExactHeading =
                    searchSort === 'relevancia' && hasModelExact && exact && idx === 0
                  const showSimilarHeading =
                    searchSort === 'relevancia' && hasModelExact && !exact && (idx === 0 || prevExact)
                  const showCatalogHeading =
                    searchSort === 'relevancia' && searchMatchMode === 'exact' && !hasModelExact && idx === 0
                  const code = modelCode(r.name)
                  return (
                    <Fragment key={`${r.store}-${r.url}`}>
                      {showExactHeading && (
                        <h3 className="col-span-full text-base font-extrabold text-[var(--pm-text)]">
                          {searchedQuery} — o que você pesquisou, do mais barato pro mais caro
                        </h3>
                      )}
                      {showCatalogHeading && (
                        <h3 className="col-span-full text-base font-extrabold text-[var(--pm-text)]">
                          Encontrados para &ldquo;{searchedQuery}&rdquo;
                        </h3>
                      )}
                      {showSimilarHeading && (
                        <h3 className="col-span-full mt-2 text-base font-extrabold text-[var(--pm-text)]">
                          Similares
                        </h3>
                      )}
                    <article
                      className="relative rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface)] p-2"
                    >
                      <HeartButton
                        saved={savedUrls.has(r.url)}
                        name={r.name}
                        onToggle={() =>
                          toggleSaved({ url: r.url, name: r.name, store: r.store, price: r.price, imageUrl: r.imageUrl })
                        }
                      />
                      <a href={r.url} target="_blank" rel="noreferrer" aria-label={`Ver ${r.name} na loja`}>
                        <ProductImage src={r.imageUrl} name={r.name} compact />
                      </a>
                      <div className="mt-2 flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-[var(--pm-text)]">
                          <a href={r.url} target="_blank" rel="noreferrer" className="hover:underline">
                            {cleanSearchName(r.name)}
                          </a>
                        </h3>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        <StoreBadge store={r.store} label={STORE_LABELS[r.store] ?? r.store} />
                        {code && (
                          <span className="rounded-full bg-[var(--pm-surface2)] px-2 py-0.5 text-xs font-extrabold text-[var(--pm-text)]">
                            {code}
                          </span>
                        )}
                        {isCheapest && (
                          <span className="rounded-full bg-[var(--pm-badge)] px-2 py-0.5 text-xs font-bold text-[var(--pm-badge-text)]">
                            Menor preço
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xl font-extrabold text-[var(--pm-price)] sm:text-2xl">
                        {r.price !== null ? formatBRL(r.price) : 'Preço não informado'}
                      </p>
                      <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:gap-2">
                        {already ? (
                          <span className="w-full rounded-[7.5px] border border-[var(--pm-accent)] px-3 py-1.5 text-center text-xs font-bold text-[var(--pm-text)] sm:w-auto sm:flex-1 sm:text-sm">
                            Já monitorando ✓
                          </span>
                        ) : (
                          <button
                            onClick={() => handleMonitor(r)}
                            disabled={monitoringUrl === r.url}
                            className="w-full rounded-[7.5px] bg-[var(--pm-accent)] px-3 py-1.5 text-xs font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)] disabled:opacity-50 sm:w-auto sm:flex-1 sm:text-sm"
                          >
                            {monitoringUrl === r.url ? 'Adicionando...' : 'Monitorar'}
                          </button>
                        )}
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full rounded-[7.5px] border border-[var(--pm-accent)] px-3 py-1.5 text-center text-xs font-bold text-[var(--pm-text)] hover:bg-[var(--pm-surface2)] sm:w-auto sm:text-sm"
                        >
                          Ver na loja
                        </a>
                      </div>
                    </article>
                    </Fragment>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {deals.length > 0 && (
          <section className="mb-8">
            <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-xl font-extrabold text-[var(--pm-text)]">
                {isDemoCatalog ? 'Ofertas do catálogo de demonstração' : 'Ofertas agora'} ({deals.length})
              </h2>
              <p className="text-sm text-[var(--pm-muted)]">
                No preço-alvo e os melhores preços do catálogo — arrasta pro lado:
              </p>
              <div className="ml-auto hidden gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollDeals(-1)}
                  aria-label="Ver ofertas anteriores"
                  title="Ver ofertas anteriores"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pm-surface)] text-lg font-bold text-[var(--pm-text)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => scrollDeals(1)}
                  aria-label="Ver próximas ofertas"
                  title="Ver próximas ofertas"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pm-surface)] text-lg font-bold text-[var(--pm-text)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]"
                >
                  ›
                </button>
              </div>
            </div>
            <div
              ref={dealsRef}
              className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2"
            >
              {deals.map((p) => {
                const cur = currentPrice(p)
                const target = p.targetPrice
                const isTargetDeal = isDeal(p)
                const disc = discountFromHighest(p)
                const belowPct =
                  cur !== null && target !== null && target > 0 && cur < target
                    ? Math.round(((target - cur) / target) * 100)
                    : 0
                return (
                  <article
                    key={p.id}
                    className="relative w-[78%] shrink-0 snap-start rounded-[10px] border-2 border-[var(--pm-accent)] bg-[var(--pm-surface)] p-3 sm:w-[300px] lg:w-[320px]"
                  >
                    <HeartButton
                      saved={savedUrls.has(p.url)}
                      name={p.name}
                      onToggle={() =>
                        toggleSaved({ url: p.url, name: p.name, store: p.store, price: cur, imageUrl: p.imageUrl ?? null })
                      }
                    />
                    <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Ver ${p.name} na loja`}>
                      <ProductImage src={p.imageUrl} name={p.name} />
                    </a>
                    <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] font-bold leading-snug text-[var(--pm-text)]">
                      <a href={p.url} target="_blank" rel="noreferrer" className="hover:underline">
                        {cleanSearchName(p.name)}
                      </a>
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <StoreBadge store={p.store} label={STORE_LABELS[p.store] ?? p.store} big />
                      {isTargetDeal && (
                        <span className="rounded-full bg-[var(--pm-badge)] px-2 py-0.5 text-xs font-extrabold text-[var(--pm-badge-text)]">
                          OFERTA!
                        </span>
                      )}
                      {belowPct > 0 && (
                        <span className="rounded-full bg-[var(--pm-surface2)] px-2 py-0.5 text-xs font-bold text-[var(--pm-text)]">
                          {belowPct}% abaixo da meta
                        </span>
                      )}
                      {!isTargetDeal && disc !== null && disc > 0 && (
                        <span className="rounded-full bg-[var(--pm-badge)] px-2 py-0.5 text-xs font-extrabold text-[var(--pm-badge-text)]">
                          -{Math.round(disc)}%
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-[var(--pm-price)]">
                      {cur !== null ? formatBRL(cur) : 'Preço não lido ainda'}
                    </p>
                    <p className="mt-1 text-xs text-[var(--pm-muted)]">
                      {target !== null ? `Meta: ${formatBRL(target)}` : 'Menor preço já visto'}
                      {lowestPrice(p) !== null && lowestPrice(p) !== cur
                        ? ` · Menor já visto: ${formatBRL(lowestPrice(p)!)}`
                        : ''}
                    </p>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block rounded-[7.5px] bg-[var(--pm-accent)] px-3 py-1.5 text-center text-sm font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)]"
                    >
                      Ver na loja
                    </a>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        <section className="mb-8">
          <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-xl font-extrabold text-[var(--pm-text)]">
              Seus produtos salvos ({savedItems.length})
            </h2>
            <p className="text-sm text-[var(--pm-muted)]">
              Toque no coração de um produto pra ele ficar aqui.
            </p>
          </div>
          {savedItems.length === 0 ? (
            <p className="rounded-[10px] border border-dashed border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 text-center text-sm text-[var(--pm-muted)]">
              Nenhum produto salvo ainda. Toque no ♡ no canto de um card pra salvar.
            </p>
          ) : (
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2">
              {savedItems.map((s) => {
                const live = products.find((p) => p.url === s.url)
                const price = live ? currentPrice(live) : s.price
                return (
                  <article
                    key={s.url}
                    className="relative w-[78%] shrink-0 snap-start rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface)] p-3 sm:w-[300px] lg:w-[320px]"
                  >
                    <HeartButton saved name={s.name} onToggle={() => toggleSaved(s)} />
                    <a href={s.url} target="_blank" rel="noreferrer" aria-label={`Ver ${s.name} na loja`}>
                      <ProductImage src={s.imageUrl} name={s.name} />
                    </a>
                    <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] font-bold leading-snug text-[var(--pm-text)]">
                      <a href={s.url} target="_blank" rel="noreferrer" className="hover:underline">
                        {cleanSearchName(s.name)}
                      </a>
                    </h3>
                    <div className="mt-2">
                      <StoreBadge store={s.store} label={STORE_LABELS[s.store as StoreId] ?? s.store} big />
                    </div>
                    <p className="mt-2 text-2xl font-extrabold text-[var(--pm-price)]">
                      {price !== null ? formatBRL(price) : 'Preço não lido ainda'}
                    </p>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block rounded-[7.5px] bg-[var(--pm-accent)] px-3 py-1.5 text-center text-sm font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)]"
                    >
                      Ver na loja
                    </a>
                  </article>
                )
              })}
            </div>
          )}
        </section>


        <section>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-extrabold text-[var(--pm-text)]">
              Produtos monitorados ({products.length})
            </h2>
            <div className="ml-auto flex flex-wrap gap-2">
              {/* Botão de filtros bem destacado (preenchido, igual ao
                  "Buscar") — antes era discreto demais e passava batido */}
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                aria-expanded={showFilters}
                className="flex items-center gap-2 rounded-[10px] bg-[var(--pm-accent)] px-4 py-2 text-sm font-extrabold text-[var(--pm-on-accent)] shadow-sm hover:bg-[var(--pm-accent2)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.2}
                  stroke="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5.25h18M6.75 12h10.5M10.5 18.75h3"
                  />
                </svg>
                Filtros
                {storeFilter !== 'todas' && (
                  <span className="font-semibold opacity-70">
                    · {STORE_LABELS[storeFilter]}
                  </span>
                )}
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--pm-on-accent)] text-[11px] font-extrabold text-[var(--pm-accent)]">
                    {activeFilterCount}
                  </span>
                )}
                <span
                  className={`inline-block text-[10px] transition-transform ${
                    showFilters ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'desconto' | 'menor-preco' | 'recentes')}
                className="rounded-[7px] border border-[var(--pm-border)] bg-[var(--pm-surface)] px-3 py-1.5 text-sm font-medium text-[var(--pm-text)] focus:border-[var(--pm-accent)] focus:outline-none"
              >
                <option value="desconto">Maior desconto</option>
                <option value="menor-preco">Menor preço</option>
                <option value="recentes">Mais recentes</option>
              </select>
            </div>
          </div>

          {showFilters && (
            <div className="mb-4 rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface)] p-3">
              <p className="mb-2 text-xs font-bold text-[var(--pm-text)]">Loja</p>
              {/* Chips quebram pra baixo (várias linhas), sem rolar pro lado */}
              <div className="mb-3 flex flex-wrap gap-2">
                <button
                  onClick={() => setStoreFilter('todas')}
                  data-active={storeFilter === 'todas' ? 'true' : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                    storeFilter === 'todas'
                      ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                      : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                  }`}
                >
                  Todos
                </button>
                {STORE_IDS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStoreFilter(s)}
                    data-active={storeFilter === s ? 'true' : undefined}
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                      storeFilter === s
                        ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                        : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                    }`}
                  >
                    {STORE_LABELS[s]}
                  </button>
                ))}
              </div>
              <p className="mb-2 text-xs font-bold text-[var(--pm-text)]">Categoria</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setCategoryFilter('todas')}
                  data-active={categoryFilter === 'todas' ? 'true' : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                    categoryFilter === 'todas'
                      ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                      : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                  }`}
                >
                  Todas as categorias
                </button>
                {categoriesInUse.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategoryFilter(c)}
                    data-active={categoryFilter === c ? 'true' : undefined}
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                      categoryFilter === c
                        ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                        : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                    }`}
                  >
                    {CATEGORY_LABELS[c]}
                  </button>
                ))}
              </div>

              <p className="mb-2 mt-4 text-xs font-bold text-[var(--pm-text)]">Tipo de produto</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTypeFilter('todos')}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                    typeFilter === 'todos'
                      ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                      : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                  }`}
                >
                  Todos
                </button>
                {typeOptions.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTypeFilter(t.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                      typeFilter === t.id
                        ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                        : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                    }`}
                  >
                    {t.label} ({t.count})
                  </button>
                ))}
              </div>

              <p className="mb-2 mt-4 text-xs font-bold text-[var(--pm-text)]">Marca</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setBrandFilter('todas')}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                    brandFilter === 'todas'
                      ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                      : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                  }`}
                >
                  Todas
                </button>
                {brandOptions.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBrandFilter(b.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                      brandFilter === b.id
                        ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                        : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                    }`}
                  >
                    {b.label} ({b.count})
                  </button>
                ))}
              </div>

              <p className="mb-2 mt-4 text-xs font-bold text-[var(--pm-text)]">Faixa de preço</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setPriceFilter('todos')}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                    priceFilter === 'todos'
                      ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                      : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                  }`}
                >
                  Todos os preços
                </button>
                {PRICE_RANGES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setPriceFilter(r.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                      priceFilter === r.id
                        ? 'bg-[var(--pm-accent)] text-[var(--pm-on-accent)]'
                        : 'bg-[var(--pm-surface)] text-[var(--pm-muted)] ring-1 ring-[var(--pm-border)] hover:bg-[var(--pm-surface2)]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              {activeFilterCount > 0 && (
                <button
                  onClick={() => {
                    setStoreFilter('todas')
                    setCategoryFilter('todas')
                    setBrandFilter('todas')
                    setTypeFilter('todos')
                    setPriceFilter('todos')
                  }}
                  className="mt-4 rounded-full bg-[var(--pm-accent)] px-4 py-1.5 text-xs font-extrabold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)]"
                >
                  Limpar todos os filtros ({visible.length} produtos)
                </button>
              )}
            </div>
          )}

          {loading ? (
            <p className="text-sm text-[var(--pm-muted)]">Carregando produtos...</p>
          ) : visible.length === 0 ? (
            <p className="rounded-[10px] border border-dashed border-[var(--pm-border)] bg-[var(--pm-surface)] p-6 text-center text-sm text-[var(--pm-muted)]">
              Nenhum produto por aqui ainda. Busque um produto acima ou adicione por link.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {visible.slice(0, visibleLimit).map((p) => {
                  const cur = currentPrice(p)
                  const low = lowestPrice(p)
                  const high = highestPrice(p)
                  const deal = isDeal(p)
                  const disc = discountFromHighest(p)
                  return (
                    <article
                      key={p.id}
                      className={`relative rounded-[10px] bg-[var(--pm-surface)] p-2 ${
                        deal ? 'border-2 border-[var(--pm-accent)]' : 'border border-[var(--pm-border)]'
                      }`}
                    >
                      <HeartButton
                        saved={savedUrls.has(p.url)}
                        name={p.name}
                        onToggle={() =>
                          toggleSaved({ url: p.url, name: p.name, store: p.store, price: cur, imageUrl: p.imageUrl ?? null })
                        }
                      />
                      <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Ver ${p.name} na loja`}>
                        <ProductImage src={p.imageUrl} name={p.name} compact />
                      </a>
                      <div className="mt-2 flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-[var(--pm-text)]">
                          <a href={p.url} target="_blank" rel="noreferrer" className="hover:underline">
                            {cleanSearchName(p.name)}
                          </a>
                        </h3>
                        {deal && (
                          <span className="shrink-0 rounded-full bg-[var(--pm-badge)] px-2 py-1 text-xs font-extrabold text-[var(--pm-badge-text)]">
                            OFERTA!
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1">
                        <StoreBadge store={p.store} label={STORE_LABELS[p.store] ?? p.store} />
                        <span className="rounded-full bg-[var(--pm-surface2)] px-2 py-0.5 text-xs font-semibold text-[var(--pm-muted)]">
                          {CATEGORY_LABELS[p.category || 'outros']}
                        </span>
                        {p.example && (
                          <span className="rounded-full bg-[var(--pm-surface2)] px-2 py-0.5 text-xs font-semibold text-[var(--pm-muted)]">
                            Demonstração
                          </span>
                        )}
                        {p.targetPrice !== null && !deal && (
                          <span className="rounded-full bg-[var(--pm-surface2)] px-2 py-0.5 text-xs font-bold text-[var(--pm-text)]">
                            Meta: {formatBRL(p.targetPrice)}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-end gap-2">
                        <span className="text-xl font-extrabold text-[var(--pm-price)] sm:text-2xl">
                          {cur !== null
                            ? formatBRL(cur)
                            : p.lastError
                              ? 'Preço não lido ainda'
                              : 'Buscando preço e foto…'}
                        </span>
                        {disc !== null && (
                          <span className="mb-1 rounded bg-[var(--pm-surface2)] px-1.5 py-0.5 text-xs font-bold text-[var(--pm-text)]">
                            -{disc}% da máxima
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[var(--pm-muted)]">
                        Menor preço já visto: {low !== null ? formatBRL(low) : '—'}
                        {high !== null && high !== low ? ` · Maior: ${formatBRL(high)}` : ''}
                        <br />
                        {p.example
                          ? 'Dados de demonstração'
                          : `Última verificação: ${timeAgo(p.lastCheckedAt)}`}
                      </p>

                      {p.lastError && (
                        <p className="mt-2 rounded-[6.5px] bg-amber-50 dark:bg-amber-950 px-2 py-1 text-xs text-amber-800 dark:text-amber-200">
                          {p.lastError}
                        </p>
                      )}

                      <div className="mt-2">
                        <Sparkline points={p.history} />
                        {p.history.length > 0 && (
                          <p className="text-xs text-[var(--pm-muted)]">
                            {p.history.length} registro(s) de preço
                          </p>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-[7.5px] border border-[var(--pm-accent)] px-3 py-1.5 text-xs font-bold text-[var(--pm-text)] hover:bg-[var(--pm-surface2)]"
                        >
                          Ver na loja
                        </a>
                        <button
                          onClick={() => handleCompare(p)}
                          className="rounded-[7.5px] border border-[var(--pm-border)] px-3 py-1.5 text-xs font-bold text-[var(--pm-muted)] hover:bg-[var(--pm-surface2)]"
                        >
                          Ver em outras lojas
                        </button>
                        <button
                          onClick={() => handleCheckOne(p.id)}
                          disabled={checkingId === p.id}
                          className="rounded-[7.5px] border border-[var(--pm-border)] px-3 py-1.5 text-xs font-bold text-[var(--pm-muted)] hover:bg-[var(--pm-surface2)] disabled:opacity-50"
                        >
                          {checkingId === p.id ? 'Verificando...' : 'Verificar este'}
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="rounded-[7.5px] border border-red-200 dark:border-red-800 px-3 py-1.5 text-xs font-bold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
                        >
                          Remover
                        </button>
                      </div>

                      <div className="mt-2 flex gap-2 border-t border-[var(--pm-border)] pt-3">
                        <input
                          value={manualPrice[p.id] || ''}
                          onChange={(e) =>
                            setManualPrice((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          inputMode="decimal"
                          placeholder="Registrar preço manualmente (R$)"
                          className="w-full rounded-[10px] border border-[var(--pm-border)] bg-[var(--pm-surface2)] px-2 py-1.5 text-xs text-[var(--pm-text)] focus:border-[var(--pm-accent)] focus:outline-none"
                        />
                        <button
                          onClick={() => handleManualPrice(p.id)}
                          className="shrink-0 rounded-[7.5px] bg-[var(--pm-accent)] px-3 py-1.5 text-xs font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)]"
                        >
                          Registrar
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
              <div className="mt-6 text-center">
                <p className="mb-2 text-sm text-[var(--pm-muted)]">
                  Mostrando {Math.min(visibleLimit, visible.length)} de {visible.length} produto(s)
                </p>
                {visible.length > visibleLimit && (
                  <button
                    onClick={() => setVisibleLimit((l) => l + PAGE_SIZE)}
                    className="rounded-[7.5px] bg-[var(--pm-accent)] px-6 py-3 text-sm font-bold text-[var(--pm-on-accent)] hover:bg-[var(--pm-accent2)]"
                  >
                    Carregar mais ({visible.length - visibleLimit} restantes)
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        <footer className="mt-10 border-t border-[var(--pm-border)] pt-4 text-center text-xs text-[var(--pm-muted)]">
          <p>
            <strong>Tá Barato?</strong> ·{' '}
            <a
              href="https://github.com/Morgadoxss"
              target="_blank"
              rel="noreferrer"
              className="font-semibold hover:underline"
            >
              © 2026 Guilherme Broggio Sousa (Morgadoxss)
            </a>
          </p>
          <p className="mt-1">
            O Tá Barato? busca os preços nas lojas e mostra os alertas aqui no site. Se a
            leitura automática falhar, o site avisa e você pode registrar o preço manualmente.
            Preços exibidos são os informados pelas lojas no momento da verificação.
          </p>
        </footer>
      </main>
    </div>
  )
}
