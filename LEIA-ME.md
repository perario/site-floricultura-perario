# Floricultura Pera Rio — blog

Site em formato de blog para a floricultura: **mudas de horta**, **forrações** e **ervas aromáticas**.
Visual minimalista com glassmorphism, fundo verde-folha e acessibilidade em destaque.

## Como rodar

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:5173
npm run build    # gera o site pronto em dist/index.html (um único arquivo, com as fotos embutidas)
```

## Dados da loja

Nome, endereço, WhatsApp, redes e horário ficam em **um só arquivo**: `src/data/floricultura.ts`.
Altere ali e o site inteiro se atualiza (cabeçalho, seção "Visite", rodapé e links).

- O relógio de "Aberto agora / Fechado agora" segue o expediente informado nesse arquivo
  e usa sempre o horário de Itaúna, mesmo para quem acessa de outro estado.
- O botão "Ver mapa" só carrega o Google Maps quando o visitante clica; o botão "Como chegar"
  abre o Google Maps em nova aba.

## Como colocar as suas fotos

1. Abra a pasta `src/assets/fotos/`.
2. Copie as fotos do seu computador para lá, **substituindo os arquivos de mesmo nome**:
   `hero.jpg`, `alface.jpg`, `tomate-cereja.jpg`, `couve-manteiga.jpg`, `tapete-ingles.jpg`,
   `liriope.jpg`, `onze-horas.jpg`, `manjericao.jpg`, `alecrim-tomilho.jpg`, `capim-santo.jpg`.
   Formatos aceitos: `.jpg`, `.jpeg`, `.png`, `.webp`.
3. Para usar outros nomes, troque o campo `foto: "alface.jpg"` da postagem.

Se uma foto não for encontrada, o site mostra um marcador com o nome do arquivo que falta.

> Dica: use fotos de uns 1200 px de largura. Como tudo é embutido no `dist/index.html`,
> fotos muito pesadas deixam o arquivo final grande.

## Como editar as postagens

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/postsMudas.ts` | Artigos de mudas de horta |
| `src/data/postsForracoes.ts` | Artigos de forrações |
| `src/data/postsErvas.ts` | Artigos de ervas aromáticas |
| `src/data/tipos.ts` | Nomes e descrições das categorias |

Cada postagem tem título, resumo, data, tempo de leitura, foto, texto alternativo, tags,
**tag de segurança** (`seguranca`: segura ou atenção para pets e crianças) e a **ficha da muda**
(luz, rega, espaçamento, plantio e colheita). O artigo marcado com `destaque: true` aparece em
destaque na página inicial.

## Acessibilidade

- Botão **Acessibilidade** no topo: tamanho da letra (87,5% a 125%), quatro temas
  (verde-folha, areia, azul-sereno e alto contraste) e redução de animações.
  As escolhas ficam salvas no navegador.
- Navegação completa por teclado, link "Pular para o conteúdo", foco visível e foco
  levado ao título a cada troca de página.
- Textos alternativos em todas as fotos, rótulos em todos os campos e avisos por
  `aria-live` nos resultados de busca.

Para trocar as cores de um tema, edite as variáveis no início de `src/index.css`.

## Tags de segurança

- `index.html`: `Content-Security-Policy`, `X-Content-Type-Options` e `Referrer`.
  A política atual é uma base: bloqueia plugins, carregamentos sem criptografia (exceto o servidor
  local de desenvolvimento) e o envio do formulário para outros endereços. Em produção, repita esses
  cabeçalhos na resposta do servidor (são mais fortes que a versão `<meta>`) e, se possível, restrinja
  `script-src` e `style-src` apenas aos hosts que você realmente usa.
- Links externos usam `rel="noopener noreferrer"`.
- Fotos com `loading="lazy"` e `decoding="async"`.

Se for acrescentar um serviço externo que rode dentro de um quadro (mapa, chat, vídeo), o endereço
precisa estar permitido em `frame-src` da política em `index.html`.

## Conteúdo de exemplo

Os artigos, as fichas de cultivo e os selos de segurança das plantas são conteúdo de exemplo:
revise antes de publicar. O formulário de newsletter apenas simula o envio; conecte-o ao seu
serviço de e-mail.

## Sobre o Angular

Este projeto foi gerado em **React + Vite**, porque o ambiente de build não disponibiliza Angular.
A estrutura é dividida em componentes e dados separados, o que facilita uma conversão posterior.
