// Lojas que de fato leem preço e foto no ar (testado no Render em 11/12/2026).
// As demais foram removidas porque bloqueiam a leitura automática (403 ou
// CAPTCHA) a partir do servidor onde o site roda — ver README.
export type StoreId = 'amazon' | 'americanas' | 'carrefour' | 'outra'

export const STORE_LABELS: Record<StoreId, string> = {
  amazon: 'Amazon',
  americanas: 'Americanas',
  carrefour: 'Carrefour',
  outra: 'Outra loja'
}

export const STORE_IDS: StoreId[] = ['amazon', 'americanas', 'carrefour', 'outra']

// Categorias na linha do projeto: eletrônicos de consumo, peças e periféricos
// de PC, consoles e jogos, casa inteligente, eletros de cozinha, áudio e gadgets.
export type CategoryId =
  | 'pc-gamer'
  | 'audio'
  | 'tv-video'
  | 'monitores'
  | 'informatica'
  | 'perifericos'
  | 'celulares'
  | 'console'
  | 'casa-inteligente'
  | 'cozinha'
  | 'casa-ferramentas'
  | 'processadores'
  | 'placas-mae'
  | 'memoria'
  | 'armazenamento'
  | 'fontes'
  | 'software'
  | 'outros'

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  'pc-gamer': 'PC Gamer',
  audio: 'Áudio',
  'tv-video': 'TV e Vídeo',
  monitores: 'Monitores',
  informatica: 'Informática',
  perifericos: 'Periféricos',
  celulares: 'Celulares',
  console: 'Console',
  'casa-inteligente': 'Casa Inteligente',
  cozinha: 'Cozinha',
  'casa-ferramentas': 'Casa e Ferramentas',
  processadores: 'Processadores',
  'placas-mae': 'Placas-mãe',
  memoria: 'Memória RAM',
  armazenamento: 'Armazenamento',
  fontes: 'Fontes',
  software: 'Software e Jogos',
  outros: 'Outros'
}

export const CATEGORY_IDS: CategoryId[] = [
  'pc-gamer',
  'audio',
  'tv-video',
  'monitores',
  'informatica',
  'perifericos',
  'celulares',
  'console',
  'casa-inteligente',
  'cozinha',
  'casa-ferramentas',
  'processadores',
  'placas-mae',
  'memoria',
  'armazenamento',
  'fontes',
  'software',
  'outros'
]

export interface PricePoint {
  price: number
  checkedAt: string
  source: 'auto' | 'manual'
}

// Um resultado da busca de produtos nas lojas (estilo Buscapé): não é um
// produto monitorado, é uma oferta encontrada na hora da busca.
export interface SearchResult {
  name: string
  store: StoreId
  price: number | null
  imageUrl: string | null
  url: string
}

export interface SearchStoreStatus {
  store: StoreId
  ok: boolean
  count: number
  error: string | null
}

export interface SearchResponse {
  query: string
  results: SearchResult[]
  stores: SearchStoreStatus[]
  matchMode?: 'exact' | 'similar' | 'empty'
  isLocalCatalog?: boolean
  catalogTotal?: number
}

export interface Product {
  id: string
  name: string
  store: StoreId
  url: string
  targetPrice: number | null
  createdAt: string
  example?: boolean
  category?: CategoryId | null
  imageUrl?: string | null
  history: PricePoint[]
  lastError: string | null
  lastCheckedAt: string | null
}

export interface StoreData {
  products: Product[]
}

export function currentPrice(p: Product): number | null {
  if (p.history.length === 0) return null
  return p.history[p.history.length - 1].price
}

export function lowestPrice(p: Product): number | null {
  if (p.history.length === 0) return null
  return Math.min(...p.history.map((h) => h.price))
}

export function highestPrice(p: Product): number | null {
  if (p.history.length === 0) return null
  return Math.max(...p.history.map((h) => h.price))
}

export function isDeal(p: Product): boolean {
  const cur = currentPrice(p)
  return cur !== null && p.targetPrice !== null && cur <= p.targetPrice
}

export function discountFromHighest(p: Product): number | null {
  const cur = currentPrice(p)
  const high = highestPrice(p)
  if (cur === null || high === null || high <= 0 || cur >= high) return null
  return Math.round(((high - cur) / high) * 100)
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
