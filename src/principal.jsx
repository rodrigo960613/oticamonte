import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilos/global.css'
import Aplicativo from './Aplicativo'

// Ponto de entrada: coloca o site dentro da <div id="root"> do index.html.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Aplicativo />
  </StrictMode>,
)
