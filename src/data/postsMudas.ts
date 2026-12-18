import type { Post } from "./tipos";

/** Mudas de horta — para trocar a foto, altere o campo "foto" e copie o arquivo para src/assets/fotos/ */
export const POSTS_MUDAS: Post[] = [
  {
    slug: "alface-em-vasos",
    titulo: "Alface em vasos: da muda à salada em 40 dias",
    categoria: "mudas",
    resumo:
      "Com um vaso de 20 cm, terra boa e meia-sombra, a alface vai da muda à salada em pouco mais de um mês. Veja o passo a passo que usamos na floricultura.",
    data: "2026-05-12",
    leitura: 4,
    foto: "alface.jpg",
    fotoAlt: "Mudas de alface verde-clara crescendo em um vaso de barro numa varanda",
    fotoLegenda: "Mudas de alface lisa, prontas para o transplante definitivo.",
    destaque: true,
    tags: ["Meia-sombra", "Vaso", "Ciclo curto", "Iniciante"],
    seguranca: { nivel: "segura", texto: "Folhas comestíveis e seguras para cães, gatos e crianças." },
    ficha: {
      luz: "Meia-sombra (sol da manhã)",
      rega: "Diária no calor; solo sempre úmido",
      espacamento: "25 cm entre plantas",
      plantio: "Ano todo em Itaúna; evite semanas de chuva forte",
      colheita: "35 a 45 dias após o transplante",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "A alface é a porta de entrada perfeita para quem está começando uma horta em casa: cresce rápido, ocupa pouco espaço e tolera muito bem o vaso. As variedades lisa, crespa e romana são todas de ciclo curto e se dão bem no calor.",
      },
      { tipo: "h2", texto: "Escolhendo o vaso e a terra" },
      {
        tipo: "p",
        texto: "Prefira vasos de 20 a 25 cm de profundidade com furos de drenagem: um vaso de 30 cm comporta três mudas. Use uma mistura com 60% de terra vegetal, 30% de composto orgânico e 10% de areia. A alface tem raízes curtas, então o que importa é terra solta e rica na superfície.",
      },
      { tipo: "h2", texto: "Luz e rega" },
      {
        tipo: "p",
        texto: "Em Itaúna, a alface agradece meia-sombra no verão: sol da manhã e proteção nas horas mais quentes da tarde. Mantenha o solo sempre úmido, sem encharcar. No auge do calor isso pode significar regar uma vez por dia, sempre pela manhã.",
      },
      { tipo: "h2", texto: "Da muda à colheita" },
      {
        tipo: "ul",
        itens: [
          "Transplante a muda quando ela tiver de 4 a 5 folhas verdadeiras.",
          "Enterre até a altura da primeira folha e pressione levemente a terra ao redor.",
          "Aos 35 dias, colha a planta inteira cortando na base, ou apenas as folhas externas: a planta continua produzindo.",
          "Replante a cada ciclo: a alface não rebrota bem depois que floresce.",
        ],
      },
      {
        tipo: "dica",
        texto: "Colha de manhã cedo, quando as folhas estão mais túrgidas e crocantes. À tarde, no calor, elas murcham.",
      },
    ],
  },
  {
    slug: "tomate-cereja-em-vasos",
    titulo: "Tomate cereja: sol, tutor e poda dos ladrões",
    categoria: "mudas",
    resumo:
      "Uma muda bem conduzida produz cachos por vários meses na estação quente. Os três segredos: sol pleno, tutor firme e remover os brotos ladrões.",
    data: "2026-04-28",
    leitura: 6,
    foto: "tomate-cereja.jpg",
    fotoAlt: "Muda de tomate cereja amarrada a uma estaca de bambu em uma horta elevada de madeira",
    fotoLegenda: "Muda de tomate cereja tutorada com bambu e fita de tecido.",
    tags: ["Sol pleno", "Vaso grande", "Tutoramento", "Frutos"],
    seguranca: {
      nivel: "atencao",
      texto: "Folhas e caules são tóxicos para cães e gatos. Cultive em locais elevados ou cercados, longe dos pets.",
    },
    ficha: {
      luz: "Sol pleno (6 horas ou mais)",
      rega: "2 a 3 vezes por semana, sempre na base",
      espacamento: "60 cm entre plantas",
      plantio: "Agosto a dezembro, ou fevereiro a março",
      colheita: "70 a 90 dias após o transplante",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "O tomate cereja é o mais generoso dos tomates para pequenos espaços. Em um vaso grande ou canteiro, uma única muda bem conduzida produz cachos por vários meses, e o sabor de um tomate amadurecido no pé não se compara ao de mercado.",
      },
      { tipo: "h2", texto: "Sol pleno e vaso grande" },
      {
        tipo: "p",
        texto: "Escolha o lugar mais ensolarado da casa, com pelo menos seis horas de sol direto. Use vasos de 40 cm ou mais, com mistura rica em composto. No transplante, enterre parte do caule: ele forma raízes extras e a planta fica bem mais firme.",
      },
      { tipo: "h2", texto: "Tutoramento e poda dos ladrões" },
      {
        tipo: "p",
        texto: "Prenda o caule principal a uma estaca de bambu com fita de tecido, deixando folga para o caule engrossar. Os brotos que nascem na axila das folhas, os famosos ladrões, devem ser removidos com os dedos quando tiverem cerca de 5 cm, para que a planta concentre energia nos frutos.",
      },
      { tipo: "h2", texto: "Rega e adubação" },
      {
        tipo: "ul",
        itens: [
          "Regue na base, sem molhar as folhas, para evitar manchas fúngicas.",
          "A cada 15 dias, acrescente composto orgânico ou húmus na superfície.",
          "Remova as folhas baixas que tocam o solo: são a porta de entrada de doenças.",
          "Em dias de calor forte, cubra o solo com palha para conservar a umidade.",
        ],
      },
      {
        tipo: "dica",
        texto: "Colha quando o fruto estiver totalmente colorido e soltar com uma leve torção. Nunca puxe para baixo: você pode rasgar o cacho.",
      },
    ],
  },
  {
    slug: "couve-manteiga-no-apartamento",
    titulo: "Couve-manteiga no apartamento: luz, vaso e colheita",
    categoria: "mudas",
    resumo:
      "Presença garantida na cozinha brasileira, a couve-manteiga cresce bem em vasos e aceita colheita de folhas por até seis meses.",
    data: "2026-04-10",
    leitura: 5,
    foto: "couve-manteiga.jpg",
    fotoAlt: "Mudas de couve-manteiga de folhas compridas e enrugadas em um vaso perto de uma janela",
    fotoLegenda: "Couve-manteiga em vaso de 30 cm, com sol de manhã e sombra à tarde.",
    tags: ["Meia-sombra", "Vaso", "Colheita de folhas", "Cozinha"],
    seguranca: { nivel: "segura", texto: "Folhas comestíveis e seguras para cães, gatos e crianças." },
    ficha: {
      luz: "Meia-sombra com sol da manhã",
      rega: "2 a 3 vezes por semana",
      espacamento: "40 cm entre plantas",
      plantio: "Março a agosto é o ideal; ano todo com sombra à tarde",
      colheita: "60 dias; folhas por até 6 meses",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "A couve-manteiga é uma das hortaliças mais fáceis de manter em apartamento. Bastante rústica, ela tolera meia-sombra melhor que a maioria das folhosas e responde muito bem à colheita de folhas externas, produzindo por meses.",
      },
      { tipo: "h2", texto: "Luz e vaso" },
      {
        tipo: "p",
        texto: "Escolha um vaso de 30 a 35 cm, com boa drenagem. Sol da manhã e sombra de tarde são o cenário ideal: em varandas com sol o dia inteiro, as folhas tendem a ficar mais duras e a planta floresce antes da hora.",
      },
      { tipo: "h2", texto: "Rega e adubação" },
      {
        tipo: "p",
        texto: "Mantenha o solo úmido, mas não encharcado. A cada 20 dias, misture ao solo um punhado de composto: a couve é voraz em nitrogênio, e é isso que dá folhas grandes e macias.",
      },
      { tipo: "h2", texto: "Colheita por folhas" },
      {
        tipo: "ul",
        itens: [
          "Comece a colher pelas folhas de baixo, deixando sempre o miolo intacto.",
          "Corte o talo rente ao caule principal com uma tesoura limpa.",
          "Quanto mais você colhe, mais a planta brota: colheitas semanais são bem-vindas.",
          "Quando a planta alongar e começar a florir, substitua a muda.",
        ],
      },
      {
        tipo: "dica",
        texto: "Folhas novas e claras no topo e folhas velhas amarelando embaixo indicam hora de adubar. Remova sempre as folhas amareladas.",
      },
    ],
  },
];
