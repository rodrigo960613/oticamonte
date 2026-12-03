import { useEffect, useState } from 'react'
import Icone from '../Icone/Icone'
import Botao from '../Botao/Botao'
import useSecaoAtiva from '../../ganchos/useSecaoAtiva'
import { LINKS, ITENS_MENU } from '../../dados/site'
import './Menu.css'

const IDS = ITENS_MENU.map((item) => item.id)

// Menu do topo: links das seções, botão de orçamento e menu "hambúrguer" no celular.
export default function Menu() {
  const [aberto, setAberto] = useState(false)
  const secaoAtual = useSecaoAtiva(IDS)

  // trava a rolagem da página enquanto o menu do celular está aberto
  useEffect(() => {
    document.documentElement.style.overflow = aberto ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [aberto])

  // Esc fecha o menu; aumentar a janela também fecha
  useEffect(() => {
    const aoTeclar = (e) => { if (e.key === 'Escape') setAberto(false) }
    const aoRedimensionar = () => { if (window.innerWidth > 1120) setAberto(false) }
    document.addEventListener('keydown', aoTeclar)
    window.addEventListener('resize', aoRedimensionar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      window.removeEventListener('resize', aoRedimensionar)
    }
  }, [])

  return (
    <header className={`menu${aberto ? ' aberto' : ''}`} id="cabecalho-menu">
      <div className="container">
        <a className="marca" href="#topo" aria-label="Ótica Monte, início">
          <Icone nome="logo" viewBox="0 0 240 106" />
          Ótica Monte
        </a>
        <ul id="lista-menu" onClick={(e) => { if (e.target.closest('a')) setAberto(false) }}>
          {ITENS_MENU.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={secaoAtual === item.id ? 'true' : undefined}>{item.rotulo}</a>
            </li>
          ))}
          <li className="so-celular">
            <Botao href={LINKS.orcamento} externo><Icone nome="whatsapp" />Pedir orçamento</Botao>
          </li>
        </ul>
        <div className="menu-direita">
          <Botao variante="contorno" tamanho="pequeno" className="menu-orcamento" href={LINKS.orcamento} externo><Icone nome="whatsapp" />Orçamento</Botao>
          <button
            type="button"
            className="hamburguer"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto ? 'true' : 'false'}
            aria-controls="lista-menu"
            onClick={() => setAberto((valor) => !valor)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
