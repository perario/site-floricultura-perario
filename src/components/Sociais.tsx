import { cn } from "@/utils/cn";
import { FLORICULTURA, LINK_WHATSAPP } from "@/data/floricultura";

/* Ícones das redes, no mesmo traço dos demais ícones do site. */

export function IconeWhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function IconeInstagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconeFacebook({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function IconeTikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const ICONES = {
  TikTok: IconeTikTok,
  Instagram: IconeInstagram,
  Facebook: IconeFacebook,
};

/** Botão do WhatsApp: o principal contato da loja. */
export function BotaoWhatsApp({
  rotulo = "Chamar no WhatsApp",
  classeRotulo,
  className,
}: {
  rotulo?: string;
  /** Classes do rótulo, para mostrar o texto só em telas maiores. */
  classeRotulo?: string;
  className?: string;
}) {
  return (
    <a
      href={LINK_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
      aria-label={`${rotulo} (abre em nova aba)`}
      title={rotulo}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primaria px-3 text-sm font-semibold text-primaria-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]",
        className,
      )}
    >
      <IconeWhatsApp className="h-5 w-5" />
      <span className={classeRotulo}>{rotulo}</span>
    </a>
  );
}

/** Ícones de TikTok, Instagram e Facebook, cada um abrindo em nova aba. */
export function RedesSociais({ comNome = false, className }: { comNome?: boolean; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)}>
      {FLORICULTURA.redes.map((rede) => {
        const Icone = ICONES[rede.nome];
        return (
          <li key={rede.nome}>
            <a
              href={rede.url}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              aria-label={`${rede.nome}: ${rede.conta} (abre em nova aba)`}
              title={`${rede.nome} ${rede.conta}`}
              className="flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] text-ink-2 transition-colors hover:bg-[var(--glass-hover)] hover:text-ink"
            >
              <Icone className={comNome ? "h-5 w-5" : "h-4.5 w-4.5"} />
              {comNome && <span className="px-1 text-sm font-semibold">{rede.nome}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
