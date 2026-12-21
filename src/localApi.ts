import {
  CATEGORY_IDS,
  CategoryId,
  Product,
  SearchResult,
  SearchStoreStatus,
  STORE_IDS,
  StoreId
} from '../shared/types'
import { SEED_SUBSET } from './seedSubset'

const STORAGE_KEY = 'monitor_precos_pages_v1'
const STATIC_CHECK_NOTE =
  'Modo demonstração (GitHub Pages): a leitura automática da loja requer o servidor local Node.js (CORS do navegador). Use "Registrar preço" para atualizar o histórico.'

interface LocalStore {
  products: Product[]
  checkRoundStart: string | null
}

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

function buildSeedProducts(): Product[] {
  const now = new Date().toISOString()
  return SEED_SUBSET.map((d, i) => ({
    id: `pages-ex-${i + 1}`,
    name: d.name,
    store: d.store,
    url: d.url,
    targetPrice: d.targetPrice,
    category: d.category,
    imageUrl: d.imageUrl ?? null,
    createdAt: d.checkedAt ?? now,
    example: true,
    history:
      typeof d.price === 'number'
        ? [{ price: d.price, checkedAt: d.checkedAt ?? now, source: 'auto' as const }]
        : [],
    lastError: null,
    lastCheckedAt: typeof d.price === 'number' ? (d.checkedAt ?? now) : null
  }))
}

function loadStore(): LocalStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalStore>
      if (parsed && Array.isArray(parsed.products)) {
        return {
          products: parsed.products,
          checkRoundStart:
            typeof parsed.checkRoundStart === 'string' ? parsed.checkRoundStart : null
        }
      }
    }
  } catch {
    // storage indisponível ou corrompido: recria a partir do seed
  }
  const seeded: LocalStore = {
    products: buildSeedProducts(),
    checkRoundStart: null
  }
  saveStore(seeded)
  return seeded
}

function saveStore(state: LocalStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignora erro de quota
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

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
  if (isAccessory && tier === 0) tier = 1
  return tier
}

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

export async function listProductsLocal(): Promise<Product[]> {
  return clone(loadStore().products)
}

export async function searchProductsLocal(q: string): Promise<{
  query: string
  results: SearchResult[]
  stores: SearchStoreStatus[]
}> {
  const query = q.trim()
  if (query.length < 2) {
    throw new Error('Digite ao menos 2 letras para buscar.')
  }
  const tokens = queryTokens(query)
  const state = loadStore()
  const matches: SearchResult[] = []
  for (const p of state.products) {
    const name = normalizeSearchText(p.name)
    if (!tokens.every((t) => name.includes(t))) continue
    const price = p.history.length > 0 ? p.history[p.history.length - 1].price : null
    matches.push({ name: p.name, store: p.store, price, imageUrl: p.imageUrl ?? null, url: p.url })
  }
  const byStore = (storeId: StoreId): SearchResult[] =>
    sortSearchResults(
      dedupeSearchResults(matches.filter((r) => r.store === storeId)),
      tokens
    ).slice(0, 60)

  const amzAll = byStore('amazon')
  const ameAll = byStore('americanas')
  const carAll = byStore('carrefour')
  const otherAll = byStore('outra')

  const stores: SearchStoreStatus[] = [
    { store: 'amazon', ok: true, count: amzAll.length, error: null },
    { store: 'americanas', ok: true, count: ameAll.length, error: null },
    { store: 'carrefour', ok: true, count: carAll.length, error: null }
  ]
  const results = sortSearchResults([...amzAll, ...ameAll, ...carAll, ...otherAll], tokens)
  return { query, results, stores }
}

export async function addProductLocal(input: {
  name: string
  store: string
  url: string
  targetPrice: number | null
  category?: string
  imageUrl?: string | null
}): Promise<Product> {
  if (!input.name || !input.name.trim()) {
    throw new Error('Informe o nome do produto.')
  }
  if (!input.url || !/^https?:\/\//i.test(input.url.trim())) {
    throw new Error('Informe um link válido do produto (começando com http).')
  }
  if (!(STORE_IDS as string[]).includes(input.store)) {
    throw new Error('Escolha uma loja válida.')
  }
  const target =
    input.targetPrice === null || input.targetPrice === undefined
      ? null
      : Number(input.targetPrice)
  if (target !== null && (!Number.isFinite(target) || target <= 0)) {
    throw new Error('O preço-alvo deve ser um valor maior que zero.')
  }
  const cat: CategoryId =
    input.category && (CATEGORY_IDS as string[]).includes(input.category)
      ? (input.category as CategoryId)
      : 'outros'
  let manualImage: string | null = null
  if (typeof input.imageUrl === 'string' && input.imageUrl.trim()) {
    if (!/^https?:\/\//i.test(input.imageUrl.trim())) {
      throw new Error('O link da foto deve começar com http.')
    }
    manualImage = input.imageUrl.trim()
  }

  const product: Product = {
    id: uid(),
    name: input.name.trim(),
    store: input.store as StoreId,
    url: input.url.trim(),
    targetPrice: target,
    category: cat,
    imageUrl: manualImage,
    createdAt: new Date().toISOString(),
    history: [],
    lastError: STATIC_CHECK_NOTE,
    lastCheckedAt: null
  }
  const state = loadStore()
  state.products.unshift(product)
  saveStore(state)
  return clone(product)
}

export async function deleteProductLocal(id: string): Promise<void> {
  const state = loadStore()
  const before = state.products.length
  state.products = state.products.filter((p) => p.id !== id)
  if (state.products.length === before) {
    throw new Error('Produto não encontrado.')
  }
  saveStore(state)
}

export async function checkProductLocal(id: string): Promise<Product> {
  const state = loadStore()
  const p = state.products.find((x) => x.id === id)
  if (!p) {
    throw new Error('Produto não encontrado.')
  }
  p.lastCheckedAt = new Date().toISOString()
  p.lastError = STATIC_CHECK_NOTE
  saveStore(state)
  return clone(p)
}

export async function checkAllLocal(
  limit = 50,
  fresh = false
): Promise<{ checked: number; remaining: number; total: number }> {
  const state = loadStore()
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50))
  if (fresh || state.checkRoundStart === null) {
    state.checkRoundStart = new Date().toISOString()
  }
  const roundStart = state.checkRoundStart
  const pending = state.products
    .filter((p) => p.lastCheckedAt === null || p.lastCheckedAt < roundStart)
    .sort((a, b) => (a.lastCheckedAt ?? '').localeCompare(b.lastCheckedAt ?? ''))
  const batch = pending.slice(0, safeLimit)
  const now = new Date().toISOString()
  for (const p of batch) {
    p.lastCheckedAt = now
    p.lastError = STATIC_CHECK_NOTE
  }
  const remaining = state.products.filter(
    (p) => p.lastCheckedAt === null || p.lastCheckedAt < roundStart
  ).length
  if (remaining === 0) state.checkRoundStart = null
  saveStore(state)
  return { checked: batch.length, remaining, total: state.products.length }
}

export async function addManualPriceLocal(id: string, price: number): Promise<Product> {
  const state = loadStore()
  const p = state.products.find((x) => x.id === id)
  if (!p) {
    throw new Error('Produto não encontrado.')
  }
  const numeric = Number(price)
  if (!Number.isFinite(numeric) || numeric <= 0) {
    throw new Error('Informe um preço válido maior que zero.')
  }
  const now = new Date().toISOString()
  p.history.push({ price: numeric, checkedAt: now, source: 'manual' })
  p.lastCheckedAt = now
  p.lastError = null
  saveStore(state)
  return clone(p)
}
