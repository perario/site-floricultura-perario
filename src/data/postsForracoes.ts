import type { Post } from "./tipos";

/** Forrações — para trocar a foto, altere o campo "foto" e copie o arquivo para src/assets/fotos/ */
export const POSTS_FORRACOES: Post[] = [
  {
    slug: "tapete-ingles-forracao-para-sombra",
    titulo: "Tapete-inglês: forração verde para cantos de sombra",
    categoria: "forracoes",
    resumo:
      "Folhas minúsculas e verde-claras formam um tapete denso em cantos úmidos e sombreados, justamente onde a grama não vinga.",
    data: "2026-03-22",
    leitura: 4,
    foto: "tapete-ingles.jpg",
    fotoAlt: "Tapete de folhas minúsculas e arredondadas da soleirolia cobrindo o solo em um canteiro sombreado",
    fotoLegenda: "Soleirolia, ou tapete-inglês, fechando o canteiro em cerca de dois meses.",
    tags: ["Sombra", "Umidade", "Cobertura do solo", "Ornamental"],
    seguranca: { nivel: "segura", texto: "Não tóxica para cães, gatos e crianças." },
    ficha: {
      luz: "Sombra ou meia-sombra",
      rega: "2 a 3 vezes por semana; solo sempre úmido",
      espacamento: "15 a 20 cm entre mudas",
      plantio: "Ano todo; melhor no outono e na primavera",
      colheita: "Ornamental: aparar quando invadir o canteiro",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "Quando o assunto é forração para sombra, poucas plantas fazem o trabalho da soleirolia, conhecida aqui como tapete-inglês. Suas folhas de poucos milímetros formam uma superfície macia e uniforme, em um verde-claro que ilumina os cantos mais escuros do jardim.",
      },
      { tipo: "h2", texto: "Onde plantar" },
      {
        tipo: "p",
        texto: "Ela ama umidade e sombra: a base de árvores, o pé de muros e canteiros próximos a fontes são os lugares perfeitos. Sol direto no verão queima as folhas em poucas horas. Não é planta para pisoteio: use para bordar caminhos, nunca para cobri-los.",
      },
      { tipo: "h2", texto: "Plantio em tapete" },
      {
        tipo: "p",
        texto: "Prepare o solo revolvendo os primeiros 10 cm e misturando composto. Distribua as mudas em padrão triangular, com 15 a 20 cm entre elas, e regue bem. Em dois meses, as moitas se encontram e fecham o tapete.",
      },
      { tipo: "h2", texto: "Cuidados" },
      {
        tipo: "ul",
        itens: [
          "Nunca deixe o solo secar por completo: folhas murchas raramente se recuperam.",
          "No calor, regue de manhã e, se possível, borrife as folhas no fim da tarde.",
          "Apare as bordas com uma tesoura para conter o avanço sobre o caminho.",
          "Se o tapete falhar em algum ponto, preencha com pequenas porções de mudas.",
        ],
      },
      {
        tipo: "dica",
        texto: "Pedaços de 5 cm dessas mudas, enterrados e mantidos úmidos, criam raízes em uma semana. Uma bandeja rende o dobro de tapete.",
      },
    ],
  },
  {
    slug: "liriope-e-barba-de-serpente",
    titulo: "Liriope e barba-de-serpente: bordas sem manutenção",
    categoria: "forracoes",
    resumo:
      "Folhas em fita, flores em espigas e quase zero manutenção: as forrações mais confiáveis para bordar canteiros sob árvores e ao longo de muros.",
    data: "2026-03-05",
    leitura: 5,
    foto: "liriope.jpg",
    fotoAlt: "Touceiras de liriope com folhas finas e espigas de flores violeta margeando um caminho de pedra",
    fotoLegenda: "Liriope muscari em floração no fim do verão.",
    tags: ["Meia-sombra", "Baixa manutenção", "Bordas", "Flores"],
    seguranca: { nivel: "segura", texto: "Não tóxica para cães e gatos." },
    ficha: {
      luz: "Meia-sombra (tolera sol suave)",
      rega: "1 a 2 vezes por semana após estabelecida",
      espacamento: "25 cm entre mudas",
      plantio: "Ano todo",
      colheita: "Ornamental: poda de renovação no fim do inverno",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "Para quem quer um jardim bonito sem trabalhar muito, o liriope e a barba-de-serpente são as forrações mais confiáveis que existem. Formam touceiras densas de folhas em fita, cobrem o solo, florescem e praticamente não adoecem.",
      },
      { tipo: "h2", texto: "Liriope ou barba-de-serpente?" },
      {
        tipo: "p",
        texto: "São parentes próximas e o cultivo é o mesmo. O liriope é maior, com espigas violeta acima das folhas no fim do verão. A barba-de-serpente é mais baixa, com flores discretas entre as folhas, e a variedade de folhas roxas cria um contraste lindo com folhagens claras.",
      },
      { tipo: "h2", texto: "Plantio em bordas" },
      {
        tipo: "p",
        texto: "Plante as mudas a 25 cm de distância, em valas com composto, ao longo de muros, sob árvores ou separando canteiros da grama. Regue bem no primeiro mês; depois, as touceiras aguentam bem períodos secos.",
      },
      { tipo: "h2", texto: "Manutenção mínima" },
      {
        tipo: "ul",
        itens: [
          "No fim do inverno, corte as folhas a 5 cm do chão para renovar a touceira.",
          "Divida touceiras muito grandes a cada 3 ou 4 anos para rejuvenescer e multiplicar mudas.",
          "Remova folhas amareladas puxando com a mão, rente à base.",
          "Adube uma vez por ano, logo depois da poda de renovação.",
        ],
      },
      {
        tipo: "dica",
        texto: "Bordas de liriope junto à grama impedem que ela invada o canteiro, e economizam horas de acabamento.",
      },
    ],
  },
  {
    slug: "onze-horas-e-gazania-cor-no-sol",
    titulo: "Onze-horas e gazânia: cor plena onde o sol aperta",
    categoria: "forracoes",
    resumo:
      "Para áreas de sol intenso, essas duas flores formam um tapete colorido e resistente à seca, ideais para calçadas e canteiros de frente.",
    data: "2026-02-14",
    leitura: 4,
    foto: "onze-horas.jpg",
    fotoAlt: "Flores de onze-horas em tons de laranja, amarelo e magenta cobrindo um canteiro ensolarado",
    fotoLegenda: "Onze-horas abertas no sol da manhã.",
    tags: ["Sol pleno", "Resistente à seca", "Flores", "Calçadas"],
    seguranca: {
      nivel: "atencao",
      texto: "A onze-horas pode causar irritação estomacal em cães e gatos se for ingerida. Prefira canteiros elevados ou afastados de pets curiosos.",
    },
    ficha: {
      luz: "Sol pleno",
      rega: "1 a 2 vezes por semana; tolera seca",
      espacamento: "30 cm entre mudas",
      plantio: "Primavera e verão",
      colheita: "Ornamental: floração da primavera ao outono",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "Canteiro com sol o dia inteiro, chão quente e pouca água? Esse é o território da onze-horas e da gazânia. Juntas, formam um tapete de flores que abre no sol da manhã e fecha ao entardecer.",
      },
      { tipo: "h2", texto: "Sol pleno, solo leve" },
      {
        tipo: "p",
        texto: "As duas precisam de pelo menos seis horas de sol e odeiam solo encharcado. Melhore canteiros pesados com areia e composto; em vasos, use uma camada de drenagem generosa.",
      },
      { tipo: "h2", texto: "Plantio" },
      {
        tipo: "p",
        texto: "Distribua as mudas a 30 cm, alternando espécies e cores. Regue diariamente na primeira semana; depois, duas regas semanais bastam. A onze-horas, de folhas suculentas, aguenta vários dias sem água.",
      },
      { tipo: "h2", texto: "Poda e flores" },
      {
        tipo: "ul",
        itens: [
          "Retire as flores murchas semanalmente para estimular novas floradas.",
          "Corte a gazânia pela metade no fim do verão para renovar a touceira.",
          "A onze-horas se ressêmeia sozinha: deixe algumas flores virarem sementes.",
          "Adube a cada mês com composto; evite adubos muito ricos em nitrogênio, que dão folhas e poucas flores.",
        ],
      },
      {
        tipo: "dica",
        texto: "As flores só abrem no sol. Plante onde você passa de manhã: é quando o canteiro está no seu melhor.",
      },
    ],
  },
];
