import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, type Pagina } from './App'
import './index.css'

const raiz = document.getElementById('root')!
const app = <StrictMode><App pagina={(raiz.dataset.pagina ?? 'inicio') as Pagina} /></StrictMode>
if (raiz.firstElementChild) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
