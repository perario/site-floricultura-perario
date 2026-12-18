import { useCallback, useEffect, useState } from "react";

export type Tema = "folha" | "areia" | "azul" | "contraste";
export type PassoFonte = 87.5 | 100 | 112.5 | 125;

export const TEMAS: { id: Tema; nome: string; descricao: string; cor: string }[] = [
  { id: "folha", nome: "Verde-folha", descricao: "Tema padrão", cor: "#a9cc96" },
  { id: "areia", nome: "Areia", descricao: "Tons quentes", cor: "#e6c49a" },
  { id: "azul", nome: "Azul-sereno", descricao: "Azul suave", cor: "#a7c3d7" },
  { id: "contraste", nome: "Alto contraste", descricao: "Escuro e amarelo", cor: "#0e1310" },
];

export const PASSOS_FONTE: readonly PassoFonte[] = [87.5, 100, 112.5, 125];

export interface Preferencias {
  tema: Tema;
  fonte: PassoFonte;
  reduzirMovimento: boolean;
}

const PADRAO: Preferencias = { tema: "folha", fonte: 100, reduzirMovimento: false };
const CHAVE = "perario-preferencias";

function sistemaPedeReduzirMovimento(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function carregar(): Preferencias {
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return { ...PADRAO };
    const salvo = JSON.parse(bruto) as Partial<Preferencias> | null;
    const tema = TEMAS.find((t) => t.id === salvo?.tema)?.id;
    const fonte = Number(salvo?.fonte);
    return {
      tema: tema ?? PADRAO.tema,
      fonte: (PASSOS_FONTE as readonly number[]).includes(fonte) ? (fonte as PassoFonte) : PADRAO.fonte,
      reduzirMovimento: typeof salvo?.reduzirMovimento === "boolean" ? salvo.reduzirMovimento : PADRAO.reduzirMovimento,
    };
  } catch {
    return { ...PADRAO };
  }
}

/** True quando os movimentos devem ser evitados (painel ou sistema operacional). */
export function movimentoReduzido(): boolean {
  return document.documentElement.dataset.movimento === "reduzido" || sistemaPedeReduzirMovimento();
}

export function aplicarPreferencias(p: Preferencias): void {
  const raiz = document.documentElement;
  raiz.dataset.tema = p.tema;
  raiz.dataset.movimento = p.reduzirMovimento ? "reduzido" : "normal";
  raiz.style.fontSize = `${p.fonte}%`;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const cor = getComputedStyle(raiz).getPropertyValue("--bg-1").trim();
    if (cor) meta.setAttribute("content", cor);
  }
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    /* armazenamento indisponível: segue sem salvar */
  }
}

export function usePreferencias() {
  const [prefs, setPrefs] = useState<Preferencias>(() => carregar());

  useEffect(() => {
    aplicarPreferencias(prefs);
  }, [prefs]);

  const restaurar = useCallback(() => setPrefs({ ...PADRAO }), []);

  return { prefs, setPrefs, restaurar };
}
