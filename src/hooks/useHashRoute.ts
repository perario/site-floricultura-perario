import { useEffect, useState } from "react";
import { ehCategoria, type Categoria } from "@/data/tipos";

export type Rota =
  | { pagina: "home"; categoria: Categoria | null; ancora: string | null }
  | { pagina: "post"; slug: string };

/**
 * Rotas pelo hash da URL, para cada página ter um endereço compartilhável:
 *   #/                        início
 *   #/categoria/mudas         início filtrado por categoria
 *   #/post/nome-do-artigo     artigo
 *   #newsletter               início rolado até a newsletter
 */
export function parsearHash(hash: string): Rota {
  const bruto = hash.replace(/^#\/?/, "");
  let caminho = bruto;
  try {
    caminho = decodeURIComponent(bruto);
  } catch {
    caminho = bruto;
  }
  const partes = caminho.split("/").filter(Boolean);
  const [a, b] = partes;

  if (a === "post" && b) return { pagina: "post", slug: b };
  if (a === "categoria" && b && ehCategoria(b)) return { pagina: "home", categoria: b, ancora: null };
  if (a && !b) return { pagina: "home", categoria: null, ancora: a };
  return { pagina: "home", categoria: null, ancora: null };
}

export function useHashRoute(): Rota {
  const [rota, setRota] = useState<Rota>(() => parsearHash(window.location.hash));

  useEffect(() => {
    const aoMudar = () => setRota(parsearHash(window.location.hash));
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);

  return rota;
}
