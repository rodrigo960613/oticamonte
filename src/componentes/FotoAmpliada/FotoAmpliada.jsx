import { useCallback, useEffect, useRef, useState } from 'react'
import Icone from '../Icone/Icone'
import './FotoAmpliada.css'

// Foto ampliada: setas, teclado (Esc, ← →), deslizar no celular e foco preso dentro.
export default function FotoAmpliada({ estado, aoFechar }) {
  // estado = { fotos: [{foto, textoAlt}], indice, quemAbriu } ou null (fechada)
  const [montada, setMontada] = useState(false)
  const [ativa, setAtiva] = useState(false)
  const [fotos, setFotos] = useState([])
  const [indice, setIndice] = useState(0)
  const quemAbriu = useRef(null)
  const botaoFechar = useRef(null)
  const botaoAnterior = useRef(null)
  const botaoProxima = useRef(null)
  const toqueInicial = useRef(null)
  const temporizador = useRef(null)

  useEffect(() => {
    if (estado) {
      clearTimeout(temporizador.current)
      setFotos(estado.fotos); setIndice(estado.indice); quemAbriu.current = estado.quemAbriu
      setMontada(true)
      document.documentElement.style.overflow = 'hidden'
      const id = requestAnimationFrame(() => requestAnimationFrame(() => { setAtiva(true); botaoFechar.current && botaoFechar.current.focus() }))
      return () => cancelAnimationFrame(id)
    }
    setAtiva(false)
    document.documentElement.style.overflow = ''
    temporizador.current = setTimeout(() => setMontada(false), 1000)
    if (quemAbriu.current) { try { quemAbriu.current.focus() } catch (e) { /* elemento removido */ } }
    return undefined
  }, [estado])

  // passo = 1 (próxima) ou -1 (anterior)
  const ir = useCallback((passo) => {
    setIndice((i) => (fotos.length < 2 ? i : (i + passo + fotos.length) % fotos.length))
  }, [fotos.length])

  useEffect(() => {
    if (!estado) return undefined
    const aoTeclar = (e) => {
      if (e.key === 'Escape') aoFechar()
      else if (e.key === 'ArrowRight') ir(1)
      else if (e.key === 'ArrowLeft') ir(-1)
      else if (e.key === 'Tab') {
        // mantém o foco do teclado dentro da foto ampliada
        const botoes = [botaoFechar.current, botaoAnterior.current, botaoProxima.current].filter((b) => b && !b.hidden)
        const posicao = botoes.indexOf(document.activeElement)
        e.preventDefault()
        botoes[(posicao + (e.shiftKey ? -1 : 1) + botoes.length) % botoes.length].focus()
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [estado, ir, aoFechar])

  if (!montada) return null
  const atual = fotos[indice]
  const unica = fotos.length < 2

  return (
    <div
      className={`foto-ampliada${ativa ? ' ativa' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Imagem ampliada"
      onClick={(e) => { if (e.target === e.currentTarget) aoFechar() }}
      onTouchStart={(e) => { toqueInicial.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (toqueInicial.current === null) return
        const diferenca = e.changedTouches[0].clientX - toqueInicial.current
        toqueInicial.current = null
        if (Math.abs(diferenca) > 50) ir(diferenca < 0 ? 1 : -1)
      }}
    >
      <button type="button" className="foto-botao foto-fechar" ref={botaoFechar} aria-label="Fechar" onClick={aoFechar}><Icone nome="fechar" /></button>
      <button type="button" className="foto-botao foto-navegar foto-anterior" ref={botaoAnterior} hidden={unica} aria-label="Foto anterior" onClick={() => ir(-1)}><Icone nome="setaEsquerda" /></button>
      {atual && <img src={atual.foto} alt={atual.textoAlt} />}
      <button type="button" className="foto-botao foto-navegar foto-proxima" ref={botaoProxima} hidden={unica} aria-label="Próxima foto" onClick={() => ir(1)}><Icone nome="setaDireita" /></button>
      <span className="foto-contador" aria-live="polite">{unica ? '' : `${indice + 1} / ${fotos.length}`}</span>
    </div>
  )
}
