/** Configuração central da página. Os valores vêm das variáveis VITE_* (veja .env.example). */
const env = import.meta.env
const limpo = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function linkKirvano(v: string): string {
  try {
    const u = new URL(v)
    const daKirvano = u.hostname === 'kirvano.com' || u.hostname.endsWith('.kirvano.com')
    return u.protocol === 'https:' && daKirvano ? u.toString() : ''
  } catch {
    return ''
  }
}

export const config = {
  produto: 'Reforço que Rende',
  preco: 27.9,
  precoTexto: 'R$\u00a027,90',
  /** Valor que o checkout soma ao preço. Se a Kirvano deixar de cobrar, deixe '' e a informação some da página. */
  taxaTexto: 'R$\u00a00,99',
  totalTexto: 'R$\u00a028,89',
  moeda: 'BRL',
  checkoutUrl: linkKirvano(limpo(env.VITE_CHECKOUT_URL)),
  produtoPronto: limpo(env.VITE_PRODUTO_PRONTO) === 'true',
  pixelId: /^\d{6,20}$/.test(limpo(env.VITE_META_PIXEL_ID)) ? limpo(env.VITE_META_PIXEL_ID) : '',
  siteUrl: limpo(env.VITE_SITE_URL).replace(/\/$/, ''),
  contato: { email: limpo(env.VITE_CONTATO_EMAIL), whatsapp: limpo(env.VITE_CONTATO_WHATSAPP) },
  vendedor: {
    nome: limpo(env.VITE_VENDEDOR_NOME),
    documento: limpo(env.VITE_VENDEDOR_DOCUMENTO),
    endereco: limpo(env.VITE_VENDEDOR_ENDERECO),
  },
}

/** Complemento curto do preço: " + R$ 0,99 de taxa" ou nada. */
export const maisTaxa = config.taxaTexto ? ` + ${config.taxaTexto} de taxa` : ''

const temContato = Boolean(config.contato.email || config.contato.whatsapp)

/** A venda só abre com material pronto, checkout válido, contato e identificação preenchidos. */
export const vendasAbertas =
  config.produtoPronto && Boolean(config.checkoutUrl) && temContato && Boolean(config.vendedor.documento)
