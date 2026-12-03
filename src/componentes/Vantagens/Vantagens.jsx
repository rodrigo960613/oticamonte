import './Vantagens.css'

const PROPS_ICONE = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }

// Os quatro diferenciais da loja. Para mudar um texto, edite aqui.
const VANTAGENS = [
  { titulo: 'Orçamento no WhatsApp', texto: 'Mande a mensagem e receba o valor sem sair de casa.', icone: <path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.6A8 8 0 1 1 21 12Z" /> },
  { titulo: 'Enviamos para todo o Brasil', texto: 'Seu pedido chega onde você estiver.', icone: <><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" /><path d="m3 8 9 5 9-5M12 13v8" /></> },
  { titulo: 'Até 10x sem juros', texto: 'Nos cartões de crédito. Pix e espécie têm desconto.', icone: <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M2 10h20" /></> },
  { titulo: 'Garantia e reparos', texto: 'Canal exclusivo no WhatsApp para cuidar do seu óculos.', icone: <><path d="M12 3 4 6v6c0 4.5 3.2 7.8 8 9 4.8-1.2 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></> },
]

export default function Vantagens() {
  return (
    <section className="container" aria-label="Vantagens">
      <div className="vantagens">
        {VANTAGENS.map((v) => (
          <div className="vantagem" key={v.titulo}>
            <div className="icone"><svg {...PROPS_ICONE}>{v.icone}</svg></div>
            <b>{v.titulo}</b>
            <span>{v.texto}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
