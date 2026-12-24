<div align="center">

# Certificações · Daniel Tomazi de Oliveira

Portfólio interativo com todos os cursos e trilhas que concluí na Alura: **51 cursos, 415 horas, 6 trilhas e 18 tecnologias**, com busca instantânea, filtros compartilháveis por URL, gráficos feitos à mão em SVG e uma linha do tempo dos estudos.

![Angular](https://img.shields.io/badge/Angular-22-dd0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-design%20tokens-cc6699?logo=sass&logoColor=white)
![Sem bibliotecas de UI](https://img.shields.io/badge/UI-100%25%20autoral-7c6cff)

</div>

## Sumário

- [Tour pela aplicação](#tour-pela-aplicação)
- [Recursos de front-end](#recursos-de-front-end)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como rodar](#como-rodar)
- [Como adicionar um curso](#como-adicionar-um-curso)
- [Deploy na Vercel](#deploy-na-vercel)
- [Publicar no GitHub Pages](#publicar-no-github-pages)

## Tour pela aplicação

### Página inicial

![Página inicial](docs/screenshots/01-inicio.webp)

O topo apresenta o perfil com uma palavra que alterna em animação ("Back-end", "Java", "C++"...) e uma órbita de tecnologias que gira em volta das iniciais. Os contadores de cursos, horas e trilhas sobem do zero quando entram na tela. O fundo combina blobs de cor desfocados, uma grade sutil e textura de ruído, e a barra no topo da página mostra o progresso da rolagem.

### Destaques em bento grid

![Destaques](docs/screenshots/02-destaques.webp)

Logo abaixo, uma faixa infinita de tecnologias e um **bento grid** resumem os números: total de horas com uma mini linha de evolução que se desenha sozinha, mês de maior dedicação, curso mais longo e as trilhas em destaque. Os cards têm efeito de **spotlight**, uma luz que segue o cursor, e uma leve inclinação 3D.

### Busca rápida (Ctrl + K)

![Busca rápida](docs/screenshots/03-busca-rapida.webp)

Uma **paleta de comandos** no estilo de editores de código abre com `Ctrl + K` (ou `⌘ + K`) ou com `/`. A busca é aproximada (fuzzy), ignora acentos e destaca as letras encontradas. Ela procura cursos, trilhas, páginas e ações (trocar tema, exportar CSV), e o painel da direita mostra uma prévia do item selecionado. Tudo funciona pelo teclado. Com `?` aparece a lista completa de atalhos, como `T` para o tema e `G` seguido de uma letra para navegar.

### Catálogo de cursos

![Catálogo de cursos](docs/screenshots/04-cursos.webp)

O catálogo reúne os 51 cursos com busca, filtros por área, tecnologia, trilha e ano, quatro ordenações, agrupamento por ano ou área e visualização em grade ou lista. **Todos os filtros ficam na URL**, então dá para copiar o link de uma busca e enviar para alguém. Os filtros ativos aparecem como etiquetas removíveis, e o resultado pode ser exportado em CSV (abre direto no Excel).

### Detalhe do curso

![Detalhe do curso](docs/screenshots/05-detalhe-curso.webp)

Clicar em um curso abre um **painel lateral com rota própria** (`/cursos/nome-do-curso`): o endereço pode ser compartilhado e o botão Voltar do navegador fecha o painel. Ele mostra datas, carga horária, a posição do curso dentro da trilha e cursos relacionados. As setas `←` e `→` passam para o curso anterior ou seguinte, e `Esc` fecha.

### Página da trilha

![Página da trilha](docs/screenshots/06-trilha.webp)

Cada trilha tem uma página com as competências trabalhadas, indicadores (cursos, horas, dias de estudo, conclusão), um **cronograma em formato de Gantt** que mostra quando cada curso foi feito e a sequência dos cursos em etapas. No fim, atalhos levam à trilha anterior e à próxima.

### Jornada de aprendizado

![Jornada](docs/screenshots/07-jornada.webp)

A página de jornada transforma os dados em visualizações, todas feitas à mão em SVG, sem biblioteca de gráficos:

- **Horas acumuladas:** gráfico em degraus com marcos das trilhas e uma mira que segue o mouse (também navegável pelas setas do teclado), com dica mostrando o curso, a data e o total até ali.
- **Mapa de atividade:** calendário no estilo do GitHub, com a intensidade de cada dia conforme as horas estudadas.
- **Horas por área:** gráfico de rosca interativo; passar o mouse sobre uma fatia ou sobre a legenda destaca a área.
- **Horas por tecnologia:** barras que se preenchem quando entram na tela, e uma linha do tempo ano a ano.

Os gráficos são carregados sob demanda com `@defer`, mostrando um esqueleto animado até chegarem à tela.

### Tema claro

![Tema claro](docs/screenshots/08-tema-claro.webp)

O tema claro e o escuro são construídos sobre os mesmos design tokens. A troca acontece com uma **transição circular** que se expande a partir do botão (View Transitions API), a escolha fica salva no navegador e, na primeira visita, o site segue a preferência do sistema.

### Versão mobile

<p align="center">
  <img src="docs/screenshots/09-mobile-inicio.webp" alt="Início no celular" width="260">
  &nbsp;
  <img src="docs/screenshots/10-mobile-menu.webp" alt="Menu no celular" width="260">
  &nbsp;
  <img src="docs/screenshots/11-mobile-curso.webp" alt="Curso no celular" width="260">
</p>

No celular o layout é reorganizado, não apenas encolhido: o menu abre em tela cheia com uma revelação circular e links que entram em sequência, as trilhas em destaque viram um carrossel com encaixe, e o detalhe do curso vira uma **folha inferior que pode ser arrastada para baixo** para fechar. A barra de navegação some ao rolar para baixo e volta ao rolar para cima.

## Recursos de front-end

| Recurso | Como foi feito |
| --- | --- |
| Estado reativo | Signals (`signal`, `computed`, `effect`), componentes standalone, `OnPush` e Angular sem zone.js |
| Filtros na URL | Query params convertidos em signals com `toSignal`, de modo que link, histórico e tela ficam sincronizados |
| Rotas aninhadas | Painel do curso como rota filha, carregamento sob demanda das páginas e títulos por rota |
| Transições de página | View Transitions API integrada ao router, com transição circular na troca de tema |
| Busca aproximada | Algoritmo próprio de fuzzy match com pontuação e realce seguro, sem `innerHTML` |
| Gráficos | SVG gerado a partir dos dados, com busca binária para o hover, acessível pelo teclado |
| Animações por rolagem | Diretivas com `IntersectionObserver` para revelar elementos e animar contadores |
| Interações por ponteiro | Spotlight e inclinação 3D nos cards, arraste para fechar a folha no celular |
| Layout responsivo | Container queries, CSS Grid com `dense` e componentes que mudam de forma no mobile |
| Acessibilidade | Link para pular ao conteúdo, foco visível, atalhos de teclado, `aria-*` e respeito a `prefers-reduced-motion` |
| Desempenho | Blocos `@defer`, lazy loading de rotas e imagens em WebP na documentação |

## Tecnologias

- [Angular 22](https://angular.dev) com componentes standalone, signals e o novo control flow (`@if`, `@for`, `@defer`)
- TypeScript em modo estrito
- SCSS organizado em tokens, base, componentes e animações
- Nenhuma biblioteca de UI ou de gráficos: ícones, gráficos e componentes são autorais

## Estrutura do projeto

```
src/
├── index.html
├── styles.scss                  estilos globais (importa os parciais abaixo)
├── styles/
│   ├── _tokens.scss             cores, sombras e raios dos temas claro e escuro
│   ├── _base.scss               reset, tipografia e utilitários
│   ├── _components.scss         botões, chips, painéis e campos
│   └── _motion.scss             animações e view transitions
└── app/
    ├── app.config.ts            providers e configuração do router
    ├── app.routes.ts            rotas da aplicação
    ├── core/
    │   ├── data/                ★ catalog.data.ts: perfil, áreas, tecnologias, trilhas e cursos
    │   ├── models/              tipos do catálogo
    │   ├── services/            catálogo, tema, toasts, compartilhamento e estado da UI
    │   └── utils/               datas e busca de texto
    ├── layout/                  cabeçalho, rodapé, fundo, paleta de comandos e atalhos
    ├── shared/                  componentes e diretivas reutilizáveis
    └── features/
        ├── home/                página inicial (hero, faixa de tecnologias, bento)
        ├── courses/             catálogo e painel de detalhe do curso
        ├── tracks/              lista de trilhas e página de cada trilha
        ├── journey/             gráficos e linha do tempo
        └── not-found/           página 404
```

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) 22.22, 24.15 ou 26+.

```bash
npm install
npm start
```

A aplicação abre em `http://localhost:4200` e recarrega a cada alteração.

| Comando | O que faz |
| --- | --- |
| `npm start` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `dist/certification-site/browser` |
| `npm run build:pages` | Build pronto para o GitHub Pages |
| `npm run format` | Formata o código com Prettier |

## Como adicionar um curso

Todos os dados ficam em [`src/app/core/data/catalog.data.ts`](src/app/core/data/catalog.data.ts). Para incluir um curso, adicione uma linha em `COURSES`:

```ts
{ title: 'Nome do curso', start: '2026-01-10', end: '2026-01-15', hours: 8, area: 'back-end', tech: 'java', track: null },
```

- `area`: uma das chaves de `AREAS` (`back-end`, `front-end`, `fundamentos`, `devops`, `dados`, `design`, `produtividade`).
- `tech`: uma das chaves de `TECH`. Para uma tecnologia nova, inclua-a em `TECH` e no tipo `TechId`.
- `track`: o id de uma trilha de `TRACKS`, ou `null` para curso avulso.

Totais, gráficos, filtros, cronogramas e linha do tempo são recalculados automaticamente. O TypeScript aponta erro se alguma chave estiver errada.

Para exibir GitHub, LinkedIn e e-mail no rodapé, preencha `PROFILE.links` no mesmo arquivo. Links vazios ficam ocultos.

## Deploy na Vercel

O arquivo [`vercel.json`](vercel.json) já traz toda a configuração:

- instala com `npm ci`, roda `npm run build` e publica `dist/certification-site/browser`;
- redireciona qualquer rota para o `index.html`, então endereços como `/cursos/...` ou `/trilhas/java` funcionam ao recarregar ou abrir um link direto;
- guarda JS e CSS em cache por um ano (os nomes têm hash e mudam a cada build) e nunca guarda o `index.html`;
- adiciona cabeçalhos básicos de segurança.

Para publicar, importe o repositório em [vercel.com/new](https://vercel.com/new) e clique em **Deploy**, sem alterar nada. Cada push na `main` gera um novo deploy, e cada pull request ganha uma URL de prévia.

## Publicar no GitHub Pages

1. Gere o build:

   ```bash
   npm run build:pages
   ```

   O script usa `--base-href /Certification-Site/` (o nome do repositório) e cria um `404.html` para que as rotas funcionem ao recarregar a página. Se o repositório tiver outro nome, ajuste o script em `package.json`.

2. Publique o conteúdo de `dist/certification-site/browser`, por exemplo numa branch `gh-pages` ou com uma GitHub Action de Pages.
3. Em **Settings › Pages**, selecione a origem escolhida. O site fica em `https://<seu-usuario>.github.io/Certification-Site/`.

---

<sub>Os dados dos cursos vêm do certificado completo publicado na Alura.</sub>
