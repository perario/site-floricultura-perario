/**
 * FOTOS DO SEU COMPUTADOR
 * -----------------------
 * 1. Copie suas fotos para a pasta  src/assets/fotos/
 * 2. Use os MESMOS nomes de arquivo das postagens (campo "foto" em src/data/posts*.ts)
 *    ou troque o nome ali pelo nome do seu arquivo.
 *
 * Formatos aceitos: .jpg, .jpeg, .png, .webp
 * Se uma foto não for encontrada, o site mostra um marcador com o nome do arquivo faltante.
 */
const arquivos = import.meta.glob("../assets/fotos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const porNome = new Map<string, string>(
  Object.entries(arquivos).map(([caminho, url]) => [
    caminho.split("/").pop()?.toLowerCase() ?? caminho,
    url,
  ]),
);

/** Nomes dos arquivos encontrados na pasta de fotos. */
export const FOTOS_DISPONIVEIS: string[] = [...porNome.keys()].sort();

/** Devolve a URL da foto pelo nome do arquivo (ex.: "alface.jpg"). */
export function resolverFoto(nome: string): string | undefined {
  return porNome.get(nome.toLowerCase());
}

/** Marcador exibido quando a foto ainda não foi adicionada. */
export function marcadorFoto(nome: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600"><rect width="900" height="600" fill="#d3e6d6"/><g fill="none" stroke="#2d6a4b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(425 190)"><path d="M0 120c0-72 48-120 120-132-6 78-56 126-120 132Z"/><path d="M0 120c24-42 55-73 91-91"/></g><text x="450" y="410" text-anchor="middle" font-family="system-ui, sans-serif" font-size="26" fill="#3f5148">Foto: ${nome}</text><text x="450" y="446" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="#58695f">Adicione em src/assets/fotos</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** URL final da foto: a sua, ou o marcador. */
export function fotoOuMarcador(nome: string): string {
  return resolverFoto(nome) ?? marcadorFoto(nome);
}
