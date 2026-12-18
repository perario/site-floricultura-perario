import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Leaf, MailCheck } from "lucide-react";
import { FLORICULTURA, LINK_WHATSAPP } from "@/data/floricultura";
import { BotaoAcao } from "./Ui";

const VANTAGENS = ["1 e-mail por mês", "Sem spam", "Cancele quando quiser"];

const classeCampo =
  "mt-2 h-12 w-full rounded-2xl border border-[var(--tag-borda)] bg-[var(--tag-bg)] px-4 text-[0.9375rem] text-ink transition-colors placeholder:text-ink-3 hover:bg-[var(--glass-hover)]";

export function Newsletter() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [erros, setErros] = useState<{ nome?: string; email?: string }>({});
  const [enviado, setEnviado] = useState(false);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const novosErros: { nome?: string; email?: string } = {};
    if (!nome.trim()) novosErros.nome = "Digite seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      novosErros.email = "Digite um e-mail válido, como voce@email.com.";
    }
    setErros(novosErros);
    if (Object.keys(novosErros).length === 0) setEnviado(true);
  }

  function recomecar() {
    setNome("");
    setEmail("");
    setErros({});
    setEnviado(false);
  }

  const primeiroNome = nome.trim().split(/\s+/)[0];

  return (
    <section
      id="newsletter"
      aria-labelledby="titulo-newsletter"
      className="glass relative mx-auto mt-6 max-w-6xl overflow-hidden rounded-[2rem] px-6 py-10 sm:px-12 sm:py-14"
    >
      <Leaf
        className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 text-primaria/10"
        strokeWidth={1}
        aria-hidden="true"
      />

      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primaria uppercase">Newsletter</p>
          <h2
            id="titulo-newsletter"
            className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Calendário de plantio de {FLORICULTURA.cidade} e região na sua caixa de entrada
          </h2>
          <p className="mt-4 leading-relaxed text-ink-2">
            Uma vez por mês, o que semear, transplantar e podar em cada estação, para o clima da região, com
            as novidades da floricultura.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-2">
            {VANTAGENS.map((vantagem) => (
              <li key={vantagem} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primaria" aria-hidden="true" />
                {vantagem}
              </li>
            ))}
          </ul>
        </div>

        {enviado ? (
          <div role="status" className="rounded-2xl border border-primaria/30 bg-primaria-suave/60 p-6">
            <MailCheck className="h-8 w-8 text-primaria" aria-hidden="true" />
            <p className="mt-3 font-display text-2xl font-semibold text-ink">Tudo certo, {primeiroNome}!</p>
            <p className="mt-2 leading-relaxed text-ink-2">
              Inscrição registrada. O próximo calendário chega no início do mês, em {email.trim()}.
            </p>
            <button
              type="button"
              onClick={recomecar}
              className="mt-4 text-sm font-semibold text-primaria hover:underline"
            >
              Inscrever outro e-mail
            </button>
          </div>
        ) : (
          <div className="grid gap-5">
            <form onSubmit={enviar} noValidate className="grid gap-4">
              <div>
                <label htmlFor="newsletter-nome" className="text-sm font-semibold text-ink">
                  Nome
                </label>
                <input
                  id="newsletter-nome"
                  type="text"
                  value={nome}
                  onChange={(evento) => setNome(evento.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(erros.nome)}
                  aria-describedby={erros.nome ? "erro-newsletter-nome" : undefined}
                  className={classeCampo}
                />
                {erros.nome && (
                  <p id="erro-newsletter-nome" role="alert" className="mt-1.5 text-sm font-medium text-alerta">
                    {erros.nome}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="newsletter-email" className="text-sm font-semibold text-ink">
                  E-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(evento) => setEmail(evento.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(erros.email)}
                  aria-describedby={erros.email ? "erro-newsletter-email" : undefined}
                  className={classeCampo}
                />
                {erros.email && (
                  <p
                    id="erro-newsletter-email"
                    role="alert"
                    className="mt-1.5 text-sm font-medium text-alerta"
                  >
                    {erros.email}
                  </p>
                )}
              </div>

              <BotaoAcao type="submit" className="justify-self-start">
                Quero receber
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </BotaoAcao>
            </form>

            <p className="text-sm text-ink-3">
              Prefere conversar com a gente?{" "}
              <a
                href={LINK_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="font-semibold text-primaria underline underline-offset-4 hover:text-ink"
              >
                Chame no WhatsApp
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
