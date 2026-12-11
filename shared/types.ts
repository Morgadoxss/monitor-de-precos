export type StoreId =
  | 'amazon'
  | 'mercado-livre'
  | 'shopee'
  | 'kabum'
  | 'magazine-luiza'
  | 'aliexpress'
  | 'pichau'
  | 'americanas'
  | 'casas-bahia'
  | 'ponto'
  | 'extra'
  | 'carrefour'
  | 'leroy-merlin'
  | 'outra'

export const STORE_LABELS: Record<StoreId, string> = {
  amazon: 'Amazon',
  'mercado-livre': 'Mercado Livre',
  shopee: 'Shopee',
  kabum: 'KaBuM!',
  'magazine-luiza': 'Magazine Luiza',
  aliexpress: 'AliExpress',
  pichau: 'Pichau',
  americanas: 'Americanas',
  'casas-bahia': 'Casas Bahia',
  ponto: 'Ponto',
  extra: 'Extra',
  carrefour: 'Carrefour',
  'leroy-merlin': 'Leroy Merlin',
  outra: 'Outra loja'
}

export const STORE_IDS: StoreId[] = [
  'amazon',
  'mercado-livre',
  'shopee',
  'kabum',
  'magazine-luiza',
  'aliexpress',
  'pichau',
  'americanas',
  'casas-bahia',
  'ponto',
  'extra',
  'carrefour',
  'leroy-merlin',
  'outra'
]

// Categorias na linha do projeto: eletrônicos de consumo, peças e periféricos
// de PC, consoles e jogos, casa inteligente, eletros de cozinha, áudio e gadgets.
export type CategoryId =
  | 'pc-gamer'
  | 'audio'
  | 'tv-video'
  | 'informatica'
  | 'perifericos'
  | 'celulares'
  | 'console'
  | 'casa-inteligente'
  | 'cozinha'
  | 'casa-ferramentas'
  | 'outros'

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  'pc-gamer': 'PC Gamer',
  audio: 'Áudio',
  'tv-video': 'TV e Vídeo',
  informatica: 'Informática',
  perifericos: 'Periféricos',
  celulares: 'Celulares',
  console: 'Console',
  'casa-inteligente': 'Casa Inteligente',
  cozinha: 'Cozinha',
  'casa-ferramentas': 'Casa e Ferramentas',
  outros: 'Outros'
}

export const CATEGORY_IDS: CategoryId[] = [
  'pc-gamer',
  'audio',
  'tv-video',
  'informatica',
  'perifericos',
  'celulares',
  'console',
  'casa-inteligente',
  'cozinha',
  'casa-ferramentas',
  'outros'
]

export interface PricePoint {
  price: number
  checkedAt: string
  source: 'auto' | 'manual'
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
