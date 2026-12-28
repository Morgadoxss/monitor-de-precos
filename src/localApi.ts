import {
  CATEGORY_IDS,
  CategoryId,
  PricePoint,
  Product,
  SearchResponse,
  SearchStoreStatus,
  StoreId,
  STORE_IDS
} from '../shared/types'
import { searchCatalog } from '../shared/search'
import { SEED_SUBSET } from './seedSubset'

const LEGACY_STORAGE_KEY = 'monitor_precos_pages_v1'
const STORAGE_KEY = 'monitor_precos_pages_v2'
const STATIC_CHECK_NOTE =
  'Modo demonstração (GitHub Pages): a leitura automática da loja requer o servidor local Node.js (CORS do navegador). Use "Registrar preço" para atualizar o histórico.'

interface SeedEntry {
  name: string
  store: StoreId
  url: string
  targetPrice: number
  category: CategoryId
  price?: number
  imageUrl?: string | null
  checkedAt?: string
}

interface LocalDeltas {
  added: Product[]
  deletedIds: string[]
  manualHistory: Record<string, PricePoint[]>
  checkRoundStart: string | null
}

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function buildSeedProducts(entries: SeedEntry[]): Product[] {
  const now = new Date().toISOString()
  return entries.map((d, i) => ({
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

let baseCatalogPromise: Promise<Product[]> | null = null

async function loadBaseCatalog(): Promise<Product[]> {
  if (!baseCatalogPromise) {
    baseCatalogPromise = (async () => {
      try {
        const res = await fetch('./catalog.json', { cache: 'no-cache' })
        if (res.ok) {
          const data = (await res.json()) as unknown
          if (Array.isArray(data) && data.length > 0) {
            return buildSeedProducts(data as SeedEntry[])
          }
        }
      } catch {
        // Sem rede ou arquivo ausente: cai no subconjunto embutido
      }
      return buildSeedProducts(SEED_SUBSET as SeedEntry[])
    })()
  }
  return baseCatalogPromise
}

function migrateLegacyStore(): LocalDeltas {
  const empty: LocalDeltas = {
    added: [],
    deletedIds: [],
    manualHistory: {},
    checkRoundStart: null
  }
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as { products?: Product[]; checkRoundStart?: string | null }
    if (!parsed || !Array.isArray(parsed.products)) return empty
    const added: Product[] = []
    const manualHistory: Record<string, PricePoint[]> = {}
    for (const p of parsed.products) {
      if (!p || typeof p !== 'object') continue
      if (p.example !== true) {
        added.push(p)
        continue
      }
      const manual = Array.isArray(p.history)
        ? p.history.filter((h) => h && h.source === 'manual')
        : []
      if (manual.length > 0 && p.url) {
        manualHistory[p.url] = manual
      }
    }
    return {
      added,
      deletedIds: [],
      manualHistory,
      checkRoundStart: typeof parsed.checkRoundStart === 'string' ? parsed.checkRoundStart : null
    }
  } catch {
    return empty
  }
}

function loadDeltas(): LocalDeltas {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalDeltas>
      if (parsed && typeof parsed === 'object') {
        return {
          added: Array.isArray(parsed.added) ? parsed.added : [],
          deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
          manualHistory:
            parsed.manualHistory && typeof parsed.manualHistory === 'object'
              ? parsed.manualHistory
              : {},
          checkRoundStart:
            typeof parsed.checkRoundStart === 'string' ? parsed.checkRoundStart : null
        }
      }
    }
  } catch {
    // storage indisponível ou corrompido
  }
  const migrated = migrateLegacyStore()
  saveDeltas(migrated)
  return migrated
}

function saveDeltas(deltas: LocalDeltas): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deltas))
  } catch {
    // ignora erro de quota
  }
}

async function getProducts(): Promise<Product[]> {
  const [base, deltas] = await Promise.all([loadBaseCatalog(), Promise.resolve(loadDeltas())])
  const deletedSet = new Set(deltas.deletedIds)
  const composedBase = base
    .filter((p) => !deletedSet.has(p.id) && !deletedSet.has(p.url))
    .map((p) => {
      const extras = deltas.manualHistory[p.url] || deltas.manualHistory[p.id]
      if (!extras || extras.length === 0) return p
      const merged = [...p.history, ...extras].sort((a, b) =>
        a.checkedAt.localeCompare(b.checkedAt)
      )
      return {
        ...p,
        history: merged,
        lastCheckedAt: merged[merged.length - 1]?.checkedAt ?? p.lastCheckedAt,
        lastError: null
      }
    })
  return [...deltas.added, ...composedBase]
}

export async function listProductsLocal(): Promise<Product[]> {
  return clone(await getProducts())
}

export async function searchProductsLocal(q: string): Promise<SearchResponse> {
  const query = q.trim()
  if (query.length < 2) {
    throw new Error('Digite ao menos 2 letras para buscar.')
  }
  const products = await getProducts()
  const { results, matchMode } = searchCatalog(products, query)

  const countStore = (storeId: StoreId) => results.filter((r) => r.store === storeId).length
  const stores: SearchStoreStatus[] = [
    { store: 'amazon', ok: true, count: countStore('amazon'), error: null },
    { store: 'americanas', ok: true, count: countStore('americanas'), error: null },
    { store: 'carrefour', ok: true, count: countStore('carrefour'), error: null }
  ]
  return {
    query,
    results,
    stores,
    matchMode,
    isLocalCatalog: true,
    catalogTotal: products.length
  }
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
  const deltas = loadDeltas()
  deltas.added.unshift(product)
  saveDeltas(deltas)
  return clone(product)
}

export async function deleteProductLocal(id: string): Promise<void> {
  const deltas = loadDeltas()
  const addedIdx = deltas.added.findIndex((p) => p.id === id)
  if (addedIdx !== -1) {
    deltas.added.splice(addedIdx, 1)
    saveDeltas(deltas)
    return
  }
  const base = await loadBaseCatalog()
  const match = base.find((p) => p.id === id)
  if (!match) {
    throw new Error('Produto não encontrado.')
  }
  if (!deltas.deletedIds.includes(id)) {
    deltas.deletedIds.push(id)
  }
  saveDeltas(deltas)
}

export async function checkProductLocal(id: string): Promise<Product> {
  const products = await getProducts()
  const p = products.find((x) => x.id === id)
  if (!p) {
    throw new Error('Produto não encontrado.')
  }
  const now = new Date().toISOString()
  const updated: Product = {
    ...clone(p),
    lastCheckedAt: now,
    lastError: STATIC_CHECK_NOTE
  }
  const deltas = loadDeltas()
  const addedIdx = deltas.added.findIndex((x) => x.id === id)
  if (addedIdx !== -1) {
    deltas.added[addedIdx] = updated
    saveDeltas(deltas)
  }
  return updated
}

export async function checkAllLocal(
  limit = 50,
  fresh = false
): Promise<{ checked: number; remaining: number; total: number }> {
  const products = await getProducts()
  const deltas = loadDeltas()
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50))
  if (fresh || deltas.checkRoundStart === null) {
    deltas.checkRoundStart = new Date().toISOString()
  }
  saveDeltas(deltas)
  const batchCount = Math.min(safeLimit, products.length)
  return { checked: batchCount, remaining: 0, total: products.length }
}

export async function addManualPriceLocal(id: string, price: number): Promise<Product> {
  const numeric = Number(price)
  if (!Number.isFinite(numeric) || numeric <= 0) {
    throw new Error('Informe um preço válido maior que zero.')
  }
  const now = new Date().toISOString()
  const point: PricePoint = { price: numeric, checkedAt: now, source: 'manual' }
  const deltas = loadDeltas()
  const addedIdx = deltas.added.findIndex((x) => x.id === id)
  if (addedIdx !== -1) {
    deltas.added[addedIdx].history.push(point)
    deltas.added[addedIdx].lastCheckedAt = now
    deltas.added[addedIdx].lastError = null
    saveDeltas(deltas)
    return clone(deltas.added[addedIdx])
  }
  const base = await loadBaseCatalog()
  const target = base.find((p) => p.id === id)
  if (!target) {
    throw new Error('Produto não encontrado.')
  }
  const key = target.url || target.id
  if (!deltas.manualHistory[key]) {
    deltas.manualHistory[key] = []
  }
  deltas.manualHistory[key].push(point)
  saveDeltas(deltas)
  const refreshed = await getProducts()
  const updated = refreshed.find((p) => p.id === id)!
  return clone(updated)
}
