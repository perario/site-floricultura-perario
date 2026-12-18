import { useEffect, useState } from "react";

/**
 * Expediente em minutos desde a meia-noite.
 * Índice 0 = domingo, 1 = segunda … 6 = sábado.
 */
const EXPEDIENTE: ({ abre: number; fecha: number } | null)[] = [
  null, // domingo: fechado
  { abre: 7 * 60, fecha: 18 * 60 },
  { abre: 7 * 60, fecha: 18 * 60 },
  { abre: 7 * 60, fecha: 18 * 60 },
  { abre: 7 * 60, fecha: 18 * 60 },
  { abre: 7 * 60, fecha: 18 * 60 },
  { abre: 7 * 60, fecha: 12 * 60 }, // sábado
];

const DIAS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const NOME_DIA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

export interface StatusFuncionamento {
  aberto: boolean;
  /** Linha do horário que vale hoje: 0 = segunda a sexta, 1 = sábado, 2 = domingo. */
  linhaDeHoje: number;
  texto: string;
}

function horaTexto(minutos: number): string {
  const hora = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `${hora}h` : `${hora}h${String(resto).padStart(2, "0")}`;
}

/** Dia da semana e hora de Itaúna, mesmo para quem acessa de outro fuso. */
function agoraEmItauna(agora: Date): { dia: number; minutos: number } {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(agora);

  let dia = 0;
  let minutos = 0;
  for (const parte of partes) {
    if (parte.type === "weekday") dia = Math.max(0, DIAS.indexOf(parte.value));
    if (parte.type === "hour") minutos += Number(parte.value) * 60;
    if (parte.type === "minute") minutos += Number(parte.value);
  }
  return { dia, minutos };
}

/** Diz se a loja está aberta agora e quando abre ou fecha. */
export function statusFuncionamento(agora: Date = new Date()): StatusFuncionamento {
  const { dia, minutos } = agoraEmItauna(agora);
  const linhaDeHoje = dia === 0 ? 2 : dia === 6 ? 1 : 0;
  const hoje = EXPEDIENTE[dia];

  if (hoje && minutos >= hoje.abre && minutos < hoje.fecha) {
    return { aberto: true, linhaDeHoje, texto: `Aberto agora · fecha às ${horaTexto(hoje.fecha)}` };
  }

  // Procura a próxima abertura, hoje ou em outro dia
  for (let distancia = 0; distancia < 8; distancia++) {
    const candidato = EXPEDIENTE[(dia + distancia) % 7];
    if (!candidato) continue;
    if (distancia === 0 && minutos >= candidato.abre) continue; // já fechou hoje
    const quando =
      distancia === 0 ? "hoje" : distancia === 1 ? "amanhã" : NOME_DIA[(dia + distancia) % 7];
    return {
      aberto: false,
      linhaDeHoje,
      texto: `Fechado agora · abre ${quando} às ${horaTexto(candidato.abre)}`,
    };
  }

  return { aberto: false, linhaDeHoje, texto: "Fechado agora" };
}

/** Status do funcionamento, atualizado a cada minuto. */
export function useFuncionamento(): StatusFuncionamento {
  const [status, setStatus] = useState<StatusFuncionamento>(() => statusFuncionamento());

  useEffect(() => {
    const atualizar = () => setStatus(statusFuncionamento());
    const temporizador = window.setInterval(atualizar, 60_000);
    return () => window.clearInterval(temporizador);
  }, []);

  return status;
}
