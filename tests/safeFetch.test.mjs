import test from 'node:test'
import assert from 'node:assert/strict'
import { assertSafePublicUrl, isPrivateIp } from '../dist-server/server/safeFetch.js'

test('isPrivateIp bloqueia IPv4, IPv6 e IPv4 mapeado em IPv6 privados', () => {
  for (const ip of [
    '127.0.0.1',
    '10.0.0.1',
    '172.16.0.1',
    '192.168.1.1',
    '169.254.169.254',
    '100.64.0.1',
    '0.0.0.0',
    '::1',
    '::',
    'fe80::1',
    'fc00::1',
    'fd12:3456::1',
    '::ffff:127.0.0.1',
    '::ffff:169.254.169.254',
    '::ffff:7f00:1',
    '[::1]',
    '[::ffff:127.0.0.1]'
  ]) {
    assert.equal(isPrivateIp(ip), true, `Esperava bloqueio para ${ip}`)
  }
  assert.equal(isPrivateIp('93.184.216.34'), false)
  assert.equal(isPrivateIp('8.8.8.8'), false)
})

test('assertSafePublicUrl rejeita localhost, metadados, IPv6 mapeado e protocolos não-http', async () => {
  for (const badUrl of [
    'file:///etc/passwd',
    'http://localhost:3000/api/health',
    'http://127.0.0.1:8080/',
    'http://169.254.169.254/latest/meta-data/',
    'http://[::1]/',
    'http://[::ffff:127.0.0.1]/',
    'http://[::ffff:169.254.169.254]/'
  ]) {
    await assert.rejects(() => assertSafePublicUrl(badUrl), `Deveria rejeitar ${badUrl}`)
  }
})
