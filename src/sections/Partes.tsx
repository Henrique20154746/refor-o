import { useEffect, useRef, useState } from 'react'
import { BotaoCompra } from '../Compra'
import { config, maisTaxa, vendasAbertas } from '../config'
import { beneficios, bonus, faq, modulos, passos, rota, situacoes } from '../conteudo'
import { ativo } from '../lib/ativo'
import { definirPermissao, evento, iniciarPixel, permissao } from '../lib/pixel'

const verde = 'bg-esmeralda text-white hover:bg-petroleo'
const amarelo = 'bg-sol text-petroleo hover:bg-[#ffdc80]'

export function Hero() {
  return (
    <header id="inicio" className="sobre-claro overflow-hidden bg-salvia text-petroleo">
      <div className="faixa grid pt-5 pb-10 md:pt-7 md:pb-12 lg:min-h-[min(760px,92vh)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:content-center lg:gap-x-12 lg:py-12">
        <div className="lg:self-end">
          <p className="font-titulo text-xl font-semibold text-esmeralda">Reforço que Rende</p>
          <h1 className="mt-2.5 text-[clamp(1.72rem,7.7vw,1.95rem)] md:mt-4 md:text-[clamp(2.2rem,1.5rem+3vw,3.6rem)] lg:mt-7">Transforme seu conhecimento em aulas de reforço escolar.</h1>
        </div>
        <img src={ativo('img/kit-completo-1200.webp')} srcSet={`${ativo('img/kit-completo-800.webp')} 800w, ${ativo('img/kit-completo-1200.webp')} 1200w, ${ativo('img/kit-completo-1580.webp')} 1580w`} sizes="(min-width:1240px) 590px, (min-width:1024px) 50vw, (min-width:640px) 560px, 96vw"
          width={1580} height={1366} fetchPriority="high" alt="Kit Reforço que Rende: caixa ilustrativa, apostila de roteiros de aula, os quatro bônus e quatro folhas de atividades"
          className="entra -mx-2.5 mt-4 md:mt-6 h-auto w-[calc(100%+20px)] max-w-none sm:mx-auto sm:w-full sm:max-w-[560px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-center" />
        <div className="flex flex-col lg:block lg:self-start">
          <p className="order-2 mt-5 max-w-[54ch] md:order-none md:mt-6 text-[1.08rem] text-tinta">Organize seus atendimentos particulares com 300 atividades prontas para imprimir, 40 roteiros de aulas e ferramentas de acompanhamento dos alunos.</p>
          <div className="mt-4 flex flex-col gap-3 sm:items-start md:mt-6">
            <BotaoCompra local="hero" className={verde}>QUERO MEU KIT<span className="hidden md:inline">&nbsp;DE REFORÇO ESCOLAR</span></BotaoCompra>
            <p className="hidden text-[.95rem] text-tinta/90 md:block">{config.precoTexto}{maisTaxa}, pagamento único. Material digital para baixar e imprimir: a caixa e as apostilas são ilustrativas.</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export function Identificacao() {
  return (
    <section className="sobre-claro bg-creme py-13 md:py-28">
      <div className="faixa grid gap-8 md:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="lg:sticky lg:top-16 lg:self-start">
          <h2 className="t2 text-petroleo">Você sabe ensinar. Mas preparar tudo do zero leva tempo.</h2>
          <p className="mt-5 max-w-[48ch]">Quem dá aula particular costuma ser professora, secretária e designer ao mesmo tempo. O trabalho de bastidor ocupa a noite que seria sua.</p>
        </div>
        <ul className="space-y-6 md:space-y-9">
          {situacoes.map((s) => (
            <li key={s.t}><h3 className="text-[1.4rem] text-esmeralda md:text-[1.6rem]">{s.t}</h3><p className="mt-2 max-w-[58ch]">{s.d}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Rota() {
  return (
    <section className="sobre-claro bg-salvia py-13 md:py-28">
      <div className="faixa">
        <h2 className="t2 max-w-[17ch] text-petroleo">A R.O.T.A. organiza cada atendimento</h2>
        <p className="mt-4 max-w-[60ch]">São quatro paradas que se repetem a cada ciclo. Você sempre sabe onde está e qual é o próximo passo.</p>
        <div className="relative mt-8 md:mt-12">
          <svg aria-hidden="true" viewBox="0 0 1120 170" preserveAspectRatio="none" className="trilha revela absolute inset-x-0 top-0 hidden h-[170px] w-full lg:block"><path d="M-40 40C60 40 60 46 130 52S300 120 420 112 620 40 700 52 900 130 985 112 1120 90 1180 90" fill="none" stroke="#176549" strokeWidth="5" vectorEffect="non-scaling-stroke" /></svg>
          <ol className="grid gap-7 md:gap-9 lg:grid-cols-4 lg:gap-6">
            {rota.map((r, i) => (
              <li key={r.n} className={`relative grid grid-cols-[84px_minmax(0,1fr)] gap-x-5 lg:block ${i % 2 ? 'lg:pt-[60px]' : ''}`}>
                {i < rota.length - 1 && <span aria-hidden="true" className="absolute top-[94px] -bottom-[28px] left-[40px] border-l-[5px] border-dotted border-esmeralda lg:hidden" />}
                <div className="grid size-[84px] place-items-center rounded-full border-[3px] border-sol bg-white shadow-papel lg:size-[104px]"><img src={ativo(`icones/${r.i}.svg`)} alt="" width={62} height={62} loading="lazy" className="size-[50px] lg:size-[62px]" /></div>
                <div>
                  <h3 className="text-[1.75rem] text-petroleo lg:mt-5">{r.n}</h3>
                  <p className="mt-2">{r.d}</p>
                  <p className="mt-3 rounded-lg bg-white/70 px-4 py-3 text-[.95rem] leading-snug text-petroleo">{r.u}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Modulos() {
  return (
    <section id="conteudo" className="sobre-claro bg-white py-13 md:py-28">
      <div className="faixa">
        <h2 className="t2 max-w-[20ch] text-petroleo">Sete módulos para planejar, aplicar e registrar</h2>
        <p className="mt-4 max-w-[60ch]">Cada atividade ocupa uma página e traz objetivo, dificuldade e uma dica para você. Os gabaritos vêm em arquivos separados.</p>
        <ul className="mt-7 grid gap-3 md:mt-12 md:grid-cols-12 md:gap-5">
          {modulos.map((m) => {
            const largo = m.col.includes('6')
            return (
              <li key={m.id} className={`${m.bg} ${m.col} grid grid-cols-[minmax(0,1fr)_36%] items-center overflow-hidden rounded-2xl md:items-end ${largo ? 'md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]' : 'md:flex md:flex-col'}`}>
                <div className={`py-4 pl-5 md:self-start md:p-7 ${largo ? 'md:pr-0' : 'md:self-stretch'}`}>
                  <p className="flex items-center gap-x-2.5 md:block"><span className="font-titulo text-[2.2rem] leading-none font-semibold md:block md:text-[4.2rem]">{m.q}</span> <span className="text-[.95rem] leading-snug opacity-90 md:mt-1 md:block">{m.s}</span></p>
                  <h3 className="mt-1.5 text-[1.25rem] md:mt-4 md:text-[1.6rem]">{m.t}</h3>
                  <p className="mt-1 text-[.95rem] leading-snug opacity-95 md:hidden">{m.c}</p>
                  <p className="mt-2 hidden text-[.95rem] leading-normal opacity-95 md:block">{m.d}</p>
                </div>
                <img src={ativo(`img/m${m.id}.webp`)} alt={`Apostila do módulo ${m.t}`} width={760} height={760} loading="lazy" decoding="async" className={`sombra w-full self-end ${largo ? '' : 'md:mx-auto md:mt-auto md:max-w-[330px]'}`} />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Beneficios() {
  return (
    <section className="sobre-claro bg-creme py-13 md:py-28">
      <div className="faixa">
        <h2 className="t2 max-w-[18ch] text-petroleo">O que muda na sua semana</h2>
        <dl className="mt-7 grid gap-x-14 gap-y-6 md:mt-11 md:gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map((b) => (
            <div key={b.t}><dt className="font-titulo text-[1.4rem] leading-tight font-semibold text-esmeralda">{b.t}</dt><dd className="mt-2">{b.d}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function ComoFunciona() {
  return (
    <section className="sobre-claro bg-salvia py-13 md:py-24">
      <div className="faixa">
        <h2 className="t2 text-petroleo">Como funciona</h2>
        <ol className="mt-7 grid gap-6 md:mt-10 md:grid-cols-3 md:gap-10">
          {passos.map((p, i) => (
            <li key={p.t} className="flex gap-5 md:block">
              <span className="w-9 flex-none font-titulo text-[3rem] md:w-auto md:text-[3.6rem] leading-none font-semibold text-esmeralda" aria-hidden="true">{i + 1}</span>
              <div><h3 className="text-[1.4rem] text-petroleo md:mt-4">{p.t}</h3><p className="mt-2">{p.d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Bonus() {
  return (
    <section id="bonus" className="bg-esmeralda py-13 text-creme md:py-28">
      <div className="faixa">
        <h2 className="t2 max-w-[20ch]">Quatro bônus para começar a atender</h2>
        <p className="mt-4 max-w-[60ch] text-creme/90">Já estão incluídos no kit, sem custo adicional.</p>
        <ul className="mt-8 grid gap-x-6 gap-y-5 md:mt-12 md:gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
          {bonus.map((b) => (
            <li key={b.i} className="grid grid-cols-[minmax(0,34%)_minmax(0,1fr)] items-center gap-x-5 sm:block">
              <div className="rounded-2xl bg-salvia"><img src={ativo(`img/${b.i}.webp`)} alt={`Imagem do bônus ${b.t}`} width={760} height={760} loading="lazy" decoding="async" className="w-full" /></div>
              <div><h3 className="text-[1.3rem] sm:mt-5 sm:text-[1.4rem]">{b.t}</h3><p className="mt-2 text-[.97rem] leading-normal text-creme/90">{b.d}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const inclui = ['300 atividades para imprimir, com gabaritos', 'Versão colorida e versão econômica', '40 roteiros de aula de 45 a 60 minutos', 'Kit de organização profissional', 'Kit de Divulgação com 30 modelos', 'Guia dos Primeiros Alunos', 'Calculadora de Preços', 'Kit Primeira Aula']

export function Oferta() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { evento('ViewContent'); o.disconnect() } }, { threshold: 0.25 })
    if (ref.current) o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return (
    <section ref={ref} id="oferta" className="sobre-claro bg-sol py-13 text-petroleo md:py-24">
      <div className="faixa">
        <h2 className="t2 mx-auto max-w-[20ch] text-center">Tudo isto no seu kit</h2>
        <picture>
          <source media="(max-width:767px)" type="image/webp" srcSet={`${ativo('img/kit-completo-800.webp')} 800w, ${ativo('img/kit-completo-1200.webp')} 1200w`} sizes="96vw" width={1580} height={1366} />
          <img src={ativo('img/oferta-1600.webp')} srcSet={`${ativo('img/oferta-800.webp')} 800w, ${ativo('img/oferta-1600.webp')} 1600w`} sizes="(min-width:1200px) 1120px, 100vw" width={1600} height={860} loading="lazy" decoding="async"
          alt="Kit Reforço que Rende completo, com os módulos e os quatro bônus" className="mx-auto mt-4 w-full max-w-[1000px]" />
        </picture>
        <div className="mx-auto mt-6 grid max-w-[1000px] overflow-hidden rounded-2xl bg-creme shadow-papel md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <ul className="space-y-2.5 p-7 md:p-10">
            {inclui.map((x) => (
              <li key={x} className="flex gap-3"><svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-5 flex-none"><path d="M3 10.5l4.5 4.5L17 5" fill="none" stroke="#176549" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{x}</li>
            ))}
          </ul>
          <div className="flex flex-col justify-center bg-petroleo p-7 text-creme md:p-10">
            <p className="text-creme/90">Kit completo com os quatro bônus</p>
            <p className="mt-1 font-titulo text-[clamp(3.1rem,2.4rem+2.6vw,4.4rem)] leading-none font-semibold whitespace-nowrap">{config.precoTexto}</p>
            {maisTaxa && <p className="mt-2">{maisTaxa.trim()}. Total de {config.totalTexto} no Pix ou em 1x no cartão.</p>}
            <p className="mt-3">Pagamento único, sem mensalidade.</p>
            <BotaoCompra local="oferta" className={`${amarelo} mt-6 w-full`}>QUERO MEU KIT AGORA</BotaoCompra>
            <p className="mt-4 text-[.93rem] leading-snug text-creme/85">Pagamento processado pela Kirvano. Você tem 7 dias para desistir da compra.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Canal() {
  const { email, whatsapp } = config.contato
  if (!email && !whatsapp) return <>O canal de atendimento será informado aqui antes da abertura das vendas.</>
  return <>Para pedir, fale com a gente{email && <> pelo e-mail <a className="font-semibold text-esmeralda underline" href={`mailto:${email}`}>{email}</a></>}{email && whatsapp && ' ou'}{whatsapp && <> pelo WhatsApp <a className="font-semibold text-esmeralda underline" href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} onClick={() => evento('Contact')}>{whatsapp}</a></>}.</>
}

export function GarantiaFaq() {
  return (
    <section className="sobre-claro bg-creme py-13 md:py-28">
      <div className="faixa grid gap-11 md:gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:self-start" id="garantia">
          <p aria-hidden="true" className="font-titulo text-[7.5rem] leading-[.8] font-semibold text-esmeralda">7</p>
          <h2 className="mt-5 text-[2rem] text-petroleo">dias para desistir da compra</h2>
          <p className="mt-4">Em compras pela internet, o Código de Defesa do Consumidor garante sete dias de arrependimento, contados do recebimento do produto. Se o kit não servir para você, peça o cancelamento nesse prazo e receba de volta o valor pago.</p>
          <p className="mt-4"><Canal /></p>
        </div>
        <div>
          <h2 className="t2 text-petroleo">Perguntas frequentes</h2>
          <div className="mt-7 border-t border-petroleo/20">
            {faq.map((f) => (
              <details key={f.p} className="group border-b border-petroleo/20" onToggle={(e) => { if (e.currentTarget.open) evento('FaqAberta', { pergunta: f.p }) }}>
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-[1.08rem] font-semibold text-petroleo">{f.p}
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 flex-none transition-transform group-open:rotate-45"><path d="M10 3v14M3 10h14" stroke="#176549" strokeWidth="2.4" strokeLinecap="round" /></svg></summary>
                <p className="max-w-[64ch] pb-6">{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaFinal() {
  return (
    <section id="final" className="bg-esmeralda text-creme">
      <div className="faixa grid items-end gap-4 pt-13 md:grid-cols-2 md:gap-12 md:pt-14">
        <div className="md:self-center md:pb-14">
          <h2 className="t2">Prepare sua próxima aula com mais organização.</h2>
          <p className="mt-5 max-w-[48ch] text-creme/90">300 atividades, 40 roteiros, fichas de acompanhamento e quatro bônus por {config.precoTexto}{maisTaxa}, em um pagamento único.</p>
          <BotaoCompra local="final" className={`${amarelo} mt-7 w-full sm:w-auto`}>QUERO MEU KIT<span className="hidden md:inline">&nbsp;DE REFORÇO ESCOLAR</span></BotaoCompra>
        </div>
        <img src={ativo('img/m6.webp')} alt="Apostila de roteiros de aula com folhas impressas" width={760} height={760} loading="lazy" decoding="async" className="sombra mx-auto w-full max-w-[480px]" />
      </div>
    </section>
  )
}

export function AvisoMedicao() {
  const [aberto, setAberto] = useState(false)
  useEffect(() => { if (!config.pixelId) return; iniciarPixel(); setAberto(permissao() === null) }, [])
  if (!aberto) return null
  const escolher = (p: 'sim' | 'nao') => { definirPermissao(p); setAberto(false) }
  return (
    <div role="region" aria-label="Aviso de cookies" className="sobre-claro fixed inset-x-3 bottom-3 z-40 rounded-xl bg-white p-4 text-[.93rem] leading-snug text-tinta shadow-papel md:right-6 md:bottom-6 md:left-auto md:w-[400px]">
      <p>Usamos cookies da Meta para medir nossos anúncios, só com a sua permissão. <a className="underline" href="./privacidade.html">Saiba mais</a></p>
      <div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={() => escolher('nao')} className="min-h-11 cursor-pointer rounded-lg bg-salvia font-semibold text-petroleo">Recusar</button><button type="button" onClick={() => escolher('sim')} className="min-h-11 cursor-pointer rounded-lg bg-petroleo font-semibold text-creme">Permitir</button></div>
    </div>
  )
}

export function Rodape() {
  const { nome, documento, endereco } = config.vendedor
  const { email, whatsapp } = config.contato
  return (
    <footer id="rodape" className="bg-petroleo py-12 text-[.95rem] text-creme/90">
      <div className="faixa grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div><p className="font-titulo text-xl font-semibold text-sol">Reforço que Rende</p>
          <p className="mt-3 max-w-[66ch]">Material digital de apoio pedagógico. Não garante renda, contratação, habilitação profissional ou resultados de aprendizagem. Não substitui a escola nem avaliações de profissionais habilitados.</p>
          <p className="mt-3">{nome || documento ? <>{[nome, documento, endereco].filter(Boolean).join(', ')}</> : 'Os dados da empresa responsável serão informados antes da abertura das vendas.'}</p>
          {(email || whatsapp) && <p className="mt-1">{[email, whatsapp].filter(Boolean).join(', ')}</p>}
          <p className="mt-3 text-creme/75">Este site não faz parte da Meta e não é mantido por ela.</p></div>
        <nav aria-label="Informações legais" className="flex flex-col items-start">
          {[['./privacidade.html', 'Política de privacidade'], ['./termos.html', 'Termos de compra e uso'], ['./contato.html', 'Contato']].map(([h, t]) => <a key={h} href={h} className="flex min-h-11 items-center underline-offset-4 hover:underline">{t}</a>)}
        </nav>
      </div>
    </footer>
  )
}

export function FaixaPrevia() {
  if (vendasAbertas) return null
  return <p className="bg-sol px-4 py-2 text-center text-[.9rem] font-semibold text-petroleo">Prévia da página. As vendas ainda não estão abertas.</p>
}
