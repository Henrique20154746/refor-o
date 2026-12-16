import type { ReactNode } from 'react'
import { config, maisTaxa } from './config'
import { Rodape } from './sections/Partes'
import { definirPermissao } from './lib/pixel'

const ATUALIZADO = '16 de dezembro de 2026'
const { email, whatsapp } = config.contato
const contato = [email, whatsapp].filter(Boolean).join(' ou ') || 'o canal que será informado na página de contato antes da abertura das vendas'
const { nome, documento, endereco } = config.vendedor
const vendedor = [nome || (documento && 'empresa inscrita no'), documento].filter(Boolean).join(nome ? ', ' : ' ') + (endereco ? `, ${endereco}` : '')
const PENDENTE = 'Os dados da empresa responsável serão informados aqui antes da abertura das vendas.'

function Folha({ t, children, data = true }: { t: string; children: ReactNode; data?: boolean }) {
  return (
    <>
      <div className="bg-petroleo"><div className="faixa flex min-h-16 flex-wrap items-center justify-between gap-x-6 text-creme"><a href="./index.html" className="py-3 font-titulo text-xl font-semibold text-sol">Reforço que Rende</a><a href="./index.html" className="py-3 underline-offset-4 hover:underline">Voltar para a página do kit</a></div></div>
      <main className="sobre-claro bg-creme py-14 md:py-20"><article className="faixa !max-w-[820px] [&_a]:font-semibold [&_a]:text-esmeralda [&_a]:underline [&_h2]:mt-10 [&_h2]:text-[1.5rem] [&_h2]:text-petroleo [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="t2 text-petroleo">{t}</h1>{data && <p className="text-[.95rem]">Atualizado em {ATUALIZADO}.</p>}{children}</article></main>
      <Rodape />
    </>
  )
}

export const Privacidade = () => (
  <Folha t="Política de privacidade">
    <p>Esta política explica quais dados são tratados nesta página e na compra do kit Reforço que Rende. {vendedor ? `O responsável é ${nome ? '' : 'a '}${vendedor}.` : PENDENTE}</p>
    <h2>Ao visitar a página</h2>
    <ul><li>A página guarda no seu navegador, enquanto a aba estiver aberta, a origem da visita (por exemplo, o anúncio clicado). Essa informação segue com você até o checkout, para sabermos qual divulgação funcionou.</li><li>Com a sua permissão, usamos o Meta Pixel para medir visitas e cliques. Ele usa cookies e envia dados como endereço IP, navegador e ações na página para a Meta. Sem permissão, ele não é carregado.</li><li>O serviço de hospedagem registra dados técnicos de acesso, como IP e horário, por segurança.</li></ul>
    <h2>Ao comprar</h2>
    <p>O pagamento acontece no site da Kirvano, que recebe seus dados de compra e de pagamento conforme a política dela. Nós recebemos nome, e-mail, telefone, documento e situação do pedido para entregar o kit, prestar atendimento e cumprir obrigações legais. Não temos acesso ao número completo do seu cartão.</p>
    <p>Quando a compra é confirmada, podemos enviar à Meta o valor do pedido e dados de contato transformados em código (hash), para medir o resultado dos anúncios. Você pode se opor a esse uso pelo canal de contato.</p>
    <h2>Por quanto tempo</h2>
    <p>Dados de compra são guardados pelo tempo exigido pelas leis fiscais e de consumo. Mensagens de atendimento ficam guardadas enquanto forem necessárias para resolver o pedido.</p>
    <h2>Seus direitos</h2>
    <p>Você pode pedir acesso, correção, eliminação, portabilidade, informações sobre compartilhamento e oposição ao tratamento, conforme a Lei nº 13.709/2018 (LGPD). Escreva para {contato}.</p>
    <p><button type="button" className="botao cursor-pointer bg-petroleo text-creme" onClick={(e) => { definirPermissao('nao'); e.currentTarget.textContent = 'Medição desligada neste navegador' }}>Desligar a medição neste navegador</button></p>
  </Folha>
)

export const Termos = () => (
  <Folha t="Termos de compra e uso">
    <p>Estes termos valem para a compra e o uso do kit digital Reforço que Rende{vendedor ? `, vendido ${nome ? "por" : "pela"} ${vendedor}.` : `. ${PENDENTE}`}</p>
    <h2>O que você compra</h2>
    <p>Um conjunto de arquivos digitais com 300 atividades, 40 roteiros de aula, fichas de organização, manual e quatro bônus. Não há envio de material impresso, aulas, mentoria ou certificado.</p>
    <h2>Preço e entrega</h2>
    <p>O preço é {config.precoTexto}{maisTaxa}, em pagamento único. {maisTaxa && `O total é ${config.totalTexto} no Pix ou em uma vez no cartão. `}No cartão parcelado há acréscimo, informado antes do pagamento. O acesso é enviado ao e-mail informado na compra depois da confirmação do pagamento. Para abrir todos os arquivos, você precisa de um leitor de PDF e de programas compatíveis com Word, Excel e PowerPoint.</p>
    <h2>Arrependimento e reembolso</h2>
    <p>Você pode desistir da compra em até sete dias, contados do recebimento do acesso, como prevê o artigo 49 do Código de Defesa do Consumidor. O valor pago é devolvido integralmente. Para pedir, fale com {contato}.</p>
    <h2>Uso permitido</h2>
    <ul><li>Imprimir quantas vezes precisar para os seus próprios alunos.</li><li>Editar os modelos para divulgar e organizar o seu atendimento.</li></ul>
    <h2>Uso não permitido</h2>
    <ul><li>Revender, compartilhar, publicar ou distribuir os arquivos, no todo ou em parte, com ou sem alterações.</li><li>Usar o material em nome de escolas ou equipes sem combinar uma licença.</li></ul>
    <h2>Limites do material</h2>
    <p>O kit é um apoio pedagógico para pessoas com preparo adequado. Ele não garante renda, contratação, habilitação profissional ou resultados de aprendizagem, e não serve para diagnosticar dificuldades ou transtornos. A calculadora de preços é uma referência e não substitui orientação contábil.</p>
  </Folha>
)

export const Contato = () => (
  <Folha t="Contato" data={false}>
    <p>Dúvidas sobre o kit, o acesso aos arquivos ou um pedido de reembolso? Fale com a gente.</p>
    {email || whatsapp ? <ul>{email && <li>E-mail: <a href={`mailto:${email}`}>{email}</a></li>}{whatsapp && <li>WhatsApp: <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}>{whatsapp}</a></li>}</ul> : <p>O canal de atendimento será informado aqui antes da abertura das vendas.</p>}
    <h2>Para agilizar</h2>
    <p>Envie o nome e o e-mail usados na compra. Não mande dados do cartão nem informações de alunos.</p>
    <h2>Quem vende</h2>
    <p>{vendedor ? `Responsável: ${vendedor}.` : PENDENTE}</p>
  </Folha>
)
