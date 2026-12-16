// Grava o HTML pronto de cada página (carrega mais rápido) e completa as tags de SEO.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const { renderizar, vendasAbertas, config } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
const paginas = { index: 'inicio', privacidade: 'privacidade', termos: 'termos', contato: 'contato' }
for (const [arq, pagina] of Object.entries(paginas)) {
  const f = `dist/${arq}.html`
  const caminho = arq === 'index' ? '/' : `/${arq}`
  const extra = [
    vendasAbertas ? '' : '<meta name="robots" content="noindex">',
    config.siteUrl ? `<link rel="canonical" href="${config.siteUrl}${caminho}"><meta property="og:url" content="${config.siteUrl}${caminho}"><meta property="og:image" content="${config.siteUrl}/img/compartilhar.jpg">` : '',
    vendasAbertas && pagina === 'inicio' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: config.produto, description: 'Kit digital com 300 atividades, 40 roteiros de aula e fichas de acompanhamento.', image: `${config.siteUrl}/img/compartilhar.jpg`, offers: { '@type': 'Offer', price: config.preco.toFixed(2), priceCurrency: config.moeda, availability: 'https://schema.org/InStock', url: `${config.siteUrl}/` } }).replace(/</g, '\\u003c')}</script>` : '',
  ].join('')
  const h = readFileSync(f, 'utf8').replace('<!--app-->', () => renderizar(pagina)).replace('<!--seo-->', () => extra)
  writeFileSync(f, h)
}
rmSync('.ssr', { recursive: true, force: true })
console.log(vendasAbertas ? 'VENDAS ABERTAS: os botões levam ao checkout.' : 'MODO PRÉVIA: vendas fechadas e página fora dos buscadores.')
