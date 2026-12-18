import { Component, type ErrorInfo, type ReactNode } from "react";

interface Estado {
  erro: Error | null;
}

/** Impede que um erro isolado deixe a página em branco. */
export class ErrorBoundary extends Component<{ children: ReactNode }, Estado> {
  state: Estado = { erro: null };

  static getDerivedStateFromError(erro: Error): Estado {
    return { erro };
  }

  componentDidCatch(erro: Error, info: ErrorInfo) {
    console.error("Erro na interface:", erro, info.componentStack);
  }

  render() {
    if (!this.state.erro) return this.props.children;

    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
          Algo não deu certo por aqui
        </h1>
        <p className="mt-4 leading-relaxed text-ink-2">
          Ocorreu um erro inesperado ao mostrar esta página. Recarregue para tentar de novo.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primaria px-5 py-2.5 text-[0.9375rem] font-semibold text-primaria-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
        >
          Recarregar página
        </button>
      </div>
    );
  }
}
