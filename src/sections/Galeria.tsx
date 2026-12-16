import { useEffect, useRef, useState } from 'react'
import { BotaoCompra } from '../Compra'
import { config, maisTaxa } from '../config'
import { amostras, type Tipo } from '../conteudo'
import { ativo } from '../lib/ativo'
import { evento } from '../lib/pixel'

const tipos: (Tipo | 'Todas')[] = ['Todas', 'Exercícios', 'Roteiros', 'Fichas']

export function Galeria() {
  const [tipo, setTipo] = useState<(typeof tipos)[number]>('Todas')
  const [aberta, setAberta] = useState<number | null>(null)
  const [zoom, setZoom] = useState(false)
  const trilho = useRef<HTMLUListElement>(null)
  const caixa = useRef<HTMLDialogElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const lista = tipo === 'Todas' ? amostras : amostras.filter((a) => a.g === tipo)
  const atual = aberta === null ? null : lista[aberta]

  const rolar = (s: number) => trilho.current?.scrollBy({ left: s * trilho.current.clientWidth * 0.8, behavior: 'smooth' })
  const abrir = (i: number) => { setZoom(false); setAberta(i); caixa.current?.showModal(); evento('AmostraAmpliada', { amostra: lista[i].a }) }
  const andar = (s: number) => { setZoom(false); setAberta((i) => (i === null ? i : (i + s + lista.length) % lista.length)) }
  useEffect(() => { area.current?.scrollTo(0, 0) }, [aberta])
  useEffect(() => {
    const a = area.current
    if (a && zoom) a.scrollLeft = (a.scrollWidth - a.clientWidth) / 2
  }, [zoom])

  return (
    <section id="amostras" className="bg-petroleo py-13 text-creme md:py-28">
      <div className="faixa">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="t2">Folheie antes de comprar</h2>
            <p className="mt-4 text-creme/85">Estas são páginas reais do kit. Toque em uma folha para ampliar e ler os detalhes.</p>
          </div>
          <div role="group" aria-label="Filtrar amostras" className="flex flex-wrap gap-2">
            {tipos.map((t) => (
              <button key={t} type="button" aria-pressed={t === tipo} onClick={() => { setTipo(t); trilho.current?.scrollTo({ left: 0 }) }}
                className={`min-h-11 cursor-pointer rounded-full px-3 text-[.88rem] sm:px-4 sm:text-[.95rem] font-semibold transition-colors ${t === tipo ? 'bg-sol text-petroleo' : 'bg-white/10 hover:bg-white/20'}`}>{t}</button>
            ))}
          </div>
        </div>
      </div>
      <ul ref={trilho} tabIndex={0} aria-label="Páginas do kit" onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); rolar(e.key === 'ArrowRight' ? 1 : -1) } }}
        className="rolagem mt-6 md:mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:px-[max(40px,calc((100vw-1120px)/2))]">
        {lista.map((m, i) => (
          <li key={m.a} className="w-[66vw] max-w-[270px] flex-none snap-center">
            <button type="button" onClick={() => abrir(i)} aria-label={`Ampliar: ${m.t}`} className="group block w-full cursor-zoom-in text-left">
              <img src={ativo(`paginas/${m.a}-p.webp`)} alt="" width={440} height={622} loading="lazy" decoding="async" className="w-full rounded-md bg-white shadow-papel transition-transform duration-300 group-hover:-translate-y-1" />
              <span className="mt-3 block text-[.95rem] leading-snug text-creme/90">{m.t}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="faixa mt-2 flex gap-3">
        <button type="button" onClick={() => rolar(-1)} className="min-h-11 cursor-pointer rounded-lg bg-white/10 px-5 font-semibold hover:bg-white/20">Anteriores</button>
        <button type="button" onClick={() => rolar(1)} className="min-h-11 cursor-pointer rounded-lg bg-white/10 px-5 font-semibold hover:bg-white/20">Próximas</button>
      </div>
      <div className="faixa mt-8 md:hidden">
        <BotaoCompra local="amostras" className="w-full bg-sol text-petroleo hover:bg-[#ffdc80]">QUERO MEU KIT</BotaoCompra>
        <p className="mt-3 text-center text-[.95rem] text-creme/85">{config.precoTexto}{maisTaxa}, pagamento único.</p>
      </div>

      <dialog ref={caixa} aria-label={atual ? `Página ampliada: ${atual.t}` : 'Página ampliada'} onClose={() => setAberta(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') andar(1); if (e.key === 'ArrowLeft') andar(-1) }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0c201c] p-0 text-creme">
        {atual && (
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-3 p-3">
              <p className="flex-1 pl-1 text-[.95rem] leading-snug">{atual.t}</p>
              <button type="button" onClick={() => setZoom(!zoom)} className="min-h-11 cursor-pointer rounded-lg bg-white/15 px-4 font-semibold">{zoom ? 'Reduzir' : 'Ampliar'}</button>
              <button type="button" onClick={() => caixa.current?.close()} className="min-h-11 cursor-pointer rounded-lg bg-sol px-4 font-semibold text-petroleo">Fechar</button>
            </div>
            <div ref={area} className={`min-h-0 flex-1 overflow-auto overscroll-contain ${zoom ? '' : 'flex items-center justify-center'}`}>
              <img src={ativo(`paginas/${atual.a}.webp`)} alt={`Página do kit. ${atual.t}`} width={1000} height={1414} onClick={() => setZoom(!zoom)}
                className={zoom ? 'mx-auto w-[max(1000px,60vw)] max-w-none cursor-zoom-out bg-white' : 'max-h-full w-auto max-w-[94vw] cursor-zoom-in bg-white object-contain'} />
            </div>
            <div className="flex items-center justify-center gap-3 p-3">
              <button type="button" onClick={() => andar(-1)} className="min-h-11 cursor-pointer rounded-lg bg-white/15 px-5 font-semibold">Anterior</button>
              <span className="min-w-16 text-center tabular-nums">{(aberta ?? 0) + 1} de {lista.length}</span>
              <button type="button" onClick={() => andar(1)} className="min-h-11 cursor-pointer rounded-lg bg-white/15 px-5 font-semibold">Próxima</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
