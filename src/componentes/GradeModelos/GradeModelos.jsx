import FotoModelo from '../FotoModelo/FotoModelo'
import './GradeModelos.css'

// Grade de fotos: 4 colunas no computador, 3 no tablet e 2 no celular.
// "quantidade" = quantas fotos mostrar; "novasAPartirDe" = a partir de qual foto a animação de entrada roda.
export default function GradeModelos({ fotos, rotulo, quantidade, novasAPartirDe, aoAbrir }) {
  return (
    <div className="grade-modelos" id="galeria" role="tabpanel" aria-label="Galeria de modelos">
      {fotos.slice(0, quantidade).map((modelo, i) => (
        <FotoModelo
          key={`${rotulo}-${modelo.id}`}
          modelo={modelo}
          textoAlt={`${rotulo}, modelo ${i + 1}`}
          nova={novasAPartirDe !== null && i >= novasAPartirDe}
          atraso={Math.min((i - (novasAPartirDe || 0)) * 0.05, 0.5)}
          aoAbrir={(el) => aoAbrir(i, el)}
        />
      ))}
    </div>
  )
}
