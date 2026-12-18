import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { ArrowLeft, Search, X } from "lucide-react";
import { Artigo } from "@/components/Artigo";
import { Categorias } from "@/components/Categorias";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Filtros } from "@/components/Filtros";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Newsletter } from "@/components/Newsletter";
import { PostCard, PostDestaque } from "@/components/PostCard";
import { Visite } from "@/components/Visite";
import { FLORICULTURA } from "@/data/floricultura";
import { Botao, BotaoAcao } from "@/components/Ui";
import { buscarPost, filtrarPosts, POSTS, type Ordem } from "@/data/posts";
import { CATEGORIAS, type Categoria, type Post } from "@/data/tipos";
import { useHashRoute } from "@/hooks/useHashRoute";
import { movimentoReduzido, usePreferencias } from "@/hooks/usePreferencias";


/** Fundo em gradiente com manchas suaves e grão de papel. */
function CenarioFundo() {
  return (
    <>
      <div className="fundo-cenario" aria-hidden="true">
        <span className="blob" style={{ left: "-8%", top: "-10%", width: "48vw", height: "48vw", background: "var(--blob-1)" }} />
        <span className="blob" style={{ right: "-12%", top: "5%", width: "40vw", height: "40vw", background: "var(--blob-2)", animationDelay: "-6s" }} />
        <span className="blob" style={{ left: "20%", bottom: "-20%", width: "46vw", height: "46vw", background: "var(--blob-3)", animationDelay: "-12s" }} />
        <span className="blob" style={{ right: "15%", bottom: "-10%", width: "36vw", height: "36vw", background: "var(--blob-1)", animationDelay: "-3s" }} />
      </div>
      <div className="granulado" aria-hidden="true" />
    </>
  );
}

function focarTitulo() {
  document.querySelector<HTMLElement>("[data-foco-titulo]")?.focus({ preventScroll: true });
}

function rolarAte(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: movimentoReduzido() ? "instant" : "smooth",
    block: "start",
  });
}

function ArtigoNaoEncontrado() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1
        tabIndex={-1}
        data-foco-titulo
        className="font-display text-4xl font-semibold tracking-tight text-ink focus:outline-none"
      >
        Artigo não encontrado
      </h1>
      <p className="mt-4 leading-relaxed text-ink-2">
        Este endereço não corresponde a nenhuma postagem do blog. Que tal voltar ao início e escolher outra
        leitura?
      </p>
      <Botao href="#/" className="mt-8">
        <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
        Voltar ao início
      </Botao>
    </section>
  );
}

interface PropsSecaoArtigos {
  categoria: Categoria | null;
  busca: string;
  ordem: Ordem;
  artigos: Post[];
  aoMudarCategoria: (categoria: Categoria | null) => void;
  aoMudarBusca: (valor: string) => void;
  aoMudarOrdem: (ordem: Ordem) => void;
  aoLimparFiltro: () => void;
}

function SecaoArtigos({
  categoria,
  busca,
  ordem,
  artigos,
  aoMudarCategoria,
  aoMudarBusca,
  aoMudarOrdem,
  aoLimparFiltro,
}: PropsSecaoArtigos) {
  const semFiltro = !categoria && !busca.trim();
  // Em "Todos", o artigo em destaque já aparece acima e não se repete na grade
  const lista = semFiltro ? artigos.filter((p) => !p.destaque) : artigos;
  const categoriaInfo = categoria ? CATEGORIAS[categoria] : null;

  return (
    <section
      id="artigos"
      aria-labelledby="titulo-artigos"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-4 pb-10 sm:px-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primaria uppercase">Blog</p>
          <h2
            id="titulo-artigos"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {categoriaInfo ? categoriaInfo.nome : "Todos os artigos"}
          </h2>
          <p className="mt-2 max-w-xl text-ink-2">
            {categoriaInfo
              ? categoriaInfo.descricao
              : "Dicas de plantio, fichas de cultivo e segurança das plantas, escritas na floricultura."}
          </p>
        </div>
        {categoriaInfo && (
          <Botao href="#/" variante="fantasma" onClick={aoLimparFiltro} className="self-start md:self-auto">
            <X className="h-4 w-4" aria-hidden="true" />
            Limpar filtro
          </Botao>
        )}
      </div>

      <div className="mt-6">
        <Filtros
          categoria={categoria}
          aoMudarCategoria={aoMudarCategoria}
          busca={busca}
          aoMudarBusca={aoMudarBusca}
          ordem={ordem}
          aoMudarOrdem={aoMudarOrdem}
          total={lista.length}
        />
      </div>

      {lista.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Lista de artigos">
          {lista.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="glass mt-8 rounded-card px-6 py-14 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primaria-suave/70 text-primaria">
            <Search className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-5 font-display text-2xl font-semibold text-ink">Nenhum artigo por aqui</p>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-ink-2">
            {busca.trim()
              ? `Não encontramos nada para “${busca.trim()}”. Tente outra palavra, como “sombra”, “vaso” ou “chá”.`
              : "Volte para “Todos” para ver o blog inteiro."}
          </p>
          {busca.trim() && (
            <BotaoAcao onClick={() => aoMudarBusca("")} className="mt-6">
              <X className="h-4 w-4" aria-hidden="true" />
              Limpar busca
            </BotaoAcao>
          )}
        </div>
      )}
    </section>
  );
}

export default function App() {
  const rota = useHashRoute();
  const { prefs, setPrefs } = usePreferencias();
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState<Ordem>("recentes");
  const manterNosArtigos = useRef(false);
  const paginaAnterior = useRef(rota.pagina);

  const post = rota.pagina === "post" ? buscarPost(rota.slug) : undefined;
  const categoria = rota.pagina === "home" ? rota.categoria : null;

  // Título da aba acompanha a página
  useEffect(() => {
    const tituloBase = `Floricultura ${FLORICULTURA.nome}`;
    if (post) {
      document.title = `${post.titulo} · ${tituloBase}`;
    } else if (rota.pagina === "home" && rota.categoria) {
      document.title = `${CATEGORIAS[rota.categoria].nome} · ${tituloBase}`;
    } else {
      document.title = `${tituloBase} · Mudas de horta, forrações e ervas aromáticas`;
    }
  }, [post, rota]);

  // Rolagem e foco ao trocar de página
  useEffect(() => {
    const trocouDePagina = paginaAnterior.current !== rota.pagina;
    paginaAnterior.current = rota.pagina;

    if (rota.pagina === "post") {
      window.scrollTo({ top: 0, behavior: "instant" });
      focarTitulo();
      return;
    }

    const ancora = rota.ancora ?? (rota.categoria ? "artigos" : null);
    if (ancora || manterNosArtigos.current) {
      manterNosArtigos.current = false;
      const quadro = requestAnimationFrame(() => rolarAte(ancora ?? "artigos"));
      return () => cancelAnimationFrame(quadro);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    if (trocouDePagina) focarTitulo();
  }, [rota]);

  const artigos = useMemo(
    () => filtrarPosts(POSTS, categoria, busca, ordem),
    [categoria, busca, ordem],
  );

  const destaque = POSTS.find((p) => p.destaque);

  const aoMudarCategoria = useCallback((nova: Categoria | null) => {
    // Voltar para "Todos" mantém a leitura na lista, sem pular para o topo
    if (nova === null) manterNosArtigos.current = true;
    window.location.hash = nova ? `#/categoria/${nova}` : "#/";
  }, []);

  const aoLimparFiltro = useCallback(() => {
    manterNosArtigos.current = true;
  }, []);

  const aoPularConteudo = useCallback((evento: MouseEvent<HTMLAnchorElement>) => {
    evento.preventDefault();
    document.getElementById("conteudo")?.focus();
  }, []);

  return (
    <ErrorBoundary>
      <a
        href="#conteudo"
        onClick={aoPularConteudo}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-primaria focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primaria-ink"
      >
        Pular para o conteúdo
      </a>

      <CenarioFundo />
      <Header rota={rota} prefs={prefs} setPrefs={setPrefs} />

      <main id="conteudo" tabIndex={-1} className="relative z-10 focus:outline-none">
        {rota.pagina === "post" ? (
          post ? (
            <Artigo post={post} />
          ) : (
            <ArtigoNaoEncontrado />
          )
        ) : (
          <>
            <Hero />
            <Categorias />
            {destaque && !categoria && !busca.trim() && <PostDestaque post={destaque} />}
            <SecaoArtigos
              categoria={categoria}
              busca={busca}
              ordem={ordem}
              artigos={artigos}
              aoMudarCategoria={aoMudarCategoria}
              aoMudarBusca={setBusca}
              aoMudarOrdem={setOrdem}
              aoLimparFiltro={aoLimparFiltro}
            />
            <Visite />
            <Newsletter />
          </>
        )}
      </main>

      <Footer />
    </ErrorBoundary>
  );
}
