import CabecalhoSecao from '../CabecalhoSecao/CabecalhoSecao'
import { NOTAS_PAGAMENTO } from '../../dados/site'
import './Pagamentos.css'

const PROPS_ICONE = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }

// Formas de pagamento com o desenho (SVG) de cada uma.
const FORMAS = [
  { rotulo: 'Débito ou crédito', icone: <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20M6 15h4" /></> },
  { rotulo: 'Dinheiro em espécie', icone: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 9v.01M18 15v.01" /></> },
  {
    rotulo: 'Pix',
    icone: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.6" /><rect x="14" y="3" width="7" height="7" rx="1.6" /><rect x="3" y="14" width="7" height="7" rx="1.6" />
        <g fill="currentColor" stroke="none">
          <rect x="5.4" y="5.4" width="2.2" height="2.2" rx=".5" /><rect x="16.4" y="5.4" width="2.2" height="2.2" rx=".5" /><rect x="5.4" y="16.4" width="2.2" height="2.2" rx=".5" />
          <rect x="14" y="14" width="3" height="3" rx=".7" /><rect x="18.5" y="14" width="2.5" height="2.5" rx=".6" /><rect x="14" y="18.5" width="2.5" height="2.5" rx=".6" /><rect x="18" y="18" width="3" height="3" rx=".7" />
        </g>
      </>
    ),
  },
  { rotulo: 'Carnê', icone: <path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3M7 8v8M10 8v8M13 8v8M16 8v8M18 8v8" /> },
]

export default function Pagamentos() {
  return (
    <section className="secao" id="pagamento">
      <div className="container">
        <CabecalhoSecao titulo="Formas de pagamento" />
        <div className="pagamentos">
          {FORMAS.map((forma) => (
            <div className="forma-pagamento" key={forma.rotulo}>
              <svg {...PROPS_ICONE} aria-hidden="true">{forma.icone}</svg>{forma.rotulo}
            </div>
          ))}
        </div>
        <div className="regras">
          {NOTAS_PAGAMENTO.map((nota) => (
            <div className="regra" key={nota.titulo}><b>{nota.titulo}</b>{nota.texto}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
