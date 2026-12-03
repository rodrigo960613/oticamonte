import Icone from '../Icone/Icone'
import './IconeAmpliar.css'

// Lupa que aparece sobre as fotos para mostrar que dá para ampliar.
export default function IconeAmpliar() {
  return (
    <span className="icone-ampliar" aria-hidden="true">
      <Icone nome="lupa" />
    </span>
  )
}
