import type { ReactNode } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/utils/cn";
import type { Ordem } from "@/data/posts";
import { CATEGORIAS, ORDEM_CATEGORIAS, type Categoria } from "@/data/tipos";

interface Props {
  categoria: Categoria | null;
  aoMudarCategoria: (categoria: Categoria | null) => void;
  busca: string;
  aoMudarBusca: (valor: string) => void;
  ordem: Ordem;
  aoMudarOrdem: (ordem: Ordem) => void;
  total: number;
}

const classeChip =
  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors active:scale-[0.98]";

function Chip({ ativo, aoClicar, children }: { ativo: boolean; aoClicar: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={aoClicar}
      className={cn(
        classeChip,
        ativo
          ? "border-transparent bg-primaria text-primaria-ink"
          : "border-[var(--tag-borda)] bg-[var(--tag-bg)] text-ink-2 hover:bg-[var(--glass-hover)] hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

export function Filtros({
  categoria,
  aoMudarCategoria,
  busca,
  aoMudarBusca,
  ordem,
  aoMudarOrdem,
  total,
}: Props) {
  return (
    <div className="glass rounded-card p-4 sm:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
          <Chip ativo={categoria === null} aoClicar={() => aoMudarCategoria(null)}>
            Todos
          </Chip>
          {ORDEM_CATEGORIAS.map((id) => (
            <Chip key={id} ativo={categoria === id} aoClicar={() => aoMudarCategoria(id)}>
              {CATEGORIAS[id].nome}
            </Chip>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative sm:w-72">
            <label htmlFor="busca-artigos" className="sr-only">
              Buscar artigos
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-ink-3"
              aria-hidden="true"
            />
            <input
              id="busca-artigos"
              type="search"
              value={busca}
              onChange={(evento) => aoMudarBusca(evento.target.value)}
              placeholder="Buscar artigos"
              autoComplete="off"
              className="h-11 w-full rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] pr-11 pl-11 text-[0.9375rem] text-ink transition-colors placeholder:text-ink-3 hover:bg-[var(--glass-hover)]"
            />
            {busca && (
              <button
                type="button"
                onClick={() => aoMudarBusca("")}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-[var(--hover-suave)] hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="relative">
            <label htmlFor="ordem-artigos" className="sr-only">
              Ordenar por
            </label>
            <select
              id="ordem-artigos"
              value={ordem}
              onChange={(evento) => aoMudarOrdem(evento.target.value as Ordem)}
              className="h-11 w-full appearance-none rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] pr-10 pl-4 text-sm font-medium text-ink transition-colors hover:bg-[var(--glass-hover)] sm:w-auto"
            >
              <option value="recentes">Mais recentes</option>
              <option value="antigos">Mais antigos</option>
              <option value="curtos">Leitura mais curta</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-2"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <p className="mt-3 text-sm text-ink-3" aria-live="polite" aria-atomic="true">
        {total === 0
          ? "Nenhum artigo encontrado"
          : `${total} ${total === 1 ? "artigo encontrado" : "artigos encontrados"}`}
      </p>
    </div>
  );
}
