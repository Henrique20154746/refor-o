import { ProvedorCompra } from './Compra'
import { Contato, Privacidade, Termos } from './Legal'
import { Galeria } from './sections/Galeria'
import { AvisoMedicao, BarraCompra, Beneficios, Bonus, ComoFunciona, CtaFinal, FaixaPrevia, GarantiaFaq, Hero, Identificacao, Modulos, Oferta, Rodape, Rota } from './sections/Partes'

export type Pagina = 'inicio' | 'privacidade' | 'termos' | 'contato'

export function App({ pagina }: { pagina: Pagina }) {
  if (pagina === 'privacidade') return <Privacidade />
  if (pagina === 'termos') return <Termos />
  if (pagina === 'contato') return <Contato />
  return (
    <ProvedorCompra>
      <FaixaPrevia />
      <Hero />
      <main><Identificacao /><Rota /><Modulos /><Galeria /><Beneficios /><ComoFunciona /><Bonus /><Oferta /><GarantiaFaq /><CtaFinal /></main>
      <Rodape />
      <BarraCompra />
      <AvisoMedicao />
    </ProvedorCompra>
  )
}
