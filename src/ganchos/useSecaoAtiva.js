import { useEffect, useState } from 'react'

// Devolve o id da seção em que o visitante está (para destacar o menu).
export default function useSecaoAtiva(ids) {
  const [atual, setAtual] = useState(null)
  useEffect(() => {
    const verificar = () => {
      const y = window.pageYOffset + 120
      let secao = null
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) secao = id
      })
      setAtual(secao)
    }
    window.addEventListener('scroll', verificar, { passive: true })
    verificar()
    return () => window.removeEventListener('scroll', verificar)
  }, [ids])
  return atual
}
