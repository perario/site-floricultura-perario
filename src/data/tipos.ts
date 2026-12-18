export type Categoria = "mudas" | "forracoes" | "ervas";

export const ORDEM_CATEGORIAS: Categoria[] = ["mudas", "forracoes", "ervas"];

export interface CategoriaInfo {
  id: Categoria;
  nome: string;
  descricao: string;
  exemplos: string[];
}

export const CATEGORIAS: Record<Categoria, CategoriaInfo> = {
  mudas: {
    id: "mudas",
    nome: "Mudas de horta",
    descricao: "Hortaliças para vasos, quintais e hortas em apartamento: da muda à colheita.",
    exemplos: ["Alface", "Tomate cereja", "Couve-manteiga"],
  },
  forracoes: {
    id: "forracoes",
    nome: "Forrações",
    descricao: "Plantas baixas que cobrem o solo, matam ervas daninhas e pedem pouca manutenção.",
    exemplos: ["Tapete-inglês", "Liriope", "Onze-horas"],
  },
  ervas: {
    id: "ervas",
    nome: "Ervas aromáticas",
    descricao: "Temperos frescos ao alcance da mão: luz, poda e rega para cada erva.",
    exemplos: ["Manjericão", "Alecrim", "Capim-santo"],
  },
};

export function ehCategoria(valor: string): valor is Categoria {
  return (ORDEM_CATEGORIAS as string[]).includes(valor);
}

export type TipoBloco = "p" | "h2" | "ul" | "dica";

export interface Bloco {
  tipo: TipoBloco;
  texto?: string;
  itens?: string[];
}

export interface Ficha {
  luz: string;
  rega: string;
  espacamento: string;
  plantio: string;
  colheita: string;
}

/** Tag de segurança da planta para pets e crianças. */
export interface Seguranca {
  nivel: "segura" | "atencao";
  texto: string;
}

export interface Post {
  slug: string;
  titulo: string;
  categoria: Categoria;
  resumo: string;
  /** Data no formato ISO: aaaa-mm-dd */
  data: string;
  /** Tempo de leitura em minutos */
  leitura: number;
  /** Nome do arquivo em src/assets/fotos/ */
  foto: string;
  fotoAlt: string;
  fotoLegenda: string;
  destaque?: boolean;
  tags: string[];
  seguranca: Seguranca;
  ficha: Ficha;
  conteudo: Bloco[];
}
