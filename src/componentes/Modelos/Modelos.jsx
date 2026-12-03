import { useState } from 'react'
import CabecalhoSecao from '../CabecalhoSecao/CabecalhoSecao'
import AbasModelos from '../AbasModelos/AbasModelos'
import GradeModelos from '../GradeModelos/GradeModelos'
import FaixaNaoAchou from '../FaixaNaoAchou/FaixaNaoAchou'
import Botao from '../Botao/Botao'
import { useFotoAmpliada } from '../../contexto/ContextoFotoAmpliada'
import { MODELOS } from '../../dados/site'
import './Modelos.css'

// Quantas fotos aparecem antes de clicar em "Ver mais modelos".
const QUANTIDADE_INICIAL = 12
const ABAS = Object.keys(MODELOS).map((chave) => ({ chave, rotulo: MODELOS[chave].rotulo }))

export default function Modelos() {
  const { abrirFoto } = useFotoAmpliada()
  const [abaAtiva, setAbaAtiva] = useState('grau')
  const [expandido, setExpandido] = useState(false)
  const [acabouDeExpandir, setAcabouDeExpandir] = useState(false)
  const grupo = MODELOS[abaAtiva]
  const podeExpandir = grupo.fotos.length > QUANTIDADE_INICIAL

  const mudarAba = (chave) => {
    if (chave === abaAtiva) return
    setAbaAtiva(chave); setExpandido(false); setAcabouDeExpandir(false)
  }

  // "Ver mais modelos" / "Ver menos"
  const alternar = () => {
    if (!expandido) {
      setExpandido(true); setAcabouDeExpandir(true)
    } else {
      setExpandido(false); setAcabouDeExpandir(false)
      const grade = document.getElementById('galeria')
      if (grade) window.scrollTo({ top: Math.max(0, grade.getBoundingClientRect().top + window.pageYOffset - 90), behavior: 'smooth' })
    }
  }

  const abrir = (indice, quemAbriu) => abrirFoto(
    grupo.fotos.map((m, n) => ({ foto: m.grande, textoAlt: `${grupo.rotulo}, modelo ${n + 1}` })),
    indice,
    quemAbriu,
  )

  return (
    <section className="secao" id="modelos">
      <div className="container">
        <CabecalhoSecao titulo="Modelos para cada rosto">
          Alguns dos modelos que estão na loja agora. Toque em uma foto para ampliar.
        </CabecalhoSecao>
        <AbasModelos abas={ABAS} ativa={abaAtiva} aoMudar={mudarAba} />
        <GradeModelos
          fotos={grupo.fotos}
          rotulo={grupo.rotulo}
          quantidade={expandido ? grupo.fotos.length : QUANTIDADE_INICIAL}
          novasAPartirDe={acabouDeExpandir ? QUANTIDADE_INICIAL : null}
          aoAbrir={abrir}
        />
        {podeExpandir && (
          <div className="ver-mais">
            <Botao variante="contorno" onClick={alternar} aria-expanded={expandido ? 'true' : 'false'}>
              {expandido ? 'Ver menos' : 'Ver mais modelos'}
            </Botao>
          </div>
        )}
        <FaixaNaoAchou />
      </div>
    </section>
  )
}
