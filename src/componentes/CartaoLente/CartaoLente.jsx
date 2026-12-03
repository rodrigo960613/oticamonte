import Icone from '../Icone/Icone'
import Botao from '../Botao/Botao'
import IconeAmpliar from '../IconeAmpliar/IconeAmpliar'
import { useFotoAmpliada } from '../../contexto/ContextoFotoAmpliada'
import './CartaoLente.css'

// Cartão de uma lente de contato: foto da caixa, pontos principais e botão do WhatsApp.
export default function CartaoLente({ lente }) {
  const { abrirFoto } = useFotoAmpliada()
  return (
    <article className="cartao-lente">
      <div className="imagem-lente">
        <button
          type="button"
          className="botao-ampliar"
          aria-label={lente.rotuloAmpliar}
          onClick={(e) => abrirFoto([{ foto: lente.imagem, textoAlt: lente.textoAlt }], 0, e.currentTarget)}
        >
          <img src={lente.imagem} alt={lente.textoAlt} loading="lazy" />
          <IconeAmpliar />
        </button>
      </div>
      <small>{lente.marca}</small>
      <h3>{lente.nome}</h3>
      <ul>
        {lente.pontos.map((ponto) => <li key={ponto}>{ponto}</li>)}
      </ul>
      <Botao tamanho="pequeno" style={{ alignSelf: 'flex-start' }} href={lente.link} externo>
        <Icone nome="whatsapp" />Perguntar sobre esta lente
      </Botao>
    </article>
  )
}
