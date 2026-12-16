import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App, type Pagina } from './App'
import { config, vendasAbertas } from './config'

export { config, vendasAbertas }
export const renderizar = (pagina: Pagina) => renderToString(<StrictMode><App pagina={pagina} /></StrictMode>)
