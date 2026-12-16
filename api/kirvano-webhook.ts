/** Recebe a confirmação de pagamento da Kirvano e registra Purchase na Meta. Nenhum dado pessoal vai para os logs. */
import { compraAprovada, eventoPurchase, tokenConfere, type VendaKirvano } from './_lib/compra.js'

const json = (status: number, corpo: object) => Response.json(corpo, { status })

export async function POST(req: Request): Promise<Response> {
  const e = process.env
  if (!e.KIRVANO_WEBHOOK_TOKEN) return json(503, { erro: 'webhook não configurado' })
  if (!tokenConfere(req.headers.get('security-token'), e.KIRVANO_WEBHOOK_TOKEN)) return json(401, { erro: 'token inválido' })

  let venda: VendaKirvano
  try { venda = (await req.json()) as VendaKirvano } catch { return json(400, { erro: 'JSON inválido' }) }
  if (!compraAprovada(venda, e.KIRVANO_PRODUCT_ID)) return json(200, { ok: true, ignorado: true })

  const pixel = e.VITE_META_PIXEL_ID
  if (!pixel || !e.META_CAPI_TOKEN) return json(200, { ok: true, medicao: 'desligada' })

  let evento: ReturnType<typeof eventoPurchase>
  try { evento = eventoPurchase(venda, e.VITE_SITE_URL) } catch { return json(422, { erro: 'venda incompleta' }) }
  try {
    const r = await fetch(`https://graph.facebook.com/${e.META_GRAPH_VERSION || 'v24.0'}/${pixel}/events`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${e.META_CAPI_TOKEN}` },
      body: JSON.stringify({ data: [evento], ...(e.META_TEST_EVENT_CODE ? { test_event_code: e.META_TEST_EVENT_CODE } : {}) }),
      signal: AbortSignal.timeout(8000),
    })
    if (!r.ok) { console.error('Meta recusou o evento', r.status); return json(502, { erro: 'medição falhou' }) }
  } catch { console.error('Meta não respondeu'); return json(502, { erro: 'medição falhou' }) }
  return json(200, { ok: true })
}
