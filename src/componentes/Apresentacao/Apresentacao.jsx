import Icone from '../Icone/Icone'
import Botao, { LinhaBotoes } from '../Botao/Botao'
import { LINKS, foto } from '../../dados/site'
import './Apresentacao.css'

// Primeira parte da página: título, botões e as duas fotos em arco.
export default function Apresentacao() {
  return (
    <section className="apresentacao">
      <div className="container">
        <div className="apresentacao-texto">
          <h1>Enxergue mais longe, <em>com estilo.</em></h1>
          <p>Óculos de grau, óculos de sol e lentes de contato com atendimento próximo. Peça seu orçamento pelo WhatsApp e receba em qualquer lugar do Brasil.</p>
          <LinhaBotoes>
            <Botao id="botao-pedir-orcamento" href={LINKS.orcamento} externo><Icone nome="whatsapp" />Pedir orçamento</Botao>
            <Botao variante="contorno" href="#modelos">Ver modelos</Botao>
          </LinhaBotoes>
          <span className="localizacao"><Icone nome="local" />Messejana, Fortaleza</span>
        </div>
        <div className="visual" role="img" aria-label="Óculos de grau e óculos de sol da Ótica Monte">
          <span className="sol" aria-hidden="true" />
          <div className="arco arco-1"><img src={foto('c11.jpg')} alt="Óculos de grau azul-petróleo" /></div>
          <div className="arco arco-2"><img src={foto('c17.jpg')} alt="Óculos de sol marrom redondo" /></div>
        </div>
      </div>
      <div className="container faixa-picos">
        <svg className="picos" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 58H260L330 14 372 40 430 6 500 58H760L830 22 880 44 940 10 1010 58H1200" />
          <path className="dourado" d="M404 18 430 6 456 22M914 22 940 10 966 26" />
        </svg>
      </div>
    </section>
  )
}
