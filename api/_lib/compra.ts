import { createHash, timingSafeEqual } from 'node:crypto'

export interface VendaKirvano {
  event?: string; status?: string; sale_id?: string; total_price?: string | number; currency?: string
  customer?: { name?: string; email?: string; phone_number?: string; document?: string }
  payment?: { finished_at?: string }
  products?: { id?: string; name?: string }[]
  cookies?: Record<string, string> | null
  ip?: string | null
}

const sha = (v: string) => createHash('sha256').update(v).digest('hex')

export function tokenConfere(recebido: string | null, esperado: string | undefined): boolean {
  if (!recebido || !esperado) return false
  return timingSafeEqual(Buffer.from(sha(recebido)), Buffer.from(sha(esperado)))
}

/** "R$ 1.027,90" -> 1027.9 */
export function valorEmReais(v: string | number | undefined): number | null {
  if (typeof v === 'number') return Number.isFinite(v) && v >= 0 ? v : null
  if (!v) return null
  const s = v.replace(/[^\d,.]/g, '')
  const n = Number(s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s)
  return s && Number.isFinite(n) ? n : null
}

/** Só uma venda aprovada conta como compra. */
export function compraAprovada(v: VendaKirvano, produtoId?: string): boolean {
  const doProduto = !produtoId || (v.products ?? []).some((p) => p.id === produtoId)
  return v.event === 'SALE_APPROVED' && v.status === 'APPROVED' && Boolean(v.sale_id) && doProduto
}

function horario(v: VendaKirvano, agora: number): number {
  const t = v.payment?.finished_at ? Date.parse(v.payment.finished_at.replace(' ', 'T') + '-03:00') / 1000 : NaN
  return Number.isFinite(t) && t <= agora && agora - t < 6 * 86400 ? Math.floor(t) : agora
}

/** Monta o evento Purchase. O event_id vem do código da venda: reenvios do webhook não duplicam. */
export function eventoPurchase(v: VendaKirvano, site: string | undefined, agora = Math.floor(Date.now() / 1000)) {
  const c = v.customer ?? {}
  const nomes = (c.name ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean)
  const fone = (c.phone_number ?? '').replace(/\D/g, '')
  const u: Record<string, unknown> = {}
  if (c.email) u.em = [sha(c.email.trim().toLowerCase())]
  if (fone) u.ph = [sha(fone.length <= 11 ? `55${fone}` : fone)]
  if (nomes[0]) u.fn = [sha(nomes[0])]
  if (nomes.length > 1) u.ln = [sha(nomes[nomes.length - 1])]
  if (v.ip) u.client_ip_address = v.ip
  const fbp = v.cookies?.fbp ?? v.cookies?._fbp; const fbc = v.cookies?.fbc ?? v.cookies?._fbc
  if (fbp) u.fbp = fbp
  if (fbc) u.fbc = fbc
  const value = valorEmReais(v.total_price)
  if (value === null) throw new Error('valor da venda ausente')
  return {
    event_name: 'Purchase', event_time: horario(v, agora), event_id: `kirvano_${v.sale_id}`, action_source: 'website',
    ...(site ? { event_source_url: site } : {}),
    user_data: u,
    custom_data: { value, currency: v.currency || 'BRL', order_id: v.sale_id, content_name: 'Reforço que Rende', content_type: 'product' },
  }
}
