import { ArrowRight, Clock, MapPin, ShieldCheck, Sprout } from "lucide-react";
import { fotoOuMarcador } from "@/data/fotos";
import { FLORICULTURA, RESUMO_HORARIO } from "@/data/floricultura";
import { Botao } from "./Ui";

const FATOS = [
  { icone: Sprout, texto: "Mudas de horta, forrações e ervas aromáticas" },
  { icone: Clock, texto: RESUMO_HORARIO },
  {
    icone: MapPin,
    texto: `${FLORICULTURA.endereco}, ${FLORICULTURA.cidade} – ${FLORICULTURA.uf}`,
  },
];

export function Hero() {
  return (
    <section aria-labelledby="titulo-inicio" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-16 lg:pb-24">
        <div>
          <p className="animar inline-flex items-center gap-2 rounded-full border border-[var(--tag-borda)] bg-[var(--tag-bg)] px-3 py-1.5 text-xs font-semibold tracking-[0.12em] text-ink-2 uppercase">
            <MapPin className="h-4 w-4 text-primaria" aria-hidden="true" />
            {FLORICULTURA.localCurto}
          </p>

          <h1
            id="titulo-inicio"
            tabIndex={-1}
            data-foco-titulo
            className="animar anim-1 mt-6 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.02em] text-ink focus:outline-none sm:text-6xl"
          >
            Mudas que viram <span className="text-primaria">horta</span>, tapete verde e tempero fresco.
          </h1>

          <p className="animar anim-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Dicas práticas da nossa floricultura para plantar hortaliças em vasos, cobrir o solo com forrações
            e colher ervas aromáticas o ano todo, mesmo em apartamento.
          </p>

          <div className="animar anim-3 mt-8 flex flex-wrap gap-3">
            <Botao href="#/categoria/mudas">
              Ver mudas de horta
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Botao>
            <Botao href="#visite" variante="secundario">
              Visite a loja
            </Botao>
          </div>

          <ul className="animar anim-4 mt-10 grid gap-3">
            {FATOS.map(({ icone: Icone, texto }) => (
              <li key={texto} className="flex items-center gap-3 text-[0.9375rem] text-ink-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primaria-suave/70 text-primaria">
                  <Icone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                {texto}
              </li>
            ))}
          </ul>
        </div>

        <div className="animar anim-2 relative lg:ml-4">
          <div className="glass rounded-[2rem] p-3">
            <img
              src={fotoOuMarcador("hero.jpg")}
              alt="Mudas de hortaliças e ervas em vasos de barro numa prateleira de madeira da floricultura"
              width={1200}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            />
          </div>

          <div className="glass absolute bottom-8 -left-3 hidden max-w-[13rem] rounded-2xl px-4 py-3 sm:block lg:-left-6">
            <MapPin className="h-5 w-5 text-primaria" aria-hidden="true" />
            <p className="mt-1.5 text-sm font-semibold text-ink">No Centro de {FLORICULTURA.cidade}</p>
            <p className="text-xs text-ink-3">{FLORICULTURA.endereco}</p>
          </div>

          <div className="glass absolute -top-5 -right-3 hidden max-w-[13rem] rounded-2xl px-4 py-3 sm:block lg:-right-4">
            <ShieldCheck className="h-5 w-5 text-primaria" aria-hidden="true" />
            <p className="mt-1.5 text-sm font-semibold text-ink">Tag de segurança</p>
            <p className="text-xs text-ink-3">Pets e crianças em cada planta</p>
          </div>
        </div>
      </div>
    </section>
  );
}
