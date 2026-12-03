import Icone from '../Icone/Icone'
import { LINKS, BLOCOS_MAPA } from '../../dados/site'
import './CartaoMapa.css'

// Mapa ilustrativo da rua da loja; o clique abre o Google Maps.
export default function CartaoMapa() {
  return (
    <a className="mapa" href={LINKS.maps} target="_blank" rel="noopener" aria-label="Abrir a Ótica Monte Messejana no Google Maps">
      <svg className="mapa-fundo" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="640" height="400" fill="#FFFFFF" />
        {BLOCOS_MAPA.map(([x, y, w, h, fill]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="12" fill={fill} />
        ))}
        <path d="M0 252H640" stroke="#F2E2A0" strokeWidth="2" />
        <text x="108" y="256" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="11.5" fontWeight="700" letterSpacing="1.6" fill="#6F6A5C">R. CORONEL JOÃO DE OLIVEIRA</text>
        <g transform="translate(468 256)">
          <ellipse cx="0" cy="3" rx="15" ry="5" fill="#000" opacity=".16" />
          <g className="alfinete">
            <path d="M0 0C0 0-27-28-27-50A27 27 0 0 1 27-50C27-28 0 0 0 0Z" fill="#DFAD10" stroke="#fff" strokeWidth="3.5" />
            <circle cx="0" cy="-50" r="9" fill="#fff" />
          </g>
        </g>
      </svg>
      <span className="etiqueta-endereco">
        <span className="icone-endereco"><Icone nome="local" /></span>
        <span><b>Rua Coronel João de Oliveira, 1030</b><small>Messejana · Fortaleza/CE</small></span>
      </span>
      <span className="mapa-aviso">Mapa ilustrativo</span>
      <span className="mapa-botao">Ver no Google Maps<Icone nome="seta" /></span>
      <span className="mapa-tela-cheia" aria-hidden="true"><Icone nome="telaCheia" /></span>
    </a>
  )
}
