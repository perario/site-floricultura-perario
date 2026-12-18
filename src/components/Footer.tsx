import { ArrowUp, Clock, MapPin } from "lucide-react";
import { CATEGORIAS, ORDEM_CATEGORIAS } from "@/data/tipos";
import { FLORICULTURA, LINK_GOOGLE_MAPS, LINK_WHATSAPP } from "@/data/floricultura";
import { movimentoReduzido } from "@/hooks/usePreferencias";
import { IconeWhatsApp, RedesSociais } from "./Sociais";
import { Logotipo } from "./Ui";

const RECURSOS_ACESSIBILIDADE = [
  "Navegação completa por teclado e foco visível",
  "Tamanho da letra, cores e alto contraste ajustáveis",
  "Respeito à preferência de reduzir movimento",
  "Textos alternativos em todas as fotos",
];

const SEGURANCA = [
  "Política de segurança de conteúdo (CSP)",
  "Links externos com rel=noopener noreferrer",
  "Fotos com carregamento diferido e decodificação assíncrona",
];

const classeTitulo = "text-sm font-semibold tracking-[0.12em] text-ink uppercase";
const classeLink = "text-[0.9375rem] text-ink-2 transition-colors hover:text-primaria";

export function Footer() {
  const ano = new Date().getFullYear();

  function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: movimentoReduzido() ? "instant" : "smooth" });
  }

  return (
    <footer className="relative z-10 mt-10 border-t border-[var(--tag-borda)] bg-[var(--glass)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logotipo />
          <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-ink-2">{FLORICULTURA.descricao}</p>
          <RedesSociais className="mt-5" />
        </div>

        <nav aria-label="Categorias">
          <h2 className={classeTitulo}>Categorias</h2>
          <ul className="mt-4 space-y-2.5">
            {ORDEM_CATEGORIAS.map((id) => (
              <li key={id}>
                <a href={`#/categoria/${id}`} className={classeLink}>
                  {CATEGORIAS[id].nome}
                </a>
              </li>
            ))}
          </ul>
          <h2 className={`${classeTitulo} mt-6`}>Também no site</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href="#visite" className={classeLink}>
                Visite a loja
              </a>
            </li>
            <li>
              <a href="#newsletter" className={classeLink}>
                Newsletter
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={classeTitulo}>Visite</h2>
          <a
            href={LINK_GOOGLE_MAPS}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            aria-label="Abrir o endereço no Google Maps (nova aba)"
            className="mt-4 block text-[0.9375rem] leading-relaxed text-ink-2 transition-colors hover:text-primaria"
          >
            <span className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-primaria" aria-hidden="true" />
              <span>
                {FLORICULTURA.endereco}
                <br />
                {FLORICULTURA.cidade} – {FLORICULTURA.uf}
              </span>
            </span>
          </a>

          <ul className="mt-4 space-y-1.5 text-sm text-ink-2">
            {FLORICULTURA.horario.map((item) => (
              <li key={item.dias} className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primaria" aria-hidden="true" />
                <span>
                  {item.dias}: {item.horas}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={LINK_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-ink-2 transition-colors hover:text-primaria"
          >
            <IconeWhatsApp className="h-4.5 w-4.5" />
            WhatsApp {FLORICULTURA.whatsapp.formato}
          </a>
        </div>

        <div>
          <h2 className={classeTitulo}>Acessibilidade e segurança</h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
            Este site segue as diretrizes WCAG 2.1 nível AA. Use o botão “Acessibilidade” no topo da página
            para ajustar a leitura.
          </p>
          <ul className="mt-3 space-y-2 text-sm text-ink-2">
            {RECURSOS_ACESSIBILIDADE.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primaria" />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-5 text-sm font-semibold text-ink">Tags de segurança</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
            {SEGURANCA.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--tag-borda)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-ink-3 sm:px-6">
          <p>
            © {ano} {FLORICULTURA.tipo} {FLORICULTURA.nome} · {FLORICULTURA.endereco}, {FLORICULTURA.cidade} –{" "}
            {FLORICULTURA.uf}
          </p>
          <button
            type="button"
            onClick={voltarAoTopo}
            className="inline-flex items-center gap-1.5 rounded-full font-medium text-ink-2 transition-colors hover:text-primaria"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  );
}
