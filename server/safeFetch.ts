/**
 * Busca segura de URLs públicas (proteção contra SSRF):
 * - Permite apenas http:// e https://
 * - Bloqueia localhost, .local, .internal, 0.0.0.0 e IPs privados/loopback/link-local
 *   (IPv4, IPv6 e IPv4 mapeado em IPv6 como ::ffff:127.0.0.1 e ::ffff:7f00:1)
 * - Valida todos os registros DNS antes de abrir a conexão
 * - Segue redirecionamentos manualmente (máx. 3), revalidando cada destino
 */
import dns from 'node:dns/promises'
import net from 'node:net'

const MAX_REDIRECTS = 3
const DEFAULT_TIMEOUT_MS = 15000
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

function stripIpv6Brackets(hostname: string): string {
  const trimmed = hostname.trim().toLowerCase()
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function parseMappedIpv4(ip: string): string | null {
  const lower = ip.toLowerCase()
  // Dotted form: ::ffff:127.0.0.1
  const dotted = lower.match(/^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/)
  if (dotted && net.isIPv4(dotted[1])) return dotted[1]
  // Hex form: ::ffff:7f00:1 or 0:0:0:0:0:ffff:7f00:0001
  const hex = lower.match(/^(?:::ffff:|(?:0+:){5}ffff:)([0-9a-f]{1,4}):([0-9a-f]{1,4})$/)
  if (hex) {
    const hi = parseInt(hex[1], 16)
    const lo = parseInt(hex[2], 16)
    return `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`
  }
  return null
}

function isPrivateIpv4(ip: string): boolean {
  const [a, b] = ip.split('.').map(Number)
  if (a === 0 || a === 10 || a === 127) return true
  if (a === 169 && b === 254) return true
  if (a === 172 && b >= 16 && b <= 31) return true
  if (a === 192 && b === 168) return true
  if (a === 100 && b >= 64 && b <= 127) return true
  return false
}

export function isPrivateIp(rawIp: string): boolean {
  const ip = stripIpv6Brackets(rawIp)
  if (net.isIPv4(ip)) {
    return isPrivateIpv4(ip)
  }
  if (net.isIPv6(ip)) {
    const mapped = parseMappedIpv4(ip)
    if (mapped) return isPrivateIpv4(mapped)
    const norm = ip.toLowerCase()
    return (
      norm === '::1' ||
      norm === '::' ||
      norm.startsWith('fe80:') ||
      norm.startsWith('fc') ||
      norm.startsWith('fd')
    )
  }
  return true
}

export async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  const parsed = new URL(rawUrl)
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Use apenas links iniciados por http:// ou https://.')
  }
  const hostname = stripIpv6Brackets(parsed.hostname)
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname === '0.0.0.0'
  ) {
    throw new Error('Endereços locais ou internos não são permitidos.')
  }
  if (net.isIP(hostname)) {
    if (isPrivateIp(hostname)) {
      throw new Error('IPs privados ou locais não são permitidos.')
    }
    return parsed
  }
  const records = await dns.lookup(hostname, { all: true })
  if (!records.length || records.some((r) => isPrivateIp(r.address))) {
    throw new Error('O endereço informado aponta para uma rede interna não permitida.')
  }
  return parsed
}

export async function fetchSafePublicUrl(
  rawUrl: string,
  init: RequestInit = {},
  timeoutMs = DEFAULT_TIMEOUT_MS
): Promise<Response> {
  let current = await assertSafePublicUrl(rawUrl)
  let redirects = 0
  for (;;) {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), timeoutMs)
    let res: Response
    try {
      res = await fetch(current.toString(), {
        ...init,
        signal: ctrl.signal,
        redirect: 'manual'
      })
    } finally {
      clearTimeout(timer)
    }
    const location = res.headers.get('location')
    if (REDIRECT_STATUSES.has(res.status) && location) {
      redirects += 1
      if (redirects > MAX_REDIRECTS) {
        throw new Error('A loja redirecionou vezes demais.')
      }
      current = await assertSafePublicUrl(new URL(location, current).toString())
      continue
    }
    return res
  }
}
