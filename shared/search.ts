import { CATEGORY_LABELS, Product, SearchResult } from './types'

export const ACCESSORY_WORDS = [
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

const STOP_WORDS = new Set([
  'de',
  'do',
  'da',
  'dos',
  'das',
  'para',
  'por',
  'com',
  'sem',
  'em',
  'no',
  'na',
  'um',
  'uma',
  'e',
  'ou'
])

const SYNONYM_GROUPS: string[][] = [
  ['tv', 'smart tv', 'televisao', 'televisor'],
  ['celular', 'smartphone', 'telefone'],
  ['notebook', 'laptop'],
  ['fone', 'headset', 'headphone', 'earbuds', 'auricular'],
  ['airfryer', 'air fryer', 'fritadeira'],
  ['geladeira', 'refrigerador'],
  ['microondas', 'micro ondas'],
  ['placa de video', 'gpu', 'rtx', 'rx', 'geforce', 'radeon'],
  ['videogame', 'video game', 'console', 'ps5', 'playstation', 'xbox', 'nintendo', 'switch'],
  ['ssd', 'nvme'],
  ['memoria', 'ram', 'ddr4', 'ddr5'],
  ['lavadora', 'maquina de lavar'],
  ['ar condicionado', 'split', 'inverter'],
  ['cafeteira', 'nespresso', 'expresso', 'dolce gusto']
]

export function normalizeSearchText(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[""]/g, '"')
}

export function queryTokens(q: string): string[] {
  return normalizeSearchText(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0)
}

export function normalizeUrlKey(url: string): string {
  return url.split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase()
}

export function levenshtein1(a: string, b: string): boolean {
  if (a === b) return true
  const la = a.length
  const lb = b.length
  if (Math.abs(la - lb) > 1) return false
  let i = 0
  let j = 0
  let edits = 0
  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i += 1
      j += 1
      continue
    }
    edits += 1
    if (edits > 1) return false
    if (la > lb) {
      i += 1
    } else if (lb > la) {
      j += 1
    } else {
      i += 1
      j += 1
    }
  }
  if (i < la || j < lb) edits += 1
  return edits <= 1
}

function getSynonymsForQuery(normQuery: string, tokens: string[]): string[][] {
  const matchedGroups: string[][] = []
  const used = new Set<number>()
  SYNONYM_GROUPS.forEach((group, idx) => {
    const hit = group.some((phrase) => {
      const normPhrase = normalizeSearchText(phrase)
      if (normPhrase.includes(' ')) {
        return normQuery.includes(normPhrase)
      }
      return tokens.includes(normPhrase)
    })
    if (hit && !used.has(idx)) {
      used.add(idx)
      matchedGroups.push(group.map(normalizeSearchText))
    }
  })
  return matchedGroups
}

function productSearchText(p: Product): {
  normName: string
  normCat: string
  combined: string
  compact: string
  words: string[]
} {
  const normName = normalizeSearchText(p.name)
  const catLabel = p.category ? CATEGORY_LABELS[p.category] || '' : ''
  const normCat = normalizeSearchText(catLabel)
  const combined = normCat ? `${normName} ${normCat}` : normName
  const compact = combined.replace(/[^a-z0-9]/g, '')
  const words = combined.split(/[^a-z0-9]+/).filter((t) => t.length > 0)
  return { normName, normCat, combined, compact, words }
}

function getLatestPrice(p: Product): number | null {
  return p.history.length > 0 ? p.history[p.history.length - 1].price : null
}

function toSearchResult(p: Product): SearchResult {
  return {
    name: p.name,
    store: p.store,
    price: getLatestPrice(p),
    imageUrl: p.imageUrl ?? null,
    url: p.url
  }
}

export function modelTier(name: string, tokens: string[]): number {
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

export function relevanceScore(name: string, tokens: string[]): number {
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

export function sortSearchResults(results: SearchResult[], tokens: string[]): SearchResult[] {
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

export function dedupeSearchResults(results: SearchResult[]): SearchResult[] {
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

function phraseMatchesText(
  phrase: string,
  text: { combined: string; compact: string; words: string[] }
): boolean {
  if (phrase.includes(' ')) {
    return (
      text.combined.includes(phrase) ||
      text.compact.includes(phrase.replace(/\s+/g, ''))
    )
  }
  if (phrase.length <= 4) {
    return text.words.some((w) => w === phrase)
  }
  return text.combined.includes(phrase) || text.compact.includes(phrase)
}

function tokenMatches(
  token: string,
  text: { combined: string; compact: string; words: string[] },
  synonymGroups: string[][]
): boolean {
  const isModelToken = token.length >= 2 && /\d/.test(token)
  if (isModelToken) {
    if (text.combined.includes(token) || text.compact.includes(token)) return true
  } else if (token.length <= 3) {
    if (text.words.includes(token)) return true
  } else {
    if (text.combined.includes(token) || text.compact.includes(token)) return true
  }
  for (const group of synonymGroups) {
    if (!group.some((p) => p === token || p.split(/\s+/).includes(token))) continue
    if (group.some((syn) => phraseMatchesText(syn, text))) {
      return true
    }
  }
  return false
}

export function searchCatalog(
  products: Product[],
  rawQuery: string
): { results: SearchResult[]; matchMode: 'exact' | 'similar' | 'empty' } {
  const normQuery = normalizeSearchText(rawQuery).trim()
  const tokens = queryTokens(normQuery)
  if (tokens.length === 0) {
    return { results: [], matchMode: 'empty' }
  }
  const queryCompact = normQuery.replace(/[^a-z0-9]/g, '')
  const activeTokens = tokens.filter((t) => !STOP_WORDS.has(t))
  const matchTokens = activeTokens.length > 0 ? activeTokens : tokens
  const synonymGroups = getSynonymsForQuery(normQuery, matchTokens)
  const isSynonymPhraseQuery = synonymGroups.some((group) =>
    group.some((p) => p === normQuery || (p.includes(' ') && normQuery.includes(p)))
  )
  const queryWordsNotInMatchedSynonym = matchTokens.filter(
    (t) =>
      !synonymGroups.some((group) =>
        group.some((p) => p === t || (p.includes(' ') && normQuery.includes(p) && p.split(/\s+/).includes(t)))
      )
  )

  const exactMatches: SearchResult[] = []
  for (const p of products) {
    const info = productSearchText(p)
    const compactHit =
      queryCompact.length >= 3 &&
      /\d/.test(queryCompact) &&
      info.compact.includes(queryCompact)
    const multiCompactHit =
      !compactHit &&
      tokens.length > 1 &&
      queryCompact.length >= 5 &&
      info.compact.includes(queryCompact)
    let matched = false
    if (compactHit || multiCompactHit) {
      matched = true
    } else if (isSynonymPhraseQuery) {
      const synHit = synonymGroups.some((group) =>
        group.some((syn) => phraseMatchesText(syn, info))
      )
      const restHit = queryWordsNotInMatchedSynonym.every((t) => tokenMatches(t, info, synonymGroups))
      matched = synHit && restHit
    } else {
      matched = matchTokens.every((t) => tokenMatches(t, info, synonymGroups))
    }
    if (matched) {
      exactMatches.push(toSearchResult(p))
    }
  }

  if (exactMatches.length > 0) {
    return {
      results: sortSearchResults(dedupeSearchResults(exactMatches), tokens),
      matchMode: 'exact'
    }
  }

  // Tier 2: fuzzy (Levenshtein distance <= 1 for tokens >= 4 chars), partial token & synonym matches
  const fuzzyCandidates: { result: SearchResult; score: number }[] = []
  const wantsAccessory = tokens.some((t) => ACCESSORY_WORDS.includes(t))
  for (const p of products) {
    const info = productSearchText(p)
    let score = 0
    for (const t of matchTokens) {
      const isModelToken = t.length >= 2 && /\d/.test(t)
      if (info.words.some((w) => w === t || (/\d/.test(w) && w.includes(t)))) {
        score += isModelToken ? 8 : 5
      } else if (info.combined.includes(t) || (t.length >= 3 && info.compact.includes(t))) {
        score += isModelToken ? 6 : 4
      } else if (
        synonymGroups.some(
          (g) =>
            g.some((phrase) => phrase === t || phrase.split(/\s+/).includes(t)) &&
            g.some((syn) => phraseMatchesText(syn, info))
        )
      ) {
        score += 4
      } else if (t.length >= 4 && !isModelToken && info.words.some((w) => w.length >= 4 && levenshtein1(t, w))) {
        score += 3
      } else if (t.length >= 4 && /\d/.test(t)) {
        // Skip unrelated numeric model mismatches like "99999"
        continue
      }
    }
    if (score > 0) {
      const isAcc = info.words.slice(0, 8).some((w) => ACCESSORY_WORDS.includes(w))
      if (isAcc && !wantsAccessory) {
        score = Math.max(1, score - 2)
      }
      fuzzyCandidates.push({ result: toSearchResult(p), score })
    }
  }

  if (fuzzyCandidates.length > 0) {
    fuzzyCandidates.sort((a, b) => {
      if (a.score !== b.score) return b.score - a.score
      if (a.result.price === null && b.result.price === null) return 0
      if (a.result.price === null) return 1
      if (b.result.price === null) return -1
      return a.result.price - b.result.price
    })
    const deduped = dedupeSearchResults(fuzzyCandidates.map((c) => c.result)).slice(0, 24)
    return {
      results: deduped,
      matchMode: 'similar'
    }
  }

  return { results: [], matchMode: 'empty' }
}

export function getAutocompleteSuggestions(
  products: Product[],
  rawQuery: string,
  limit = 6
): SearchResult[] {
  if (rawQuery.trim().length < 2) return []
  const { results } = searchCatalog(products, rawQuery)
  return results.slice(0, limit)
}

export function buildLiveStoreLinks(query: string): Array<{ id: string; label: string; url: string }> {
  const clean = query.trim()
  const encoded = encodeURIComponent(clean)
  const slug = encodeURIComponent(clean.replace(/\s+/g, '-'))
  return [
    {
      id: 'amazon',
      label: 'Amazon',
      url: `https://www.amazon.com.br/s?k=${encoded}`
    },
    {
      id: 'americanas',
      label: 'Americanas',
      url: `https://www.americanas.com.br/busca/${slug}`
    },
    {
      id: 'carrefour',
      label: 'Carrefour',
      url: `https://www.carrefour.com.br/busca/${encoded}`
    },
    {
      id: 'mercadolivre',
      label: 'Mercado Livre',
      url: `https://lista.mercadolivre.com.br/${slug}`
    },
    {
      id: 'kabum',
      label: 'KaBuM!',
      url: `https://www.kabum.com.br/busca/${slug}`
    }
  ]
}
