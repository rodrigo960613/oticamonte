import './CabecalhoSecao.css'

// Pequeno traço dourado que enfeita os títulos.
export function TracoDourado({ style }) {
  return <span className="traco-dourado" style={style} />
}

// Traço dourado + título (h2) + texto de apoio opcional.
export default function CabecalhoSecao({ titulo, children }) {
  return (
    <div className="cabecalho">
      <TracoDourado />
      <h2>{titulo}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}
