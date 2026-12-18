/**
 * DADOS DA FLORICULTURA
 * ---------------------
 * Tudo o que aparece sobre a loja (nome, endereço, contato, redes e horário)
 * vem deste arquivo. Altere aqui e o site inteiro se atualiza.
 */
export const FLORICULTURA = {
  nome: "Pera Rio",
  tipo: "Floricultura",

  descricao:
    "Floricultura de bairro no Centro de Itaúna, Minas Gerais. Mudas de horta, forrações e ervas aromáticas, com dicas de plantio para vasos, quintais e apartamentos.",

  endereco: "Avenida São João, 4406 – Centro",
  cidade: "Itaúna",
  uf: "MG",
  localCurto: "Centro · Itaúna – MG",

  whatsapp: {
    /** Somente números, com DDD. */
    numero: "31971180505",
    formato: "(31) 97118-0505",
    mensagem: "Olá! Vim pelo site da Floricultura Pera Rio.",
  },

  redes: [
    { nome: "TikTok", conta: "@floriculturaperario", url: "https://www.tiktok.com/@floriculturaperario" },
    { nome: "Instagram", conta: "@floriperario", url: "https://www.instagram.com/floriperario" },
    { nome: "Facebook", conta: "floriperario", url: "https://www.facebook.com/floriperario/" },
  ],

  /** Na ordem: dias úteis, sábado, domingo (usada pelo relógio de funcionamento). */
  horario: [
    { dias: "Segunda a sexta", horas: "7h às 18h" },
    { dias: "Sábado", horas: "7h às 12h" },
    { dias: "Domingo", horas: "Fechado" },
  ],
} as const;

/** Horário de atendimento resumido em uma linha. */
export const RESUMO_HORARIO = FLORICULTURA.horario
  .filter((item) => item.horas.toLowerCase() !== "fechado")
  .map((item) => `${item.dias.replace("Segunda a sexta", "Seg a sex")}, ${item.horas}`)
  .join(" · ");

/** Texto de busca do Google Maps, sem o travessão usado no endereço. */
const consultaMapa = encodeURIComponent(
  `${FLORICULTURA.endereco.replace(" – ", ", ")}, ${FLORICULTURA.cidade} - ${FLORICULTURA.uf}`,
);

/** Abre o Google Maps (app ou site) já na busca do endereço. */
export const LINK_GOOGLE_MAPS = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`;

/** Versão incorporada do mapa, carregada só quando o visitante pede. */
export const MAPA_EMBUTIDO = `https://www.google.com/maps?q=${consultaMapa}&output=embed`;

/** Conversa no WhatsApp com mensagem inicial já preenchida. */
export const LINK_WHATSAPP = `https://wa.me/55${FLORICULTURA.whatsapp.numero}?text=${encodeURIComponent(
  FLORICULTURA.whatsapp.mensagem,
)}`;
