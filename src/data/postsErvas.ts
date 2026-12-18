import type { Post } from "./tipos";

/** Ervas aromáticas — para trocar a foto, altere o campo "foto" e copie o arquivo para src/assets/fotos/ */
export const POSTS_ERVAS: Post[] = [
  {
    slug: "manjericao-folhas-macias-o-ano-todo",
    titulo: "Manjericão: o segredo está em nunca deixá-lo florescer",
    categoria: "ervas",
    resumo:
      "Um manjericão folhudo e macio depende de uma coisa só: poda constante. Aprenda a poda de renovação e a colheita certa.",
    data: "2026-01-30",
    leitura: 4,
    foto: "manjericao.jpg",
    fotoAlt: "Folhas de manjericão frescas com gotas de água em um vaso de barro ao sol",
    fotoLegenda: "Manjericão italiano depois da poda de renovação.",
    tags: ["Sol pleno", "Vaso", "Culinária", "Poda"],
    seguranca: { nivel: "segura", texto: "Folhas comestíveis e seguras para pets e crianças." },
    ficha: {
      luz: "Sol pleno, com proteção na hora mais quente",
      rega: "Diária no verão; solo úmido sem encharcar",
      espacamento: "25 cm entre plantas",
      plantio: "Ano todo; melhor na primavera",
      colheita: "30 a 40 dias; colha toda semana",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "O manjericão é a erva mais plantada e a mais perdida. O motivo é quase sempre o mesmo: a planta floresce, as folhas ficam pequenas e duras, e ela morre. A boa notícia é que basta podar certo para ter folhas macias durante meses.",
      },
      { tipo: "h2", texto: "Luz e solo" },
      {
        tipo: "p",
        texto: "Sol pleno, pelo menos cinco horas, com alguma proteção no pico do calor do verão. Em vaso, use 30 cm de profundidade e terra leve com composto. O manjericão não gosta de solo encharcado: regue quando o topo da terra estiver seco.",
      },
      { tipo: "h2", texto: "A poda que multiplica folhas" },
      {
        tipo: "p",
        texto: "Sempre corte um dedo acima de um par de folhas: de cada axila saem dois ramos novos. Faça isso desde a muda e, em poucas semanas, você terá uma planta arbustiva em vez de um talo fino.",
      },
      { tipo: "h2", texto: "Rega e adubação" },
      {
        tipo: "ul",
        itens: [
          "Regue pela manhã, na base, sem molhar as folhas.",
          "A cada 15 dias, adube com composto ou húmus.",
          "Corte a flor assim que aparecer: ela é o sinal de fim de ciclo.",
          "No frio, leve o vaso para um local protegido: abaixo de 12 °C o manjericão para de crescer.",
        ],
      },
      {
        tipo: "dica",
        texto: "Estacas de 10 cm, sem as folhas de baixo, criam raízes em água em cerca de uma semana. Uma planta vira dez.",
      },
    ],
  },
  {
    slug: "alecrim-e-tomilho-ervas-mediterraneas",
    titulo: "Alecrim e tomilho: sol, solo pobre e pouca água",
    categoria: "ervas",
    resumo:
      "Ervas mediterrâneas que gostam de sol, solo pobre e pouca água. O erro número um de quem as perde é regar demais.",
    data: "2026-01-12",
    leitura: 5,
    foto: "alecrim-tomilho.jpg",
    fotoAlt: "Ramos de alecrim e tomilho em dois vasos de barro sobre um parapeito de pedra ao sol",
    fotoLegenda: "Alecrim e tomilho cultivados em vasos separados, em solo bem drenado.",
    tags: ["Sol pleno", "Solo drenado", "Culinária", "Vaso"],
    seguranca: { nivel: "segura", texto: "Não tóxicas para cães e gatos em quantidades culinárias." },
    ficha: {
      luz: "Sol pleno",
      rega: "1 a 2 vezes por semana; espere o solo secar",
      espacamento: "30 a 40 cm entre plantas",
      plantio: "Ano todo; a primavera é ideal",
      colheita: "Contínua, a partir de 60 dias",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "Alecrim e tomilho são ervas de clima mediterrâneo: sol intenso, solo pobre e bem drenado, pouca chuva. Em Itaúna, o sol não falta no verão; o que costuma matá-las é o excesso de água e de adubo. São plantas que retribuem o cuidado mínimo com aroma intenso.",
      },
      { tipo: "h2", texto: "Solo leve e drenado" },
      {
        tipo: "p",
        texto: "Em vaso, misture partes iguais de terra vegetal, areia grossa e composto, com uma camada de argila expandida no fundo. No canteiro, faça um monte de 15 cm de altura para a água escorrer. Cultive cada erva em seu vaso: o tomilho é baixo e o alecrim vira um arbusto.",
      },
      { tipo: "h2", texto: "Rega: menos é mais" },
      {
        tipo: "p",
        texto: "Espere o solo secar entre as regas: enfie o dedo até a segunda falange e, se sair seco, regue. No verão, isso significa duas regas por semana; no inverno, uma. Folhas amarelas e caule escuro na base são sinal de excesso, nunca de falta.",
      },
      { tipo: "h2", texto: "Poda de renovação" },
      {
        tipo: "ul",
        itens: [
          "Corte no máximo um terço da planta de cada vez, sempre acima de folhas novas.",
          "O alecrim responde bem a podas leves depois da floração, que mantêm o arbusto compacto.",
          "O tomilho pode ser cortado rente ao solo no fim do inverno para rebrotar.",
          "Nunca corte no ramo de madeira velha do alecrim: ele não rebrota.",
        ],
      },
      {
        tipo: "dica",
        texto: "Colha de manhã, depois do orvalho secar: é quando os óleos essenciais estão mais concentrados.",
      },
    ],
  },
  {
    slug: "capim-santo-e-hortela-chas-frescos",
    titulo: "Capim-santo e hortelã: chás frescos da horta",
    categoria: "ervas",
    resumo:
      "A dupla dos chás. Plantadas lado a lado, pedem cuidados diferentes: uma é touceira alta e resistente; a outra precisa de água e de espaço próprio.",
    data: "2025-12-18",
    leitura: 5,
    foto: "capim-santo.jpg",
    fotoAlt: "Touceira de capim-santo e folhas de hortelã em vasos ao lado de uma xícara de chá",
    fotoLegenda: "Capim-santo e hortelã, as duas ervas de chá mais pedidas da floricultura.",
    tags: ["Meia-sombra", "Chás", "Touceira", "Vaso"],
    seguranca: {
      nivel: "atencao",
      texto: "Os óleos essenciais destas folhas podem irritar o estômago de cães e gatos. Evite que pets mastiguem a planta; o chá é para humanos.",
    },
    ficha: {
      luz: "Sol pleno a meia-sombra",
      rega: "2 a 3 vezes por semana; a hortelã pede mais água",
      espacamento: "40 cm entre touceiras",
      plantio: "Ano todo",
      colheita: "45 a 60 dias; folhas e bainhas",
    },
    conteudo: [
      {
        tipo: "p",
        texto: "Se há duas ervas que justificam uma horta em casa, são o capim-santo, também chamado de capim-limão, e a hortelã. Com elas, um chá fresco fica a trinta segundos da cozinha. E as duas são fáceis de cultivar, desde que cada uma receba o que pede.",
      },
      { tipo: "h2", texto: "Capim-santo: touceira alta" },
      {
        tipo: "p",
        texto: "O capim-santo é uma gramínea que forma touceiras de até um metro. Gosta de sol, água em quantidade e adubação regular. Plante em vaso de 40 cm, corte as folhas secas rente à base e divida a touceira a cada dois anos.",
      },
      { tipo: "h2", texto: "Hortelã: contenha as raízes" },
      {
        tipo: "p",
        texto: "A hortelã se espalha por rizomas e, em canteiro, invade tudo ao redor. O ideal é cultivá-la em vaso próprio, com solo úmido e meia-sombra no verão. Colha com frequência para manter as folhas tenras.",
      },
      { tipo: "h2", texto: "Colheita para chá" },
      {
        tipo: "ul",
        itens: [
          "Corte as bainhas do capim-santo pela base e amasse-as levemente antes de infundir.",
          "Colha a hortelã pelos ponteiros, sempre acima de um par de folhas.",
          "Use fresca na hora ou seque à sombra para guardar por até seis meses.",
          "Uma colher de sopa de folhas frescas por xícara é a medida de infusão.",
        ],
      },
      {
        tipo: "dica",
        texto: "Hortelã em vaso separado é a regra de ouro. Plantada direto no canteiro, em um ano ela será dona de todo o jardim.",
      },
    ],
  },
];
