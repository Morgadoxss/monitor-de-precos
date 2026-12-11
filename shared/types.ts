export type StoreId =
  | 'amazon'
  | 'mercado-livre'
  | 'shopee'
  | 'kabum'
  | 'magazine-luiza'
  | 'aliexpress'
  | 'pichau'
  | 'outra'

export const STORE_LABELS: Record<StoreId, string> = {
  amazon: 'Amazon',
  'mercado-livre': 'Mercado Livre',
  shopee: 'Shopee',
  kabum: 'KaBuM!',
  'magazine-luiza': 'Magazine Luiza',
  aliexpress: 'AliExpress',
  pichau: 'Pichau',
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
  'outra'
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
