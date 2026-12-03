import { useCallback, useMemo, useState } from 'react'
import SpriteIcones from './componentes/SpriteIcones/SpriteIcones'
import Menu from './componentes/Menu/Menu'
import Apresentacao from './componentes/Apresentacao/Apresentacao'
import Vantagens from './componentes/Vantagens/Vantagens'
import Modelos from './componentes/Modelos/Modelos'
import LentesContato from './componentes/LentesContato/LentesContato'
import Pagamentos from './componentes/Pagamentos/Pagamentos'
import Garantia from './componentes/Garantia/Garantia'
import PerguntasFrequentes from './componentes/PerguntasFrequentes/PerguntasFrequentes'
import Lojas from './componentes/Lojas/Lojas'
import Rodape from './componentes/Rodape/Rodape'
import VoltarAoTopo from './componentes/VoltarAoTopo/VoltarAoTopo'
import BotaoWhatsApp from './componentes/BotaoWhatsApp/BotaoWhatsApp'
import FotoAmpliada from './componentes/FotoAmpliada/FotoAmpliada'
import { ContextoFotoAmpliada } from './contexto/ContextoFotoAmpliada'
import useAparecerAoRolar from './ganchos/useAparecerAoRolar'

// Monta a página inteira, na ordem em que as seções aparecem.
export default function Aplicativo() {
  const [fotoAberta, setFotoAberta] = useState(null)
  const abrirFoto = useCallback((fotos, indice, quemAbriu) => setFotoAberta({ fotos, indice, quemAbriu }), [])
  const fecharFoto = useCallback(() => setFotoAberta(null), [])
  const contexto = useMemo(() => ({ abrirFoto }), [abrirFoto])
  useAparecerAoRolar()

  return (
    <ContextoFotoAmpliada.Provider value={contexto}>
      <SpriteIcones />
      <Menu />
      <main id="topo">
        <Apresentacao />
        <Vantagens />
        <Modelos />
        <LentesContato />
        <Pagamentos />
        <Garantia />
        <PerguntasFrequentes />
        <Lojas />
      </main>
      <Rodape />
      <VoltarAoTopo />
      <BotaoWhatsApp />
      <FotoAmpliada estado={fotoAberta} aoFechar={fecharFoto} />
    </ContextoFotoAmpliada.Provider>
  )
}
