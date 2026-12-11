import { useEffect, useMemo, useRef, useState } from 'react'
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

function Sparkline({ points }: { points: { price: number; checkedAt: string }[] }) {
  if (points.length < 2) {
    return <p className="text-xs text-slate-400">Sem histórico suficiente para o gráfico ainda.</p>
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
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full">
      <polyline
        points={coords.join(' ')}
        fill="none"
        stroke="#ea580c"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {coords.map((c, i) => {
        const [x, y] = c.split(',')
        return <circle key={i} cx={x} cy={y} r="2.5" fill="#ea580c" />
      })}
    </svg>
  )
}

function ProductImage({ src, name }: { src?: string | null; name: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div className="flex h-44 w-full items-center justify-center rounded-xl bg-slate-100 text-xs font-medium text-slate-400">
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
      className="h-44 w-full rounded-xl bg-white object-contain p-2"
    />
  )
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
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

  const [name, setName] = useState('')
  const [store, setStore] = useState<StoreId>('amazon')
  const [url, setUrl] = useState('')
  const [target, setTarget] = useState('')
  const [category, setCategory] = useState<CategoryId>('outros')
  const [imageUrl, setImageUrl] = useState('')
  const [adding, setAdding] = useState(false)

  const [storeFilter, setStoreFilter] = useState<'todas' | StoreId>('todas')
  const [categoryFilter, setCategoryFilter] = useState<'todas' | CategoryId>('todas')
  const [sortBy, setSortBy] = useState<'desconto' | 'menor-preco' | 'recentes'>('desconto')

  const [manualPrice, setManualPrice] = useState<Record<string, string>>({})

  // Busca estilo Buscapé
  const [searchQuery, setSearchQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [searchStores, setSearchStores] = useState<SearchStoreStatus[]>([])
  const [searchedQuery, setSearchedQuery] = useState<string | null>(null)
  const [compareFor, setCompareFor] = useState<string | null>(null)
  const [monitoringUrl, setMonitoringUrl] = useState<string | null>(null)
  const searchRef = useRef<HTMLDivElement>(null)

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

  const deals = useMemo(() => products.filter(isDeal), [products])

  const trackedUrls = useMemo(
    () => new Set(products.map((p) => normalizeUrl(p.url))),
    [products]
  )

  const categoriesInUse = useMemo(() => {
    const seen = new Set<CategoryId>()
    for (const p of products) seen.add(p.category || 'outros')
    return CATEGORY_IDS.filter((c) => seen.has(c))
  }, [products])

  const visible = useMemo(() => {
    let list = [...products]
    if (storeFilter !== 'todas') list = list.filter((p) => p.store === storeFilter)
    if (categoryFilter !== 'todas') list = list.filter((p) => (p.category || 'outros') === categoryFilter)
    if (sortBy === 'desconto') {
      list.sort((a, b) => (discountFromHighest(b) ?? -1) - (discountFromHighest(a) ?? -1))
    } else if (sortBy === 'menor-preco') {
      list.sort((a, b) => (currentPrice(a) ?? Infinity) - (currentPrice(b) ?? Infinity))
    } else {
      list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    }
    return list
  }, [products, storeFilter, categoryFilter, sortBy])

  async function runSearch(query: string, compareName?: string | null) {
    const q = query.trim()
    if (q.length < 2) {
      setError('Digite ao menos 2 letras para buscar.')
      return
    }
    setError(null)
    setNotice(null)
    setSearching(true)
    setCompareFor(compareName ?? null)
    try {
      const r = await searchProducts(q)
      setSearchResults(r.results)
      setSearchStores(r.stores)
      setSearchedQuery(r.query)
      searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui buscar agora. Tente de novo.')
    } finally {
      setSearching(false)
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

  function handleCompare(p: Product) {
    const q = cleanSearchName(p.name)
    setSearchQuery(q)
    runSearch(q, p.name)
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setNotice(null)
    const targetPrice = target.trim() === '' ? null : Number(target.replace(',', '.'))
    if (targetPrice !== null && (!Number.isFinite(targetPrice) || targetPrice <= 0)) {
      setError('O preço-alvo deve ser um número maior que zero.')
      return
    }
    setAdding(true)
    try {
      const p = await addProduct({
        name: name.trim(),
        store,
        url: url.trim(),
        targetPrice,
        category,
        imageUrl: imageUrl.trim() === '' ? null : imageUrl.trim()
      })
      setProducts((prev) => [p, ...prev])
      setName('')
      setUrl('')
      setTarget('')
      setCategory('outros')
      setImageUrl('')
      setNotice('Produto adicionado! O preço e a foto estão sendo buscados agora — atualize a página em alguns segundos.')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não consegui adicionar o produto.')
    } finally {
      setAdding(false)
    }
  }

  // Zera a paginação quando muda o filtro/ordenação.
  useEffect(() => {
    setVisibleLimit(PAGE_SIZE)
  }, [storeFilter, categoryFilter, sortBy])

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

  const cheapestPrice =
    searchResults.length > 0 && searchResults[0].price !== null ? searchResults[0].price : null

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 pb-3 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-lg font-extrabold text-white">
                R$
              </span>
              <div>
                <h1 className="text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl">
                  Monitor de Preços
                </h1>
                <p className="text-xs text-slate-500">Compare preços antes de comprar</p>
              </div>
            </div>
            <button
              onClick={handleCheckAll}
              disabled={checking || products.length === 0}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {checking ? (checkProgress ?? 'Verificando...') : 'Verificar preços agora'}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              runSearch(searchQuery)
            }}
            className="mt-3 flex gap-2"
          >
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar qualquer produto... ex.: RTX 4060, TV 55 polegadas, air fryer"
              className="h-12 w-full rounded-xl border-2 border-slate-200 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={searching}
              className="h-12 shrink-0 rounded-xl bg-orange-600 px-5 text-base font-bold text-white shadow hover:bg-orange-700 disabled:bg-slate-300"
            >
              {searching ? 'Buscando...' : 'Buscar'}
            </button>
          </form>
          <p className="mt-2 text-center text-xs text-slate-500">
            Busca ao mesmo tempo na <strong>Amazon</strong>, <strong>Americanas</strong> e{' '}
            <strong>Carrefour</strong> — e mostra o menor preço primeiro.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}
        {notice && (
          <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
            {notice}
          </div>
        )}

        {deals.length > 0 && (
          <section className="mb-6 rounded-2xl border border-green-300 bg-green-50 p-4">
            <h2 className="text-lg font-extrabold text-green-900">Ofertas agora ({deals.length})</h2>
            <p className="text-sm text-green-800">
              Estes produtos estão no preço-alvo ou abaixo dele:
            </p>
            <ul className="mt-2 space-y-1">
              {deals.map((p) => (
                <li key={p.id} className="text-sm text-green-900">
                  <strong>{p.name}</strong> — {formatBRL(currentPrice(p)!)} em{' '}
                  {STORE_LABELS[p.store] ?? p.store} (meta: {formatBRL(p.targetPrice!)}){' '}
                  <a href={p.url} target="_blank" rel="noreferrer" className="font-semibold underline">
                    ver na loja
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {searchedQuery !== null && (
          <section ref={searchRef} className="mb-8 scroll-mt-40">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">
                {compareFor ? `Comparando preços de: ${compareFor}` : `Resultados para "${searchedQuery}"`}
              </h2>
              <button
                onClick={() => {
                  setSearchedQuery(null)
                  setSearchResults([])
                  setSearchStores([])
                  setCompareFor(null)
                }}
                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100"
              >
                Limpar busca
              </button>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {searchStores.map((s) => (
                <span
                  key={s.store}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    s.ok
                      ? 'bg-green-100 text-green-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {STORE_LABELS[s.store]}: {s.ok ? `${s.count} resultado(s)` : s.error || 'não foi possível ler'}
                </span>
              ))}
            </div>

            {searching ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                Buscando nas lojas...
              </p>
            ) : searchResults.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                Nenhum resultado com preço encontrado para essa busca. Tente outro termo.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((r) => {
                  const already = trackedUrls.has(normalizeUrl(r.url))
                  const isCheapest = cheapestPrice !== null && r.price === cheapestPrice
                  return (
                    <article
                      key={`${r.store}-${r.url}`}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                    >
                      <ProductImage src={r.imageUrl} name={r.name} />
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 min-h-[2.5rem] font-bold leading-snug text-slate-900">
                          {r.name}
                        </h3>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                          {STORE_LABELS[r.store] ?? r.store}
                        </span>
                        {isCheapest && (
                          <span className="rounded-full bg-green-600 px-2 py-0.5 text-xs font-bold text-white">
                            Menor preço
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-3xl font-extrabold text-orange-700">
                        {r.price !== null ? formatBRL(r.price) : 'Preço não informado'}
                      </p>
                      <div className="mt-3 flex gap-2">
                        {already ? (
                          <span className="flex-1 rounded-xl border border-green-600 px-3 py-2 text-center text-sm font-bold text-green-700">
                            Já monitorando ✓
                          </span>
                        ) : (
                          <button
                            onClick={() => handleMonitor(r)}
                            disabled={monitoringUrl === r.url}
                            className="flex-1 rounded-xl bg-orange-600 px-3 py-2 text-sm font-bold text-white shadow hover:bg-orange-700 disabled:bg-slate-300"
                          >
                            {monitoringUrl === r.url ? 'Adicionando...' : 'Monitorar'}
                          </button>
                        )}
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl border border-orange-600 px-3 py-2 text-sm font-bold text-orange-700 hover:bg-orange-50"
                        >
                          Ver na loja
                        </a>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        )}

        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="mb-1 text-lg font-extrabold text-slate-900">Adicionar produto por link</h2>
          <p className="mb-3 text-sm text-slate-500">
            Achou um produto fora da busca? Cole o link dele aqui para monitorar.
          </p>
          <form onSubmit={handleAdd} className="grid gap-3 md:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Nome do produto
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Ex.: SSD Kingston A400 480GB"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Loja
              <select
                value={store}
                onChange={(e) => setStore(e.target.value as StoreId)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none"
              >
                {STORE_IDS.map((s) => (
                  <option key={s} value={s}>
                    {STORE_LABELS[s]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">
              Link do produto
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                type="url"
                placeholder="Cole aqui o link do produto na loja"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Preço-alvo (opcional)
              <input
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                inputMode="decimal"
                placeholder="Ex.: 250 — avise quando chegar a esse valor"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Categoria
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none"
              >
                {CATEGORY_IDS.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700 md:col-span-2">
              Link da foto (opcional)
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                type="url"
                placeholder="Cole o link de uma imagem do produto — se vazio, o site tenta buscar a foto na loja"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none"
              />
            </label>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={adding}
                className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-bold text-white shadow hover:bg-orange-700 disabled:bg-slate-300"
              >
                {adding ? 'Adicionando...' : 'Adicionar e monitorar'}
              </button>
            </div>
          </form>
          <p className="mt-3 text-xs text-slate-500">
            Dica: use o link da página do produto, não da busca. Só entram no site lojas que
            permitem a leitura automática de preço e foto. Se a leitura falhar, o site mostra o
            aviso e você pode registrar o preço manualmente.
          </p>
        </section>

        <section>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-extrabold text-slate-900">
              Produtos monitorados ({products.length})
            </h2>
            <div className="ml-auto flex flex-wrap gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'desconto' | 'menor-preco' | 'recentes')}
                className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium"
              >
                <option value="desconto">Maior desconto</option>
                <option value="menor-preco">Menor preço</option>
                <option value="recentes">Mais recentes</option>
              </select>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <button
              onClick={() => setStoreFilter('todas')}
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                storeFilter === 'todas'
                  ? 'bg-orange-600 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100'
              }`}
            >
              Todas as lojas
            </button>
            {STORE_IDS.map((s) => (
              <button
                key={s}
                onClick={() => setStoreFilter(s)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                  storeFilter === s
                    ? 'bg-orange-600 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100'
                }`}
              >
                {STORE_LABELS[s]}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="text-sm text-slate-500">Carregando produtos...</p>
          ) : visible.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
              Nenhum produto por aqui ainda. Busque um produto acima ou adicione por link.
            </p>
          ) : (
            <>
              <div className="mb-4 flex flex-wrap gap-2">
                <button
                  onClick={() => setCategoryFilter('todas')}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                    categoryFilter === 'todas'
                      ? 'bg-orange-600 text-white'
                      : 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100'
                  }`}
                >
                  Todas as categorias
                </button>
                {categoriesInUse.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategoryFilter(c)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      categoryFilter === c
                        ? 'bg-orange-600 text-white'
                        : 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {CATEGORY_LABELS[c]}
                  </button>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visible.slice(0, visibleLimit).map((p) => {
                  const cur = currentPrice(p)
                  const low = lowestPrice(p)
                  const high = highestPrice(p)
                  const deal = isDeal(p)
                  const disc = discountFromHighest(p)
                  return (
                    <article
                      key={p.id}
                      className={`rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md ${
                        deal ? 'border-green-400 ring-1 ring-green-300' : 'border-slate-200'
                      }`}
                    >
                      <ProductImage src={p.imageUrl} name={p.name} />
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 min-h-[2.5rem] font-bold leading-snug text-slate-900">
                          {p.name}
                        </h3>
                        {deal && (
                          <span className="shrink-0 rounded-full bg-green-600 px-2 py-1 text-xs font-extrabold text-white">
                            OFERTA!
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                          {STORE_LABELS[p.store] ?? p.store}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                          {CATEGORY_LABELS[p.category || 'outros']}
                        </span>
                        {p.example && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                            Exemplo
                          </span>
                        )}
                        {p.targetPrice !== null && !deal && (
                          <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-800">
                            Meta: {formatBRL(p.targetPrice)}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-end gap-2">
                        <span className="text-3xl font-extrabold text-orange-700">
                          {cur !== null
                            ? formatBRL(cur)
                            : p.lastError
                              ? 'Preço não lido ainda'
                              : 'Buscando preço e foto…'}
                        </span>
                        {disc !== null && (
                          <span className="mb-1 rounded bg-green-100 px-1.5 py-0.5 text-xs font-bold text-green-700">
                            -{disc}% da máxima
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        Menor preço já visto: {low !== null ? formatBRL(low) : '—'}
                        {high !== null && high !== low ? ` · Maior: ${formatBRL(high)}` : ''}
                        <br />
                        Última verificação: {timeAgo(p.lastCheckedAt)}
                      </p>

                      {p.lastError && (
                        <p className="mt-2 rounded-lg bg-amber-50 px-2 py-1 text-xs text-amber-800">
                          {p.lastError}
                        </p>
                      )}

                      <div className="mt-3">
                        <Sparkline points={p.history} />
                        {p.history.length > 0 && (
                          <p className="text-xs text-slate-400">
                            {p.history.length} registro(s) de preço
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl border border-orange-600 px-3 py-1.5 text-xs font-bold text-orange-700 hover:bg-orange-50"
                        >
                          Ver na loja
                        </a>
                        <button
                          onClick={() => handleCompare(p)}
                          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                        >
                          Ver em outras lojas
                        </button>
                        <button
                          onClick={() => handleCheckOne(p.id)}
                          disabled={checkingId === p.id}
                          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:bg-slate-100"
                        >
                          {checkingId === p.id ? 'Verificando...' : 'Verificar este'}
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="rounded-xl border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                        >
                          Remover
                        </button>
                      </div>

                      <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
                        <input
                          value={manualPrice[p.id] || ''}
                          onChange={(e) =>
                            setManualPrice((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          inputMode="decimal"
                          placeholder="Registrar preço manualmente (R$)"
                          className="w-full rounded-xl border border-slate-300 px-2 py-1.5 text-xs focus:border-orange-500 focus:outline-none"
                        />
                        <button
                          onClick={() => handleManualPrice(p.id)}
                          className="shrink-0 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                        >
                          Registrar
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
              <div className="mt-6 text-center">
                <p className="mb-2 text-sm text-slate-500">
                  Mostrando {Math.min(visibleLimit, visible.length)} de {visible.length} produto(s)
                </p>
                {visible.length > visibleLimit && (
                  <button
                    onClick={() => setVisibleLimit((l) => l + PAGE_SIZE)}
                    className="rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow hover:bg-orange-700"
                  >
                    Carregar mais ({visible.length - visibleLimit} restantes)
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        <footer className="mt-10 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
          O Monitor de Preços busca os preços nas lojas e mostra os alertas aqui no site. Se a
          leitura automática falhar, o site avisa e você pode registrar o preço manualmente.
          Preços exibidos são os informados pelas lojas no momento da verificação.
        </footer>
      </main>
    </div>
  )
}
