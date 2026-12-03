import { createContext, useContext } from 'react'

// Permite que qualquer componente abra a foto ampliada:
// abrirFoto(listaDeFotos, posicao, elementoQueAbriu)
export const ContextoFotoAmpliada = createContext({ abrirFoto: () => {} })
export const useFotoAmpliada = () => useContext(ContextoFotoAmpliada)
