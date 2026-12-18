import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Flower2, Leaf, ShieldAlert, ShieldCheck, Sprout, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { FLORICULTURA } from "@/data/floricultura";
import logoImg from "../assets/fotos/logo.jpg";

import type { Categoria, Seguranca } from "@/data/tipos";


export type Variante = "primario" | "secundario" | "fantasma";

export const ICONE_CATEGORIA: Record<Categoria, LucideIcon> = {
  mudas: Sprout,
  forracoes: Flower2,
  ervas: Leaf,
};

function classesBotao(variante: Variante) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold transition-[transform,background-color,color,box-shadow] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
    variante === "primario" &&
    "bg-primaria text-primaria-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] hover:-translate-y-0.5",
    variante === "secundario" &&
    "border border-vidro-borda bg-[var(--glass)] text-ink hover:bg-[var(--glass-hover)]",
    variante === "fantasma" && "text-ink-2 hover:bg-[var(--hover-suave)] hover:text-ink",
  );
}

interface PropsBotao extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: Variante;
}

/** Botão em forma de link (para navegar entre páginas). */
export function Botao({ variante = "primario", className, ...props }: PropsBotao) {
  return <a className={cn(classesBotao(variante), className)} {...props} />;
}

interface PropsBotaoAcao extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

/** Botão de ação (formulários, carregar o mapa etc.). */
export function BotaoAcao({ variante = "primario", className, type = "button", ...props }: PropsBotaoAcao) {
  return <button type={type} className={cn(classesBotao(variante), className)} {...props} />;
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] px-2.5 py-1 text-xs font-medium text-ink-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function PillCategoria({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-primaria px-3 py-1 text-xs font-semibold text-primaria-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Tag de segurança da planta (pets e crianças). */
export function SeloSeguranca({ nivel, className }: { nivel: Seguranca["nivel"]; className?: string }) {
  const segura = nivel === "segura";
  const Icone = segura ? ShieldCheck : ShieldAlert;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        segura ? "bg-primaria-suave/70 text-primaria" : "bg-alerta-suave text-alerta",
        className,
      )}
    >
      <Icone className="h-3.5 w-3.5" aria-hidden="true" />
      {segura ? "Segura para pets" : "Atenção: pets"}
    </span>
  );
}

export function Logotipo() {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primaria text-primaria-ink">
        <img
          src={logoImg}
          alt={`Floricultura ${FLORICULTURA.nome}`}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-semibold tracking-tight text-ink">
          {FLORICULTURA.nome}
        </span>
        <span className="block font-display text-xs text-ink-2">
          {FLORICULTURA.tipo}
        </span>
      </span>
    </span>
  );
}

/** Link externo seguro: abre em nova aba sem compartilhar a referência da página. */
export function LinkExterno({ className, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
