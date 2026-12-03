import CabecalhoSecao from '../CabecalhoSecao/CabecalhoSecao'
import CartaoInformacoes from '../CartaoInformacoes/CartaoInformacoes'
import CartaoMapa from '../CartaoMapa/CartaoMapa'
import FaixaLojaCentro from '../FaixaLojaCentro/FaixaLojaCentro'
import './Lojas.css'

export default function Lojas() {
  return (
    <section className="secao" id="localizacao">
      <div className="container">
        <CabecalhoSecao titulo="Onde nos encontrar" />
        <div className="lojas-grade">
          <CartaoInformacoes />
          <CartaoMapa />
        </div>
        <FaixaLojaCentro />
      </div>
    </section>
  )
}
