import { POSTS_MUDAS } from "./postsMudas";
import { POSTS_FORRACOES } from "./postsForracoes";
import { POSTS_ERVAS } from "./postsErvas";
import { CATEGORIAS, type Categoria, type Post } from "./tipos";

export type { Categoria, CategoriaInfo, Post, Ficha, Seguranca, Bloco } from "./tipos";
export { CATEGORIAS, ORDEM_CATEGORIAS, ehCategoria } from "./tipos";

/** Todas as postagens do blog. */
export const POSTS: Post[] = [...POSTS_MUDAS, ...POSTS_FORRACOES, ...POSTS_ERVAS];

export type Ordem = "recentes" | "antigos" | "curtos";

export function buscarPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function postsDaCategoria(categoria: Categoria): Post[] {
  return POSTS.filter((p) => p.categoria === categoria);
}

/** Remove acentos e passa para minúsculas, para a busca ignorar grafia. */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function filtrarPosts(
  posts: Post[],
  categoria: Categoria | null,
  busca: string,
  ordem: Ordem,
): Post[] {
  const termo = normalizar(busca.trim());
  const filtrados = posts.filter((p) => {
    if (categoria && p.categoria !== categoria) return false;
    if (!termo) return true;
    const alvo = [p.titulo, p.resumo, CATEGORIAS[p.categoria].nome, ...p.tags];
    return alvo.some((t) => normalizar(t).includes(termo));
  });

  const maisRecente = (a: Post, b: Post) => b.data.localeCompare(a.data);
  const lista = [...filtrados];
  if (ordem === "antigos") lista.sort((a, b) => maisRecente(b, a));
  else if (ordem === "curtos") lista.sort((a, b) => a.leitura - b.leitura || maisRecente(a, b));
  else lista.sort(maisRecente);
  return lista;
}

export function formatarData(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Postagens da mesma categoria primeiro, depois as demais. */
export function postsRelacionados(post: Post, quantidade = 3): Post[] {
  return POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.categoria === post.categoria) - Number(a.categoria === post.categoria))
    .slice(0, quantidade);
}
