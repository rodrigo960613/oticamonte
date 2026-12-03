import CabecalhoSecao from '../CabecalhoSecao/CabecalhoSecao'
import CartaoLente from '../CartaoLente/CartaoLente'
import DiagramaAstigmatismo from '../DiagramaAstigmatismo/DiagramaAstigmatismo'
import { LENTES } from '../../dados/site'
import './LentesContato.css'

export default function LentesContato() {
  return (
    <section className="secao" id="lentes">
      <div className="container">
        <CabecalhoSecao titulo="Lentes de contato para astigmatismo">
          Trabalhamos com duas lentes tóricas, feitas para quem tem astigmatismo, com ou sem miopia ou hipermetropia.
        </CabecalhoSecao>
        <p className="aviso">Lentes de contato precisam de receita e de adaptação com profissional de saúde ocular.</p>
        <div className="lentes-lista">
          {LENTES.map((lente) => <CartaoLente key={lente.id} lente={lente} />)}
        </div>
        <DiagramaAstigmatismo />
      </div>
    </section>
  )
}
