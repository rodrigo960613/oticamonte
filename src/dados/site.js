// Dados fixos da Ótica Monte: contatos, links e fotos usados em vários componentes.
const caminhoBase = import.meta.env.BASE_URL

// Monta o caminho de uma foto que está em public/img/
export const foto = (nome) => `${caminhoBase}img/${nome}`

export const WHATS_ORCAMENTO = '5585988129365'
export const WHATS_GARANTIA = '5585999682724'

// Cria o link do WhatsApp com uma mensagem pronta (opcional).
export const linkWhats = (numero, texto) =>
  `https://wa.me/${numero}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`

export const LINKS = {
  orcamento: linkWhats(WHATS_ORCAMENTO, 'Olá! Vim pelo site e quero um orçamento.'),
  naoAchei: linkWhats(WHATS_ORCAMENTO, 'Olá! Não achei meu modelo no site. Pode me ajudar?'),
  duvida: linkWhats(WHATS_ORCAMENTO, 'Olá! Tenho uma dúvida.'),
  chamar: linkWhats(WHATS_ORCAMENTO, 'Olá! Vim pelo site.'),
  agendarCentro: linkWhats(WHATS_ORCAMENTO, 'Olá! Quero agendar um atendimento na loja Centro.'),
  garantia: linkWhats(WHATS_GARANTIA, 'Olá! Preciso de ajuda com garantia ou reparo.'),
  orcamentos: linkWhats(WHATS_ORCAMENTO, 'Olá! Quero um orçamento.'),
  solflex: linkWhats(WHATS_ORCAMENTO, 'Olá! Quero saber sobre a lente Solflex Toric.'),
  airOptix: linkWhats(WHATS_ORCAMENTO, 'Olá! Quero saber sobre a lente Air Optix Toric.'),
  numeroOrcamento: `https://wa.me/${WHATS_ORCAMENTO}`,
  numeroGarantia: `https://wa.me/${WHATS_GARANTIA}`,
  instagram: 'https://www.instagram.com/oticamonte/',
  maps: 'https://www.google.com/maps/search/?api=1&query=%C3%93tica+Monte+Messejana',
}

export const ITENS_MENU = [
  { id: 'topo', rotulo: 'Início' },
  { id: 'modelos', rotulo: 'Modelos' },
  { id: 'lentes', rotulo: 'Lentes de contato' },
  { id: 'pagamento', rotulo: 'Pagamento' },
  { id: 'garantia', rotulo: 'Garantia' },
  { id: 'perguntas', rotulo: 'Perguntas' },
  { id: 'localizacao', rotulo: 'Localização' },
]

export const LINKS_RODAPE = [
  { id: 'topo', rotulo: 'Início' },
  { id: 'modelos', rotulo: 'Modelos' },
  { id: 'lentes', rotulo: 'Lentes de contato' },
  { id: 'pagamento', rotulo: 'Pagamento' },
  { id: 'garantia', rotulo: 'Garantia e reparos' },
  { id: 'perguntas', rotulo: 'Perguntas frequentes' },
  { id: 'localizacao', rotulo: 'Localização' },
]

// Uma foto por modelo. "grande" é a foto para ampliar e "miniatura" a da grade.
const montarFotos = (ids) => ids.map((id) => ({ id, grande: foto(`${id}.jpg`), miniatura: foto(`${id}_s.jpg`) }))

export const MODELOS = {
  grau: {
    rotulo: 'Óculos de grau',
    fotos: montarFotos(['c0','c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12','c13','c15','c21','c23','c24','c26','c32','c33','c34','c36','c37','c38','c39','c43']),
  },
  sol: {
    rotulo: 'Óculos de sol',
    fotos: montarFotos(['c16','c17','c18','c19','c28','c29','c30','c44']),
  },
}

export const NOTAS_PAGAMENTO = [
  { titulo: 'Até 10x sem juros', texto: 'nos cartões de crédito.' },
  { titulo: 'Desconto no Pix ou espécie', texto: 'pagando à vista, o valor cai.' },
  { titulo: 'Carnê sem entrada', texto: 'mediante análise do CPF.' },
]

export const PERGUNTAS = [
  { pergunta: 'Vocês enviam para todo o Brasil?', resposta: 'Sim. Enviamos para todo o Brasil. Chame no WhatsApp de orçamentos, +55 85 98812-9365, e combine tudo com a nossa equipe.' },
  { pergunta: 'Quais são as formas de pagamento?', resposta: 'Aceitamos débito, crédito em até 10x sem juros, dinheiro em espécie, Pix com desconto e carnê sem entrada, mediante análise do CPF.' },
  { pergunta: 'Como peço um orçamento?', resposta: 'É só chamar no WhatsApp de orçamentos. Conte o que você procura e a equipe mostra as opções e os valores.' },
  { pergunta: 'Como funciona a garantia e os reparos?', resposta: 'Para garantia e reparos, fale direto com a nossa equipe no WhatsApp +55 85 99968-2724.' },
  { pergunta: 'Quais lentes de contato vocês têm?', resposta: 'Trabalhamos com as lentes tóricas Solflex Toric e Air Optix Toric, indicadas para quem tem astigmatismo. Lentes de contato precisam de receita e de adaptação com profissional de saúde ocular.' },
  { pergunta: 'Qual o horário da loja de Messejana?', resposta: 'De segunda a sexta, das 9h às 12h e das 14h às 17h. Aos sábados, das 9h às 13h.' },
  { pergunta: 'Onde fica a loja?', resposta: 'Rua Coronel João de Oliveira, 1030, Messejana, Fortaleza. A loja Centro atende por agendamento pelo WhatsApp.' },
]

export const LENTES = [
  {
    id: 'solflex',
    imagem: foto('solflex.webp'),
    nome: 'Solflex Toric',
    marca: 'LENTE TÓRICA · SOLÓTICA',
    textoAlt: 'Caixa da lente Solflex Toric',
    rotuloAmpliar: 'Ampliar: Caixa da lente Solflex Toric',
    pontos: [
      'Corrige o astigmatismo e, se for o seu caso, também miopia ou hipermetropia.',
      'Marcas de estabilização mantêm a lente no eixo certo enquanto você pisca e se move.',
      'Consulte a equipe sobre graus disponíveis e tempo de uso.',
    ],
    link: LINKS.solflex,
  },
  {
    id: 'air',
    imagem: foto('airoptix.webp'),
    nome: 'Air Optix Toric',
    marca: 'LENTE TÓRICA · ALCON',
    textoAlt: 'Caixa da lente Air Optix for Astigmatism',
    rotuloAmpliar: 'Ampliar: Caixa da lente Air Optix for Astigmatism',
    pontos: [
      'Lente de silicone-hidrogel para astigmatismo, com reposição mensal.',
      'Material que deixa o oxigênio passar até a córnea, para uso mais confortável.',
      'Design tórico estabilizado para visão firme ao longo do dia.',
    ],
    link: LINKS.airOptix,
  },
]

// Quarteirões do mapa ilustrativo (x, y, largura, altura, cor)
export const BLOCOS_MAPA = [
  [14, 14, 88, 98, '#EDE6D6'],
  [124, 14, 116, 98, '#E5DDCB'],
  [262, 14, 148, 98, '#EDE6D6'],
  [432, 14, 116, 98, '#EDE6D6'],
  [572, 14, 54, 98, '#E5DDCB'],
  [14, 134, 88, 98, '#E5DDCB'],
  [124, 134, 116, 98, '#F5EBC4'],
  [262, 134, 148, 98, '#F5EBC4'],
  [432, 134, 116, 98, '#E5DDCB'],
  [572, 134, 54, 98, '#F5EBC4'],
  [14, 272, 88, 114, '#EDE6D6'],
  [124, 272, 116, 114, '#EDE6D6'],
  [262, 272, 148, 114, '#E5DDCB'],
  [432, 272, 116, 114, '#EDE6D6'],
  [572, 272, 54, 114, '#EDE6D6'],
]
