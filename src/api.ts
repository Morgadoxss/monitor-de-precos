import { Product, SearchResponse } from '../shared/types'
import {
  addManualPriceLocal,
  addProductLocal,
  checkAllLocal,
  checkProductLocal,
  deleteProductLocal,
  listProductsLocal,
  searchProductsLocal
} from './localApi'

const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
const API_BASE = (viteEnv?.VITE_API_BASE || '').replace(/\/+$/, '')

let forceLocal =
  !API_BASE &&
  typeof window !== 'undefined' &&
  window.location.hostname.endsWith('.github.io')

function resolveUrl(url: string): string {
  return API_BASE ? `${API_BASE}${url}` : url
}

function isApiUnreachable(res: Response): boolean {
  const ct = res.headers.get('content-type') || ''
  if (res.status === 405 || res.status === 501 || res.status === 502 || res.status === 503 || res.status === 504) {
    return true
  }
  if (!ct.toLowerCase().includes('application/json')) {
    return true
  }
  return false
}

async function req<T>(url: string, init?: RequestInit, fallback?: () => Promise<T>): Promise<T> {
  if (forceLocal && fallback) {
    return fallback()
  }
  let res: Response
  try {
    res = await fetch(resolveUrl(url), {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) }
    })
  } catch {
    if (fallback) {
      forceLocal = true
      return fallback()
    }
    throw new Error('Erro ao falar com o servidor.')
  }
  if (isApiUnreachable(res) && fallback) {
    forceLocal = true
    return fallback()
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || 'Erro ao falar com o servidor.')
  }
  return data as T
}

export async function listProducts(): Promise<Product[]> {
  const data = await req<{ products: Product[] }>('/api/products', undefined, async () => ({
    products: await listProductsLocal()
  }))
  return data.products
}

export async function searchProducts(q: string): Promise<SearchResponse> {
  return req<SearchResponse>(
    `/api/search?q=${encodeURIComponent(q)}`,
    undefined,
    () => searchProductsLocal(q)
  )
}

export async function addProduct(input: {
  name: string
  store: string
  url: string
  targetPrice: number | null
  category?: string
  imageUrl?: string | null
}): Promise<Product> {
  const data = await req<{ product: Product }>(
    '/api/products',
    {
      method: 'POST',
      body: JSON.stringify(input)
    },
    async () => ({ product: await addProductLocal(input) })
  )
  return data.product
}

export async function deleteProduct(id: string): Promise<void> {
  await req(`/api/products/${id}`, { method: 'DELETE' }, () => deleteProductLocal(id))
}

export async function checkProduct(id: string): Promise<Product> {
  const data = await req<{ product: Product }>(
    `/api/products/${id}/check`,
    { method: 'POST' },
    async () => ({ product: await checkProductLocal(id) })
  )
  return data.product
}

export async function checkAll(
  limit = 50,
  fresh = false
): Promise<{ checked: number; remaining: number; total: number }> {
  return req<{ checked: number; remaining: number; total: number }>(
    '/api/check',
    {
      method: 'POST',
      body: JSON.stringify({ limit, fresh })
    },
    () => checkAllLocal(limit, fresh)
  )
}

export async function addManualPrice(id: string, price: number): Promise<Product> {
  const data = await req<{ product: Product }>(
    `/api/products/${id}/price`,
    {
      method: 'POST',
      body: JSON.stringify({ price })
    },
    async () => ({ product: await addManualPriceLocal(id, price) })
  )
  return data.product
}
