# Ótica Monte (React + CSS + JavaScript)

Site de uma página da Ótica Monte, feito com React. Tudo está em português: nomes de pastas, componentes, funções e classes do CSS. Cada componente tem a sua pasta, com o arquivo `.jsx` e o arquivo `.css` ao lado.

## Como rodar

```bash
npm install
npm run dev      # abre o site para editar (http://localhost:5173)
npm run build    # gera a pasta dist/ pronta para publicar
npm run preview  # testa a pasta dist/
```

Precisa do Node 18 ou mais novo.

## Organização

```
src/
  principal.jsx       entrada do React
  Aplicativo.jsx      monta a página, na ordem das seções
  estilos/
    global.css        cores, fontes, base, .container e .secao
    aparecer.css      animação de aparecer ao rolar
  dados/site.js       telefones, links, fotos, perguntas e textos que se repetem
  contexto/           ContextoFotoAmpliada (abrir foto ampliada de qualquer lugar)
  ganchos/            useSecaoAtiva (menu) e useAparecerAoRolar (aparecer ao rolar)
  componentes/
    Menu/ Apresentacao/ Vantagens/ Modelos/ AbasModelos/ GradeModelos/
    FotoModelo/ FaixaNaoAchou/ LentesContato/ CartaoLente/
    DiagramaAstigmatismo/ Pagamentos/ Garantia/ PerguntasFrequentes/
    Pergunta/ Lojas/ CartaoInformacoes/ CartaoMapa/ FaixaLojaCentro/
    Rodape/ BotaoWhatsApp/ VoltarAoTopo/ FotoAmpliada/
    Botao/ CabecalhoSecao/ Icone/ SpriteIcones/ IconeAmpliar/
public/img/           fotos dos modelos, miniaturas e caixas das lentes
```

Cada pasta de componente tem `Nome.jsx` e `Nome.css`. Para mudar a aparência de uma parte, edite só o `.css` dela.

## Onde mudar o quê

- Telefones, links do WhatsApp, Instagram, mapa: `src/dados/site.js`
- Cores, fonte e tempo das animações (`--duracao-hover`): `src/estilos/global.css`
- Fotos dos modelos: coloque em `public/img/` e liste em `MODELOS`, em `src/dados/site.js`
- Perguntas frequentes: `PERGUNTAS`, em `src/dados/site.js`
- Textos das vantagens do início: `VANTAGENS`, em `src/componentes/Vantagens/Vantagens.jsx`

## Principais classes do CSS

`.container` (largura da página), `.secao` (espaço de cada seção), `.botao`, `.botao-dourado`, `.botao-contorno`, `.menu`, `.apresentacao`, `.vantagem`, `.grade-modelos`, `.cartao-lente`, `.pergunta`, `.rodape-grade`.
