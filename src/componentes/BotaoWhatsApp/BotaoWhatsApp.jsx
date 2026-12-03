import { useEffect, useState } from 'react'
import Icone from '../Icone/Icone'
import { LINKS } from '../../dados/site'
import './BotaoWhatsApp.css'

// Botão flutuante do WhatsApp. Some enquanto o botão "Pedir orçamento" do topo está na tela.
export default function BotaoWhatsApp() {
  const [oculto, setOculto] = useState(false)
  useEffect(() => {
    const botaoTopo = document.getElementById('botao-pedir-orcamento')
    if (!botaoTopo || !('IntersectionObserver' in window)) return undefined
    const observador = new IntersectionObserver((entradas) => setOculto(entradas[0].isIntersecting), { threshold: 0.6 })
    observador.observe(botaoTopo)
    return () => observador.disconnect()
  }, [])
  return (
    <a className={`botao botao-dourado botao-whatsapp${oculto ? ' oculto' : ''}`} href={LINKS.orcamento} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
      <Icone nome="whatsapp" />WhatsApp
    </a>
  )
}
