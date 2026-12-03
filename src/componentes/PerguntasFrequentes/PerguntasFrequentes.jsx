import { useState } from 'react'
import Icone from '../Icone/Icone'
import Botao from '../Botao/Botao'
import Pergunta from '../Pergunta/Pergunta'
import { TracoDourado } from '../CabecalhoSecao/CabecalhoSecao'
import { PERGUNTAS, LINKS } from '../../dados/site'
import './PerguntasFrequentes.css'

export default function PerguntasFrequentes() {
  // guarda quais perguntas estão abertas (a primeira começa aberta)
  const [abertas, setAbertas] = useState(() => new Set([0]))
  const alternar = (i) => setAbertas((anteriores) => {
    const novas = new Set(anteriores)
    if (novas.has(i)) novas.delete(i); else novas.add(i)
    return novas
  })

  return (
    <section className="secao" id="perguntas">
      <div className="container perguntas">
        <div className="perguntas-cabecalho">
          <TracoDourado style={{ marginBottom: 0 }} />
          <h2>Perguntas frequentes</h2>
          <p>Não encontrou o que procurava? Chame a gente no WhatsApp.</p>
          <Botao href={LINKS.duvida} externo><Icone nome="whatsapp" />Tirar uma dúvida</Botao>
        </div>
        <div className="perguntas-lista">
          {PERGUNTAS.map((item, i) => (
            <Pergunta key={item.pergunta} indice={i} pergunta={item.pergunta} resposta={item.resposta} aberta={abertas.has(i)} aoAlternar={() => alternar(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
