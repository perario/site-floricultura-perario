import { ArrowRight } from "lucide-react";
import { POSTS } from "@/data/posts";
import { CATEGORIAS, ORDEM_CATEGORIAS } from "@/data/tipos";
import { ICONE_CATEGORIA, Tag } from "./Ui";

export function Categorias() {
  return (
    <section aria-labelledby="titulo-categorias" className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primaria uppercase">Categorias</p>
          <h2
            id="titulo-categorias"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Explore por categoria
          </h2>
        </div>
        <p className="max-w-md text-ink-2 sm:text-right">Três caminhos para verdear a casa: escolha o seu.</p>
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {ORDEM_CATEGORIAS.map((id) => {
          const categoria = CATEGORIAS[id];
          const Icone = ICONE_CATEGORIA[id];
          const artigos = POSTS.filter((p) => p.categoria === id).length;

          return (
            <li key={id}>
              <a
                href={`#/categoria/${id}`}
                className="glass group flex h-full flex-col rounded-card p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primaria text-primaria-ink">
                    <Icone className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-ink-3">
                    {artigos} {artigos === 1 ? "artigo" : "artigos"}
                  </span>
                </span>

                <span className="mt-6 font-display text-2xl font-semibold text-ink">{categoria.nome}</span>
                <span className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-2">
                  {categoria.descricao}
                </span>

                <span className="mt-5 flex flex-wrap gap-2">
                  {categoria.exemplos.map((exemplo) => (
                    <Tag key={exemplo}>{exemplo}</Tag>
                  ))}
                </span>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primaria">
                  Ver artigos
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
