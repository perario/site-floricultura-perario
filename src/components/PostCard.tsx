import { ArrowRight, Clock } from "lucide-react";
import { fotoOuMarcador } from "@/data/fotos";
import { formatarData } from "@/data/posts";
import { CATEGORIAS, type Post } from "@/data/tipos";
import { Botao, PillCategoria, SeloSeguranca, Tag } from "./Ui";

/** Cartão de artigo usado nas listagens do blog. */
export function PostCard({ post }: { post: Post }) {
  const categoria = CATEGORIAS[post.categoria];

  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-card transition-transform duration-300 hover:-translate-y-1">
      <a
        href={`#/post/${post.slug}`}
        className="flex h-full flex-col"
        aria-label={`${post.titulo}. Artigo de ${categoria.nome}.`}
      >
        <span className="relative block aspect-[3/2] overflow-hidden">
          <img
            src={fotoOuMarcador(post.foto)}
            alt={post.fotoAlt}
            width={900}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute top-3 left-3">
            <PillCategoria>{categoria.nome}</PillCategoria>
          </span>
        </span>

        <span className="flex flex-1 flex-col p-5 sm:p-6">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-3">
            <time dateTime={post.data}>{formatarData(post.data)}</time>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.leitura} min de leitura
            </span>
          </span>

          <span className="mt-3 block font-display text-xl leading-snug font-semibold text-ink transition-colors group-hover:text-primaria">
            {post.titulo}
          </span>

          <span className="mt-2 block flex-1 text-[0.9375rem] leading-relaxed text-ink-2">{post.resumo}</span>

          <span className="mt-4 flex flex-wrap gap-2">
            <SeloSeguranca nivel={post.seguranca.nivel} />
            {post.tags.slice(0, 2).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </span>

          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primaria">
            Ler artigo
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </span>
      </a>
    </article>
  );
}

/** Artigo em destaque: grande, com a foto ao lado. */
export function PostDestaque({ post }: { post: Post }) {
  const categoria = CATEGORIAS[post.categoria];

  return (
    <section aria-labelledby="rotulo-destaque" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="glass grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.05fr_1fr]">
        <a
          href={`#/post/${post.slug}`}
          className="group relative block aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[26rem]"
          aria-label={`Ler artigo em destaque: ${post.titulo}`}
        >
          <img
            src={fotoOuMarcador(post.foto)}
            alt={post.fotoAlt}
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </a>

        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p
            id="rotulo-destaque"
            className="text-xs font-semibold tracking-[0.14em] text-primaria uppercase"
          >
            Em destaque
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <PillCategoria>{categoria.nome}</PillCategoria>
            <SeloSeguranca nivel={post.seguranca.nivel} />
          </div>

          <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
            {post.titulo}
          </h2>

          <p className="mt-4 leading-relaxed text-ink-2">{post.resumo}</p>

          <p className="mt-4 text-sm text-ink-3">
            <time dateTime={post.data}>{formatarData(post.data)}</time> · {post.leitura} min de leitura
          </p>

          <Botao href={`#/post/${post.slug}`} className="mt-7 self-start">
            Ler artigo
            <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
          </Botao>
        </div>
      </div>
    </section>
  );
}
