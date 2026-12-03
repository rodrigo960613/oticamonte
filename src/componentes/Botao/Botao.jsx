import './Botao.css'

// Botão ou link com os dois estilos da marca: "dourado" (cheio) e "contorno" (só a borda).
// Use href para virar link; external abre em nova aba.
export default function Botao({ variante = 'dourado', tamanho, como: Etiqueta, href, externo, className = '', children, ...resto }) {
  const Componente = Etiqueta || (href ? 'a' : 'button')
  const classes = ['botao', `botao-${variante}`, tamanho === 'pequeno' && 'botao-pequeno', className].filter(Boolean).join(' ')
  const props = { className: classes, ...resto }
  if (href) props.href = href
  if (externo) { props.target = '_blank'; props.rel = 'noopener' }
  if (Componente === 'button' && !props.type) props.type = 'button'
  return <Componente {...props}>{children}</Componente>
}

// Linha que agrupa os botões de uma seção.
export function LinhaBotoes({ children, className = '' }) {
  return <div className={`linha-botoes ${className}`.trim()}>{children}</div>
}
