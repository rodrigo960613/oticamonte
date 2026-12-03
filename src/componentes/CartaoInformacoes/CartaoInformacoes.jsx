import Icone from '../Icone/Icone'
import Botao, { LinhaBotoes } from '../Botao/Botao'
import { LINKS } from '../../dados/site'
import './CartaoInformacoes.css'

// Uma linha do cartão: ícone + título + valor. Se tiver href, vira link.
function Linha({ icone, rotulo, children, href }) {
  const conteudo = (
    <>
      <span className="icone-info"><Icone nome={icone} /></span>
      <div><span className="rotulo">{rotulo}</span><span className="valor">{children}</span></div>
    </>
  )
  return href
    ? <a className="linha-info" href={href} target="_blank" rel="noopener">{conteudo}</a>
    : <div className="linha-info">{conteudo}</div>
}

// Cartão com horário, WhatsApp, Instagram e botões de rota.
export default function CartaoInformacoes() {
  return (
    <div className="informacoes">
      <Linha icone="relogio" rotulo="Horário de funcionamento">
        Seg a Sex, 9h às 12h e 14h às 17h<br />Sáb, 9h às 13h
      </Linha>
      <Linha icone="whatsapp" rotulo="WhatsApp" href={LINKS.chamar}>+55 85 98812-9365</Linha>
      <Linha icone="instagram" rotulo="Instagram" href={LINKS.instagram}>@oticamonte</Linha>
      <LinhaBotoes>
        <Botao href={LINKS.maps} externo>Traçar rota</Botao>
        <Botao variante="contorno" href={LINKS.chamar} externo><Icone nome="whatsapp" />Chamar</Botao>
      </LinhaBotoes>
    </div>
  )
}
