import { useEffect, useRef, type Dispatch, type RefObject, type SetStateAction } from "react";
import { Check, Contrast, RotateCcw, Type, Wind, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { PASSOS_FONTE, TEMAS, type Preferencias } from "@/hooks/usePreferencias";

interface Props {
  prefs: Preferencias;
  setPrefs: Dispatch<SetStateAction<Preferencias>>;
  onFechar: () => void;
  painelRef: RefObject<HTMLDivElement | null>;
}

const classeControle =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] px-3 text-sm font-semibold text-ink transition-colors hover:bg-[var(--glass-hover)] disabled:cursor-not-allowed disabled:opacity-50";

const classeRotulo = "flex items-center gap-2 text-sm font-semibold text-ink";

export function PainelAcessibilidade({ prefs, setPrefs, onFechar, painelRef }: Props) {
  const primeiroControle = useRef<HTMLButtonElement>(null);

  // Leva o foco para o primeiro controle ao abrir o painel
  useEffect(() => {
    primeiroControle.current?.focus();
  }, []);

  const indiceFonte = PASSOS_FONTE.indexOf(prefs.fonte);
  const fonteMinima = indiceFonte <= 0;
  const fonteMaxima = indiceFonte >= PASSOS_FONTE.length - 1;

  function mudarFonte(delta: number) {
    setPrefs((p) => ({ ...p, fonte: PASSOS_FONTE[PASSOS_FONTE.indexOf(p.fonte) + delta] }));
  }

  const sistemaReduzMovimento =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div
      ref={painelRef}
      id="painel-acessibilidade"
      role="dialog"
      aria-labelledby="titulo-acessibilidade"
      className="glass rounded-[1.5rem] p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="titulo-acessibilidade" className="font-display text-xl font-semibold text-ink">
            Acessibilidade
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-3">
            Ajuste a leitura do site. Suas preferências ficam salvas neste navegador.
          </p>
        </div>
        <button
          type="button"
          onClick={onFechar}
          aria-label="Fechar painel de acessibilidade"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-[var(--hover-suave)] hover:text-ink"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Tamanho da letra */}
      <section className="mt-5" aria-labelledby="rotulo-fonte">
        <h3 id="rotulo-fonte" className={classeRotulo}>
          <Type className="h-4 w-4 text-primaria" aria-hidden="true" />
          Tamanho da letra
        </h3>
        <div className="mt-3 flex items-center gap-2">
          <button
            ref={primeiroControle}
            type="button"
            onClick={() => mudarFonte(-1)}
            disabled={fonteMinima}
            aria-label="Diminuir tamanho da letra"
            className={classeControle}
          >
            <span aria-hidden="true" className="text-sm font-bold">
              A
            </span>
            <MinusMenor />
          </button>
          <button
            type="button"
            onClick={() => setPrefs((p) => ({ ...p, fonte: 100 }))}
            aria-pressed={prefs.fonte === 100}
            className={cn(classeControle, "px-4")}
          >
            Padrão
          </button>
          <button
            type="button"
            onClick={() => mudarFonte(1)}
            disabled={fonteMaxima}
            aria-label="Aumentar tamanho da letra"
            className={classeControle}
          >
            <span aria-hidden="true" className="text-base font-bold">
              A
            </span>
            <PlusMaior />
          </button>
          <span className="ml-auto text-sm text-ink-3" aria-live="polite">
            {prefs.fonte}%
          </span>
        </div>
      </section>

      {/* Tema e contraste */}
      <section className="mt-5" aria-labelledby="rotulo-tema">
        <h3 id="rotulo-tema" className={classeRotulo}>
          <Contrast className="h-4 w-4 text-primaria" aria-hidden="true" />
          Cor e contraste
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {TEMAS.map((tema) => {
            const ativo = prefs.tema === tema.id;
            return (
              <button
                key={tema.id}
                type="button"
                onClick={() => setPrefs((p) => ({ ...p, tema: tema.id }))}
                aria-pressed={ativo}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl border p-2.5 text-left text-sm font-medium transition-colors",
                  ativo
                    ? "border-primaria bg-primaria-suave/60 text-ink"
                    : "border-[var(--tag-borda)] bg-[var(--tag-bg)] text-ink-2 hover:bg-[var(--glass-hover)]",
                )}
              >
                <span
                  className="h-7 w-7 shrink-0 rounded-full border border-black/15"
                  style={{ background: tema.cor }}
                  aria-hidden="true"
                />
                <span className="leading-tight">
                  <span className="block">{tema.nome}</span>
                  <span className="block text-xs text-ink-3">{tema.descricao}</span>
                </span>
                {ativo && <Check className="ml-auto h-4 w-4 shrink-0 text-primaria" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Animações */}
      <section className="mt-5" aria-labelledby="rotulo-movimento">
        <h3 id="rotulo-movimento" className={classeRotulo}>
          <Wind className="h-4 w-4 text-primaria" aria-hidden="true" />
          Animações
        </h3>
        <button
          type="button"
          role="switch"
          aria-checked={prefs.reduzirMovimento || sistemaReduzMovimento}
          disabled={sistemaReduzMovimento}
          onClick={() => setPrefs((p) => ({ ...p, reduzirMovimento: !p.reduzirMovimento }))}
          className="mt-3 flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--tag-borda)] bg-[var(--tag-bg)] p-3 text-left transition-colors hover:bg-[var(--glass-hover)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span>
            <span className="block text-sm font-medium text-ink">Reduzir animações</span>
            <span className="block text-xs text-ink-3">
              {sistemaReduzMovimento
                ? "Seu sistema já pede menos movimento."
                : "Desativa movimentos e transições do site."}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "relative h-6 w-11 shrink-0 rounded-full transition-colors",
              prefs.reduzirMovimento || sistemaReduzMovimento ? "bg-primaria" : "bg-[var(--tag-borda)]",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0 h-5 w-5 rounded-full bg-white shadow transition-transform",
                prefs.reduzirMovimento || sistemaReduzMovimento ? "translate-x-[22px]" : "translate-x-0.5",
              )}
            />
          </span>
        </button>
      </section>

      <button
        type="button"
        onClick={() => setPrefs({ tema: "folha", fonte: 100, reduzirMovimento: false })}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primaria hover:underline"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Restaurar padrões
      </button>

      <p className="mt-4 border-t border-[var(--tag-borda)] pt-3 text-xs leading-relaxed text-ink-3">
        Este site segue as diretrizes WCAG 2.1 nível AA: navegação por teclado, foco visível, contraste
        ajustável e respeito à preferência de reduzir movimento do sistema.
      </p>
    </div>
  );
}

/** Traço pequeno ao lado do "A" de diminuir. */
function MinusMenor() {
  return (
    <span aria-hidden="true" className="flex h-3.5 w-3.5 items-center justify-center">
      <span className="h-0.5 w-3.5 rounded-full bg-current" />
    </span>
  );
}

/** Traço pequeno ao lado do "A" de aumentar. */
function PlusMaior() {
  return (
    <span aria-hidden="true" className="relative flex h-3.5 w-3.5 items-center justify-center">
      <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
      <span className="absolute h-3.5 w-0.5 rounded-full bg-current" />
    </span>
  );
}
