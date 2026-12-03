import { useEffect, useState } from 'react'
import Icone from '../Icone/Icone'
import './VoltarAoTopo.css'

// Seta redonda acima do botão do WhatsApp; aparece depois de rolar um pouco.
export default function VoltarAoTopo() {
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const verificar = () => setVisivel((window.pageYOffset || document.documentElement.scrollTop) > 500)
    window.addEventListener('scroll', verificar, { passive: true })
    verificar()
    return () => window.removeEventListener('scroll', verificar)
  }, [])
  return (
    <button className={`voltar-ao-topo${visivel ? ' visivel' : ''}`} type="button" aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <Icone nome="setaEsquerda" />
    </button>
  )
}
