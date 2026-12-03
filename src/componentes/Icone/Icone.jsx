// Chama um símbolo do <SpriteIcones />. Ex.: <Icone nome="whatsapp" />
export default function Icone({ nome, className, viewBox, ...resto }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" {...resto}>
      <use href={`#${nome}`} />
    </svg>
  )
}
