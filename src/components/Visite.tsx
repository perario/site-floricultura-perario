import { useState } from "react";
import { ExternalLink, MapPin, Maximize2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { FLORICULTURA, LINK_GOOGLE_MAPS, MAPA_EMBUTIDO } from "@/data/floricultura";
import { useFuncionamento } from "@/hooks/useFuncionamento";
import { BotaoAcao } from "./Ui";
import { BotaoWhatsApp, RedesSociais } from "./Sociais";

export function Visite() {
  const [mapaVisivel, setMapaVisivel] = useState(false);
  const status = useFuncionamento();

  return (
    <section
      id="visite"
      aria-labelledby="titulo-visite"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-10 sm:px-6"
    >
      <div className="glass grid overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_1.05fr]">
        <div className="p-7 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-primaria uppercase">Visite a loja</p>

          <h2
            id="titulo-visite"
            className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Escolha suas mudas pessoalmente
          </h2>

          <p className="mt-3 leading-relaxed text-ink-2">
            Estamos no Centro de {FLORICULTURA.cidade}, na Avenida São João. Confira o horário e como chegar.
          </p>

          {/* Aberto agora / fechado agora, pelo horário de Itaúna */}
          <p
            role="status"
            className={cn(
              "mt-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold",
              status.aberto
                ? "border-primaria/30 bg-primaria-suave/60 text-ink"
                : "border-[var(--tag-borda)] bg-[var(--tag-bg)] text-ink-2",
            )}
          >
            <span
              className={cn("h-2.5 w-2.5 rounded-full", status.aberto ? "bg-primaria" : "bg-ink-3")}
              aria-hidden="true"
            />
            {status.texto}
          </p>

          <dl className="mt-4 grid gap-2">
            {FLORICULTURA.horario.map((item, indice) => {
              const hoje = indice === status.linhaDeHoje;
              return (
                <div
                  key={item.dias}
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-2xl px-3.5 py-2.5 text-[0.9375rem]",
                    hoje ? "bg-primaria-suave/60 font-semibold text-ink" : "text-ink-2",
                  )}
                >
                  <dt>
                    {item.dias}
                    {hoje && <span className="sr-only"> (hoje)</span>}
                  </dt>
                  <dd>{item.horas}</dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <BotaoWhatsApp rotulo="Chamar no WhatsApp" />
            <a
              href={LINK_GOOGLE_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              aria-label="Como chegar (abre o Google Maps em nova aba)"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-vidro-borda bg-[var(--glass)] px-5 text-sm font-semibold text-ink transition-colors hover:bg-[var(--glass-hover)]"
            >
              <MapPin className="h-4.5 w-4.5 text-primaria" aria-hidden="true" />
              Como chegar
            </a>
          </div>

          <address className="mt-5 text-[0.9375rem] leading-relaxed text-ink-2 not-italic">
            <span className="block font-medium text-ink">{FLORICULTURA.endereco}</span>
            <span className="block">
              {FLORICULTURA.cidade} – {FLORICULTURA.uf} · WhatsApp {FLORICULTURA.whatsapp.formato}
            </span>
          </address>

          <RedesSociais comNome className="mt-6" />
        </div>

        {/* Mapa do Google: carrega só quando o visitante pede */}
        <div className="relative min-h-[20rem]">
          {mapaVisivel ? (
            <iframe
              src={MAPA_EMBUTIDO}
              title={`Mapa com a localização da ${FLORICULTURA.tipo} ${FLORICULTURA.nome}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--tag-bg)] p-8 text-center"
              style={{
                backgroundImage: "radial-gradient(var(--tag-borda) 1.5px, transparent 1.5px)",
                backgroundSize: "18px 18px",
              }}
            >
              <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primaria text-primaria-ink">
                <MapPin className="h-8 w-8" aria-hidden="true" />
              </span>
              <p className="font-display text-2xl leading-tight font-semibold text-ink">
                Avenida São João, 4406
              </p>
              <p className="mt-1 text-ink-2">Centro, {FLORICULTURA.cidade} – {FLORICULTURA.uf}</p>
              <p className="mt-3 max-w-xs text-sm text-ink-3">
                O mapa é carregado do Google somente quando você pede.
              </p>
              <BotaoAcao onClick={() => setMapaVisivel(true)} className="mt-5">
                <Maximize2 className="h-4.5 w-4.5" aria-hidden="true" />
                Ver mapa
              </BotaoAcao>
            </div>
          )}

          {mapaVisivel && (
            <a
              href={LINK_GOOGLE_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="glass absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-ink"
            >
              Abrir no Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
