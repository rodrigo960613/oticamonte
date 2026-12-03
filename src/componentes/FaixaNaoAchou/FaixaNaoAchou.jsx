import Icone from '../Icone/Icone'
import Botao, { LinhaBotoes } from '../Botao/Botao'
import { LINKS } from '../../dados/site'
import './FaixaNaoAchou.css'

// Faixa dourada "Não achou seu modelo?".
export default function FaixaNaoAchou() {
  return (
    <div className="nao-achou" id="contato">
      <div>
        <h2>Não achou seu modelo?</h2>
        <p>A loja tem muito mais armações do que cabem aqui. Fale com a gente no WhatsApp, conte o que você procura e mostramos as opções.</p>
      </div>
      <LinhaBotoes>
        <Botao href={LINKS.naoAchei} externo><Icone nome="whatsapp" />Falar com a equipe</Botao>
        <Botao variante="contorno" href={LINKS.instagram} externo><Icone nome="instagram" />Ver no Instagram</Botao>
      </LinhaBotoes>
    </div>
  )
}
