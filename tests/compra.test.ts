import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compraAprovada, eventoPurchase, tokenConfere, valorEmReais } from '../api/_lib/compra.ts'
import { comOrigem, lerOrigem } from '../src/lib/utm.ts'

const venda = { event: 'SALE_APPROVED', status: 'APPROVED', sale_id: 'ABC123', total_price: 'R$ 27,90', customer: { name: 'Maria da Silva', email: ' Maria@Exemplo.com ', phone_number: '5511999999999' }, products: [{ id: 'p1' }] }

test('token', () => { assert.ok(tokenConfere('abc', 'abc')); assert.ok(!tokenConfere('abd', 'abc')); assert.ok(!tokenConfere(null, 'abc')); assert.ok(!tokenConfere('abc', undefined)) })
test('valor', () => { assert.equal(valorEmReais('R$ 27,90'), 27.9); assert.equal(valorEmReais('R$ 1.027,90'), 1027.9); assert.equal(valorEmReais(27.9), 27.9); assert.equal(valorEmReais(''), null) })
test('só compra aprovada vira Purchase', () => {
  assert.ok(compraAprovada(venda)); assert.ok(compraAprovada(venda, 'p1')); assert.ok(!compraAprovada(venda, 'outro'))
  for (const event of ['PIX_GENERATED', 'SALE_REFUNDED', 'ABANDONED_CART']) assert.ok(!compraAprovada({ ...venda, event }))
  assert.ok(!compraAprovada({ ...venda, status: 'PENDING' }))
})
test('reenvio gera o mesmo event_id e não expõe dados', () => {
  const a = eventoPurchase(venda, 'https://x.com'), b = eventoPurchase(venda, 'https://x.com')
  assert.equal(a.event_id, 'kirvano_ABC123'); assert.equal(a.event_id, b.event_id); assert.equal(a.custom_data.value, 27.9)
  assert.ok(!JSON.stringify(a).toLowerCase().includes('maria'))
})
test('UTMs chegam ao checkout sem sobrescrever', () => {
  const o = lerOrigem('?utm_source=meta&utm_campaign=a%20b&x=1&src=bio')
  assert.deepEqual(o, { utm_source: 'meta', utm_campaign: 'a b', src: 'bio' })
  const u = new URL(comOrigem('https://pay.kirvano.com/abc?src=fixo', o)); assert.equal(u.searchParams.get('src'), 'fixo'); assert.equal(u.searchParams.get('utm_campaign'), 'a b')
})
