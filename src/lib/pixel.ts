/**
 * Meta Pixel. Carrega apenas depois da permissão da visitante.
 * Purchase NÃO é enviado daqui: quem confirma a compra é o webhook da Kirvano (api/kirvano-webhook.ts).
 */
import { config } from '../config'

type Fbq = ((...a: unknown[]) => void) & { queue: unknown[]; loaded: boolean; version: string; push: unknown; callMethod?: (...a: unknown[]) => void }
declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

const CHAVE = 'rqr_medicao'
export type Permissao = 'sim' | 'nao' | null
let ativo = false

export function permissao(): Permissao {
  try { const v = localStorage.getItem(CHAVE); return v === 'sim' || v === 'nao' ? v : null } catch { return null }
}
export function definirPermissao(p: 'sim' | 'nao') {
  try { localStorage.setItem(CHAVE, p) } catch { /* sem armazenamento */ }
  if (p === 'sim') iniciarPixel()
  else if (ativo) { window.fbq?.('consent', 'revoke'); ativo = false }
}

export function iniciarPixel() {
  if (!config.pixelId || ativo || permissao() !== 'sim') return
  if (!window.fbq) {
    const f = function (...a: unknown[]) { f.callMethod ? f.callMethod(...a) : f.queue.push(a) } as Fbq
    f.queue = []; f.loaded = true; f.version = '2.0'; f.push = f
    window.fbq = f; window._fbq = f
    const s = document.createElement('script')
    s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(s)
    f('init', config.pixelId)
  } else window.fbq('consent', 'grant')
  ativo = true
  evento('PageView')
}

const PADRAO = new Set(['PageView', 'ViewContent', 'InitiateCheckout', 'Contact'])
const item = () => ({ content_name: config.produto, content_type: 'product', value: config.preco, currency: config.moeda })

/** Cada evento leva um eventID próprio, o que permite deduplicar com a API de Conversões. */
export function evento(nome: string, dados: Record<string, unknown> = {}) {
  if (!ativo || !window.fbq) return
  const comValor = nome === 'ViewContent' || nome === 'InitiateCheckout'
  const id = `${nome}_${crypto.randomUUID?.() ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`
  window.fbq(PADRAO.has(nome) ? 'track' : 'trackCustom', nome, { ...(comValor ? item() : {}), ...dados }, { eventID: id })
}
