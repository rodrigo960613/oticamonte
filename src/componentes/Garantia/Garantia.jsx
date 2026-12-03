import Icone from '../Icone/Icone'
import Botao, { LinhaBotoes } from '../Botao/Botao'
import { LINKS } from '../../dados/site'
import './Garantia.css'

export default function Garantia() {
  return (
    <section className="garantia" id="garantia">
      <div className="container">
        <div>
          <h2>Seu óculos precisa de cuidado?</h2>
          <p>Para garantia e reparos, fale direto com a nossa equipe.</p>
          <LinhaBotoes>
            <Botao href={LINKS.garantia} externo><Icone nome="whatsapp" />Garantia e reparos</Botao>
            <Botao variante="contorno" href={LINKS.orcamentos} externo><Icone nome="whatsapp" />Orçamentos</Botao>
          </LinhaBotoes>
        </div>
        <div className="envio">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" /><path d="m3 8 9 5 9-5M12 13v8" />
          </svg>
          <div>
            <b>Enviamos para todo o Brasil</b>
            <span>Nossa loja fica em Fortaleza, mas atendemos de onde você estiver.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
