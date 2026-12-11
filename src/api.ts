import { Product, SearchResult, SearchStoreStatus } from '../shared/types'

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) }
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || 'Erro ao falar com o servidor.')
  }
  return data as T
}

export async function listProducts(): Promise<Product[]> {
  const data = await req<{ products: Product[] }>('/api/products')
  return data.products
}

export async function searchProducts(q: string): Promise<{
  query: string
  results: SearchResult[]
  stores: SearchStoreStatus[]
}> {
  return req<{ query: string; results: SearchResult[]; stores: SearchStoreStatus[] }>(
    `/api/search?q=${encodeURIComponent(q)}`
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
  const data = await req<{ product: Product }>('/api/products', {
    method: 'POST',
    body: JSON.stringify(input)
  })
  return data.product
}

export async function deleteProduct(id: string): Promise<void> {
  await req(`/api/products/${id}`, { method: 'DELETE' })
}

export async function checkProduct(id: string): Promise<Product> {
  const data = await req<{ product: Product }>(`/api/products/${id}/check`, { method: 'POST' })
  return data.product
}

export async function checkAll(
  limit = 50,
  fresh = false
): Promise<{ checked: number; remaining: number; total: number }> {
  return req<{ checked: number; remaining: number; total: number }>('/api/check', {
    method: 'POST',
    body: JSON.stringify({ limit, fresh })
  })
}

export async function addManualPrice(id: string, price: number): Promise<Product> {
  const data = await req<{ product: Product }>(`/api/products/${id}/price`, {
    method: 'POST',
    body: JSON.stringify({ price })
  })
  return data.product
}
