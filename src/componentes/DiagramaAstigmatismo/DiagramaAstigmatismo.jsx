import './DiagramaAstigmatismo.css'

// Explicação visual: córnea redonda x córnea com astigmatismo.
export default function DiagramaAstigmatismo() {
  return (
    <div className="como-funciona">
      <svg viewBox="0 0 260 140" aria-hidden="true">
        <g fill="none" stroke="#1F2A3C" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="62" cy="55" r="42" fill="#FBF6E4" />
          <circle cx="62" cy="55" r="22" stroke="#DFAD10" strokeWidth="2.4" />
          <path d="M62 55 62 20M62 55 62 90M62 55 27 55M62 55 97 55" strokeDasharray="2 5" />
          <ellipse cx="198" cy="55" rx="46" ry="34" fill="#FBF6E4" />
          <ellipse cx="198" cy="55" rx="25" ry="15" stroke="#DFAD10" strokeWidth="2.4" />
          <path d="M198 55 198 21M198 55 198 89M198 55 152 55M198 55 244 55" strokeDasharray="2 5" />
        </g>
        <circle cx="62" cy="55" r="4" fill="#1F2A3C" />
        <circle cx="198" cy="55" r="4" fill="#1F2A3C" />
        <text x="62" y="124" textAnchor="middle" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="13">sem astigmatismo</text>
        <text x="198" y="124" textAnchor="middle" fontFamily="Plus Jakarta Sans,sans-serif" fontSize="13">com astigmatismo</text>
      </svg>
      <div>
        <h3>Para que serve uma lente tórica</h3>
        <p>No astigmatismo, a córnea tem curvaturas diferentes em cada direção, e a imagem fica borrada ou distorcida. A lente tórica tem uma curvatura diferente em cada direção para compensar essa diferença, e por isso precisa ficar sempre na mesma posição no olho.</p>
      </div>
    </div>
  )
}
