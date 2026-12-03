import './AbasModelos.css'

// Abas "Óculos de grau" / "Óculos de sol".
export default function AbasModelos({ abas, ativa, aoMudar }) {
  return (
    <div className="abas" role="tablist" aria-label="Tipo de óculos">
      {abas.map((aba) => (
        <button
          key={aba.chave}
          className="aba"
          role="tab"
          id={`aba-${aba.chave}`}
          aria-selected={ativa === aba.chave ? 'true' : 'false'}
          aria-controls="galeria"
          onClick={() => aoMudar(aba.chave)}
        >
          {aba.rotulo}
        </button>
      ))}
    </div>
  )
}
