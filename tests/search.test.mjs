import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  buildLiveStoreLinks,
  getAutocompleteSuggestions,
  searchCatalog
} from '../dist-server/shared/search.js'

const rawSeed = JSON.parse(fs.readFileSync(new URL('../server/seedData.json', import.meta.url), 'utf8'))
const products = rawSeed.map((d, i) => ({
  id: `ex-${i + 1}`,
  name: d.name,
  store: d.store,
  url: d.url,
  targetPrice: d.targetPrice,
  category: d.category,
  imageUrl: d.imageUrl ?? null,
  createdAt: d.checkedAt ?? '2026-12-20T00:00:00.000Z',
  example: true,
  history: typeof d.price === 'number' ? [{ price: d.price, checkedAt: d.checkedAt ?? '2026-12-20T00:00:00.000Z', source: 'auto' }] : [],
  lastError: null,
  lastCheckedAt: d.checkedAt ?? null
}))

test('busca por "C6k" retorna match exato com todas as 5 TVs TCL C6K', () => {
  const { results, matchMode } = searchCatalog(products, 'C6k')
  assert.equal(matchMode, 'exact')
  assert.equal(results.length, 5)
  assert.ok(results.every((r) => /c6k/i.test(r.name)))
})

test('busca compacta/junta encontra "55 c6k" e "airfryer"', () => {
  const tv = searchCatalog(products, '55 c6k')
  assert.equal(tv.matchMode, 'exact')
  assert.ok(tv.results.some((r) => /55c6k/i.test(r.name)))

  const af = searchCatalog(products, 'airfryer')
  assert.equal(af.matchMode, 'exact')
  assert.ok(af.results.length >= 1)
  assert.ok(af.results.some((r) => /air\s*fryer|fritadeira/i.test(r.name)))
})

test('busca por sinônimos encontra "celular" e "placa de video"', () => {
  const cel = searchCatalog(products, 'celular')
  assert.equal(cel.matchMode, 'exact')
  assert.ok(cel.results.length > 0)

  const gpu = searchCatalog(products, 'placa de video')
  assert.equal(gpu.matchMode, 'exact')
  assert.ok(gpu.results.length > 0)
})

test('busca com erros de digitação cai em similares relevantes', () => {
  for (const typo of ['samsug', 'playstaton', 'notebok']) {
    const res = searchCatalog(products, typo)
    assert.ok(res.results.length > 0, `Esperava resultados para erro de digitação "${typo}"`)
    assert.equal(res.matchMode, 'similar')
  }
})

test('busca inexistente retorna empty e buildLiveStoreLinks gera 5 lojas válidas', () => {
  const res = searchCatalog(products, 'ProdutoInexistenteXYZ 99999')
  assert.equal(res.matchMode, 'empty')
  assert.equal(res.results.length, 0)

  const links = buildLiveStoreLinks('TCL C6K')
  assert.equal(links.length, 5)
  assert.deepEqual(
    links.map((l) => l.id),
    ['amazon', 'americanas', 'carrefour', 'mercadolivre', 'kabum']
  )
  assert.ok(links.every((l) => /^https:\/\//.test(l.url) && /tcl/i.test(l.url)))
})

test('getAutocompleteSuggestions limita sugestões a 6 itens', () => {
  const suggestions = getAutocompleteSuggestions(products, 'tcl', 6)
  assert.ok(suggestions.length > 0 && suggestions.length <= 6)
})
