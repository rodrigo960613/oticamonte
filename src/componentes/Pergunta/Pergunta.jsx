import './Pergunta.css'

// Uma pergunta que abre e fecha.
export default function Pergunta({ indice, pergunta, resposta, aberta, aoAlternar }) {
  return (
    <div className={`pergunta${aberta ? ' aberto' : ''}`}>
      <h3>
        <button type="button" className="pergunta-botao" id={`pergunta-${indice}`} aria-expanded={aberta ? 'true' : 'false'} aria-controls={`resposta-${indice}`} onClick={aoAlternar}>
          <span>{pergunta}</span>
          <span className="indicador" aria-hidden="true" />
        </button>
      </h3>
      <div className="pergunta-resposta" id={`resposta-${indice}`} role="region" aria-labelledby={`pergunta-${indice}`}>
        <div><p>{resposta}</p></div>
      </div>
    </div>
  )
}
