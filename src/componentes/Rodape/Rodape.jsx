// Rodapé: marca, links, contatos, endereço e horário.
import Icone from '../Icone/Icone'
import { LINKS_RODAPE, LINKS } from '../../dados/site'
import './Rodape.css'

export default function Rodape() {
  return (
    <footer>
      <div className="container">
        <div className="rodape-grade">
          <div className="rodape-marca">
            <Icone nome="logo" className="logo" viewBox="0 0 240 106" aria-hidden="false" aria-label="Ótica Monte" />
            <p>Óculos de grau, óculos de sol e lentes de contato em Messejana, Fortaleza. Enviamos para todo o Brasil.</p>
            <a className="rodape-instagram" href={LINKS.instagram} target="_blank" rel="noopener">
              <span><Icone nome="instagram" /></span>@oticamonte
            </a>
          </div>
          <nav className="rodape-coluna" aria-label="Rodapé">
            <h4>Navegue</h4>
            {LINKS_RODAPE.map((link) => <a key={link.id} href={`#${link.id}`}>{link.rotulo}</a>)}
          </nav>
          <div className="rodape-coluna">
            <h4>Atendimento</h4>
            <a href={LINKS.numeroOrcamento} target="_blank" rel="noopener"><small>Orçamentos</small>+55 85 98812-9365</a>
            <a href={LINKS.numeroGarantia} target="_blank" rel="noopener"><small>Garantia e reparos</small>+55 85 99968-2724</a>
          </div>
          <div className="rodape-coluna">
            <h4>Loja Messejana</h4>
            <p>Rua Coronel João de Oliveira, 1030<br />Messejana, Fortaleza/CE</p>
            <p>Seg a sex, 9h às 12h e 14h às 17h<br />Sáb, 9h às 13h</p>
          </div>
        </div>
        <div className="rodape-base"><span>© 2026 Ótica Monte. Todos os direitos reservados.</span></div>
      </div>
    </footer>
  )
}
