import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { Accessibility, Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { CATEGORIAS, ORDEM_CATEGORIAS } from "@/data/tipos";
import { FLORICULTURA } from "@/data/floricultura";
import type { Rota } from "@/hooks/useHashRoute";
import type { Preferencias } from "@/hooks/usePreferencias";
import { PainelAcessibilidade } from "./PainelAcessibilidade";
import { BotaoWhatsApp, RedesSociais } from "./Sociais";
import { Logotipo } from "./Ui";

interface Props {
  rota: Rota;
  prefs: Preferencias;
  setPrefs: Dispatch<SetStateAction<Preferencias>>;
}

interface ItemNav {
  rotulo: string;
  href: string;
  ativo: boolean;
}

const classeIconeBotao =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] text-ink transition-colors hover:bg-[var(--glass-hover)]";

export function Header({ rota, prefs, setPrefs }: Props) {
  const [menuAberto, setMenuAberto] = useState(false);
  const [painelAberto, setPainelAberto] = useState(false);
  const botaoA11yRef = useRef<HTMLButtonElement>(null);
  const botaoMenuRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const fecharMenus = useCallback(() => {
    setMenuAberto(false);
    setPainelAberto(false);
  }, []);

  // Fecha os painéis sempre que a página muda
  useEffect(() => {
    fecharMenus();
  }, [rota, fecharMenus]);

  // Tecla Esc e clique fora fecham os painéis e devolvem o foco ao botão
  useEffect(() => {
    if (!menuAberto && !painelAberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key !== "Escape") return;
      const voltaPara = painelAberto ? botaoA11yRef.current : botaoMenuRef.current;
      fecharMenus();
      voltaPara?.focus();
    };
    const aoApontar = (evento: PointerEvent) => {
      const alvo = evento.target as Node;
      if (painelAberto && !painelRef.current?.contains(alvo) && !botaoA11yRef.current?.contains(alvo)) {
        setPainelAberto(false);
      }
      if (menuAberto && !menuRef.current?.contains(alvo) && !botaoMenuRef.current?.contains(alvo)) {
        setMenuAberto(false);
      }
    };
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoApontar);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoApontar);
    };
  }, [menuAberto, painelAberto, fecharMenus]);

  const itens: ItemNav[] = [
    {
      rotulo: "Início",
      href: "#/",
      ativo: rota.pagina === "home" && !rota.categoria && !rota.ancora,
    },
    ...ORDEM_CATEGORIAS.map((id) => ({
      rotulo: CATEGORIAS[id].nome,
      href: `#/categoria/${id}`,
      ativo: rota.pagina === "home" && rota.categoria === id,
    })),
    {
      rotulo: "Visite",
      href: "#visite",
      ativo: rota.pagina === "home" && rota.ancora === "visite",
    },
  ];

  return (
    <header className="glass-forte sticky top-0 z-40">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#/"
          className="shrink-0 rounded-2xl"
          aria-label={`${FLORICULTURA.tipo} ${FLORICULTURA.nome}: voltar ao início`}
        >
          <Logotipo />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {itens.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.ativo ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                item.ativo ? "bg-primaria text-primaria-ink" : "text-ink-2 hover:bg-[var(--hover-suave)] hover:text-ink",
              )}
            >
              {item.rotulo}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <BotaoWhatsApp rotulo="WhatsApp" classeRotulo="hidden xl:inline" className="shrink-0 xl:w-auto xl:px-4" />

          <button
            ref={botaoA11yRef}
            type="button"
            onClick={() => setPainelAberto((aberto) => !aberto)}
            aria-expanded={painelAberto}
            aria-haspopup="dialog"
            aria-controls="painel-acessibilidade"
            aria-label="Acessibilidade"
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] px-3 text-sm font-semibold text-ink transition-colors hover:bg-[var(--glass-hover)]",
              painelAberto && "border-primaria",
            )}
          >
            <Accessibility className="h-5 w-5" aria-hidden="true" />
            <span className="hidden lg:inline">Acessibilidade</span>
          </button>

          <button
            ref={botaoMenuRef}
            type="button"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            className={cn(classeIconeBotao, "lg:hidden")}
          >
            {menuAberto ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {painelAberto && (
        <div className="absolute top-full right-2 z-50 mt-2 w-[min(23rem,calc(100vw-1rem))] sm:right-4">
          <PainelAcessibilidade
            prefs={prefs}
            setPrefs={setPrefs}
            painelRef={painelRef}
            onFechar={() => {
              setPainelAberto(false);
              botaoA11yRef.current?.focus();
            }}
          />
        </div>
      )}

      {menuAberto && (
        <div ref={menuRef} id="menu-mobile" className="border-t border-[var(--tag-borda)] px-4 py-4 lg:hidden">
          <nav aria-label="Navegação" className="grid gap-1">
            {itens.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.ativo ? "page" : undefined}
                className={cn(
                  "rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                  item.ativo ? "bg-primaria text-primaria-ink" : "text-ink-2 hover:bg-[var(--hover-suave)] hover:text-ink",
                )}
              >
                {item.rotulo}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--tag-borda)] pt-4">
            <BotaoWhatsApp />
            <RedesSociais />
          </div>
        </div>
      )}
    </header>
  );
}
