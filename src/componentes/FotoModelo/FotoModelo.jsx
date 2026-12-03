import IconeAmpliar from '../IconeAmpliar/IconeAmpliar'
import './FotoModelo.css'

// Uma foto da grade. Ao clicar, abre a foto ampliada.
export default function FotoModelo({ modelo, textoAlt, nova, atraso, aoAbrir }) {
  return (
    <button
      type="button"
      className={`foto-modelo${nova ? ' nova' : ''}`}
      aria-label={`Ampliar: ${textoAlt}`}
      style={nova ? { animationDelay: `${atraso}s` } : undefined}
      onClick={(e) => aoAbrir(e.currentTarget)}
    >
      <img alt={textoAlt} loading="lazy" decoding="async" src={modelo.miniatura} />
      <IconeAmpliar />
    </button>
  )
}
