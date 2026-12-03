import Icone from '../Icone/Icone'
import Botao from '../Botao/Botao'
import { LINKS } from '../../dados/site'
import './FaixaLojaCentro.css'

// Aviso da loja Centro, que atende só por agendamento.
export default function FaixaLojaCentro() {
  return (
    <div className="loja-centro">
      <p><b>Loja Centro</b> · Atendemos por agendamento. Chame no WhatsApp para combinar o horário.</p>
      <Botao variante="contorno" tamanho="pequeno" href={LINKS.agendarCentro} externo><Icone nome="whatsapp" />Agendar atendimento</Botao>
    </div>
  )
}
