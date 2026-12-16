import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { config, vendasAbertas } from './config'
import { evento } from './lib/pixel'
import { comOrigem, origemDaVisita } from './lib/utm'

const Ctx = createContext<{ href: string; avisar: () => void }>({ href: '', avisar: () => {} })

/** Entrega a todos os botões o mesmo link de checkout, já com a origem da visita. */
export function ProvedorCompra({ children }: { children: ReactNode }) {
  const [href, setHref] = useState(config.checkoutUrl)
  const aviso = useRef<HTMLDialogElement>(null)
  useEffect(() => setHref(comOrigem(config.checkoutUrl, origemDaVisita())), [])
  const valor = useMemo(() => ({ href, avisar: () => aviso.current?.showModal() }), [href])
  return (
    <Ctx value={valor}>
      {children}
      {!vendasAbertas && (
        <dialog ref={aviso} aria-labelledby="aviso-t" className="sobre-claro m-auto w-[min(92vw,460px)] rounded-2xl bg-creme p-7 text-tinta">
          <h2 id="aviso-t" className="text-2xl text-petroleo">As vendas ainda não abriram</h2>
          <p className="mt-3">Esta é uma prévia da página. O botão vai levar ao pagamento seguro da Kirvano assim que a venda for liberada.</p>
          <form method="dialog"><button className="botao mt-6 w-full cursor-pointer bg-petroleo text-creme hover:bg-esmeralda">Voltar para a página</button></form>
        </dialog>
      )}
    </Ctx>
  )
}

export function BotaoCompra({ children, local, className = '' }: { children: ReactNode; local: string; className?: string }) {
  const { href, avisar } = useContext(Ctx)
  const cls = `botao cursor-pointer ${className}`
  if (!vendasAbertas) return <button type="button" className={cls} onClick={avisar}>{children}</button>
  return <a className={cls} href={href} onClick={() => evento('InitiateCheckout', { local })}>{children}</a>
}

/** Leva à oferta da própria página. Só o botão da oferta abre o checkout. */
export function BotaoOferta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <a href="#oferta" className={`botao cursor-pointer ${className}`}>{children}</a>
}
