/** Guarda a origem da visita e a repassa ao checkout. */
export const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'src', 'sck', 'fbclid', 'gclid', 'ttclid'] as const
const CHAVE = 'rqr_origem'

export function lerOrigem(busca: string): Record<string, string> {
  const q = new URLSearchParams(busca)
  const o: Record<string, string> = {}
  for (const p of PARAMETROS) {
    const v = q.get(p)
    if (v) o[p] = v.slice(0, 300)
  }
  return o
}

export function comOrigem(url: string, origem: Record<string, string>): string {
  if (!url) return ''
  const u = new URL(url)
  for (const [k, v] of Object.entries(origem)) if (!u.searchParams.has(k)) u.searchParams.set(k, v)
  return u.toString()
}

/** Parâmetros da URL atual ou, se não houver, os guardados nesta aba. */
export function origemDaVisita(): Record<string, string> {
  const atual = lerOrigem(window.location.search)
  try {
    if (Object.keys(atual).length) sessionStorage.setItem(CHAVE, JSON.stringify(atual))
    else return JSON.parse(sessionStorage.getItem(CHAVE) ?? '{}') as Record<string, string>
  } catch {
    /* armazenamento bloqueado: segue só com a URL */
  }
  return atual
}
