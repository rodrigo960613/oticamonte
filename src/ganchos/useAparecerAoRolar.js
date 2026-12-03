import { useEffect } from 'react'
import '../estilos/aparecer.css'

// Blocos que aparecem suavemente quando chegam na tela.
const SELETOR = '.apresentacao-texto>*,.visual,.vantagem,.cabecalho,.abas,.grade-modelos,.ver-mais,.nao-achou,.cartao-lente,.como-funciona,.aviso,.forma-pagamento,.regra,.garantia .container>*,.perguntas-cabecalho,.perguntas-lista,.lojas-grade>*,.loja-centro,.rodape-grade>*'

// Faz os blocos aparecerem suavemente ao rolar a página.
export default function useAparecerAoRolar() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const elementos = Array.from(document.querySelectorAll(SELETOR))
    document.documentElement.classList.add('js')
    const temporizadores = []
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return
          observador.unobserve(entrada.target)
          const el = entrada.target
          requestAnimationFrame(() => el.classList.add('visivel'))
          // depois da animação, tira as classes para não atrapalhar o hover
          temporizadores.push(setTimeout(() => {
            el.classList.remove('revelar', 'visivel')
            el.style.transitionDelay = ''
          }, 1100 + (parseFloat(el.style.transitionDelay) || 0) * 1000))
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    // irmãos aparecem um depois do outro (atraso de 0,07 s entre eles)
    const contagem = new Map()
    elementos.forEach((el) => {
      const pai = el.parentElement
      const posicao = contagem.get(pai) || 0
      contagem.set(pai, posicao + 1)
      el.classList.add('revelar')
      el.style.transitionDelay = `${Math.min(posicao * 0.07, 0.21)}s`
      observador.observe(el)
    })
    return () => {
      observador.disconnect()
      temporizadores.forEach(clearTimeout)
      elementos.forEach((el) => { el.classList.remove('revelar', 'visivel'); el.style.transitionDelay = '' })
    }
  }, [])
}
