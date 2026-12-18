import {
  ArrowLeft,
  CalendarDays,
  ChevronRight,
  Clock,
  Droplets,
  Lightbulb,
  Ruler,
  Scissors,
  ShieldAlert,
  ShieldCheck,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { fotoOuMarcador } from "@/data/fotos";
import { formatarData, postsRelacionados } from "@/data/posts";
import { CATEGORIAS, type Bloco, type Ficha, type Post } from "@/data/tipos";
import { Botao, PillCategoria, Tag } from "./Ui";
import { PostCard } from "./PostCard";

const LINHAS_FICHA: { icone: LucideIcon; rotulo: string; chave: keyof Ficha }[] = [
  { icone: Sun, rotulo: "Luz", chave: "luz" },
  { icone: Droplets, rotulo: "Rega", chave: "rega" },
  { icone: Ruler, rotulo: "Espaçamento", chave: "espacamento" },
  { icone: CalendarDays, rotulo: "Plantio", chave: "plantio" },
  { icone: Scissors, rotulo: "Colheita", chave: "colheita" },
];

function BlocoConteudo({ bloco }: { bloco: Bloco }) {
  switch (bloco.tipo) {
    case "h2":
      return <h2>{bloco.texto}</h2>;
    case "ul":
      return (
        <ul>
          {(bloco.itens ?? []).map((item, indice) => (
            <li key={indice}>{item}</li>
          ))}
        </ul>
      );
    case "dica":
      return (
        <aside className="dica" aria-label="Dica da floricultura">
          <Lightbulb className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <div>
            <strong>Dica da floricultura</strong>
            <p>{bloco.texto}</p>
          </div>
        </aside>
      );
    default:
      return <p>{bloco.texto}</p>;
  }
}

const classeCartao = "glass rounded-card p-5";
const classeRotulo = "text-sm font-semibold tracking-[0.12em] text-ink-3 uppercase";

export function Artigo({ post }: { post: Post }) {
  const categoria = CATEGORIAS[post.categoria];
  const segura = post.seguranca.nivel === "segura";
  const IconeSeguranca = segura ? ShieldCheck : ShieldAlert;
  const relacionados = postsRelacionados(post, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 lg:pt-8">
      <nav aria-label="Você está em" className="text-sm text-ink-3">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <a href="#/" className="rounded font-medium text-ink-2 hover:text-primaria">
              Início
            </a>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li>
            <a
              href={`#/categoria/${categoria.id}`}
              className="rounded font-medium text-ink-2 hover:text-primaria"
            >
              {categoria.nome}
            </a>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li aria-current="page" className="max-w-[14rem] truncate text-ink-2 sm:max-w-xs">
            {post.titulo}
          </li>
        </ol>
      </nav>

      <article className="mt-8">
        <header className="max-w-3xl">
          <a href={`#/categoria/${categoria.id}`} className="inline-block rounded-full">
            <PillCategoria>{categoria.nome}</PillCategoria>
          </a>

          <h1
            tabIndex={-1}
            data-foco-titulo
            className="mt-5 font-display text-4xl leading-[1.08] font-semibold tracking-[-0.02em] text-ink focus:outline-none sm:text-5xl"
          >
            {post.titulo}
          </h1>

          <p className="mt-5 text-xl leading-relaxed text-ink-2">{post.resumo}</p>

          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-3">
            <time dateTime={post.data}>{formatarData(post.data)}</time>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.leitura} min de leitura
            </span>
            <span>Por Equipe Pera Rio</span>
          </p>
        </header>

        <figure className="glass mt-10 p-2 sm:p-3">
          <img
            src={fotoOuMarcador(post.foto)}
            alt={post.fotoAlt}
            width={1400}
            height={788}
            decoding="async"
            className="aspect-[16/9] w-full rounded-[1.5rem] object-cover"
          />
          <figcaption className="px-3 py-3 text-sm text-ink-3 sm:px-4">{post.fotoLegenda}</figcaption>
        </figure>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
          <div className="prosa min-w-0">
            {post.conteudo.map((bloco, indice) => (
              <BlocoConteudo key={indice} bloco={bloco} />
            ))}
          </div>

          <aside className="space-y-5 self-start lg:sticky lg:top-28" aria-label="Ficha da muda e segurança">
            <section className={classeCartao} aria-labelledby="rotulo-ficha">
              <h2 id="rotulo-ficha" className={classeRotulo}>
                Ficha da muda
              </h2>
              <dl className="mt-4 grid gap-3.5 text-[0.9375rem] leading-snug">
                {LINHAS_FICHA.map(({ icone: Icone, rotulo, chave }) => (
                  <div key={chave} className="flex gap-3">
                    <dt className="flex w-28 shrink-0 items-start gap-2 pt-0.5 text-ink-3">
                      <Icone className="mt-0.5 h-4 w-4 shrink-0 text-primaria" aria-hidden="true" />
                      {rotulo}
                    </dt>
                    <dd className="font-medium text-ink">{post.ficha[chave]}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              className={cn(
                "rounded-card border p-5",
                segura ? "border-primaria/30 bg-primaria-suave/60" : "border-alerta/30 bg-alerta-suave",
              )}
              aria-labelledby="rotulo-seguranca"
            >
              <h2
                id="rotulo-seguranca"
                className={cn(
                  "flex items-center gap-2 text-sm font-semibold tracking-[0.12em] uppercase",
                  segura ? "text-primaria" : "text-alerta",
                )}
              >
                <IconeSeguranca className="h-5 w-5" aria-hidden="true" />
                Segurança
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{post.seguranca.texto}</p>
            </section>

            <section className={classeCartao} aria-labelledby="rotulo-tags">
              <h2 id="rotulo-tags" className={classeRotulo}>
                Tags
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>

      <nav aria-label="Artigos relacionados" className="mt-16 border-t border-[var(--tag-borda)] pt-10">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">Continue lendo</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {relacionados.map((relacionado) => (
            <li key={relacionado.slug}>
              <PostCard post={relacionado} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-12">
        <Botao href="#/" variante="secundario">
          <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
          Voltar para o blog
        </Botao>
      </div>
    </div>
  );
}
