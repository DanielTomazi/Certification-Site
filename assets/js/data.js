/**
 * Dados do portfólio de certificações.
 * Para adicionar um curso novo, basta incluir um objeto em COURSES.
 *   - start / end: datas no formato AAAA-MM-DD (end = data de conclusão)
 *   - area: uma das chaves de AREAS
 *   - tech: uma das chaves de TECH
 *   - track: id de uma trilha em TRACKS (ou null para cursos avulsos)
 */

window.PROFILE = {
  name: "Daniel Tomazi de Oliveira",
  firstName: "Daniel",
  role: "Desenvolvedor de Software",
  location: "Brasil",
  issuer: "Alura",
  certificateUrl:
    "https://cursos.alura.com.br/user/daniel-tomazi-oliveira/fullCertificate/1ad554876a82b7ffefd1224ce0d9f7f1",
  // Preencha para exibir os botões no topo e no rodapé (deixe "" para ocultar)
  links: {
    github: "",
    linkedin: "",
    email: "",
  },
};

window.AREAS = {
  "back-end": { label: "Back-end", color: "#6366f1" },
  "front-end": { label: "Front-end", color: "#f59e0b" },
  fundamentos: { label: "Fundamentos", color: "#10b981" },
  devops: { label: "DevOps & Infra", color: "#06b6d4" },
  dados: { label: "Dados", color: "#ec4899" },
  design: { label: "UX & Design", color: "#a855f7" },
  produtividade: { label: "Produtividade", color: "#22c55e" },
};

window.TECH = {
  java: { label: "Java", short: "Jv", color: "#e76f00" },
  spring: { label: "Spring Boot", short: "Sp", color: "#6db33f" },
  maven: { label: "Maven", short: "Mv", color: "#c71a36" },
  python: { label: "Python", short: "Py", color: "#3776ab" },
  c: { label: "C", short: "C", color: "#5c6bc0" },
  cpp: { label: "C++", short: "C++", color: "#00599c" },
  csharp: { label: "C#", short: "C#", color: "#7c4dff" },
  php: { label: "PHP", short: "Php", color: "#777bb3" },
  js: { label: "JavaScript", short: "JS", color: "#d4b106" },
  htmlcss: { label: "HTML & CSS", short: "</>", color: "#e34f26" },
  logic: { label: "Lógica & Computação", short: "λ", color: "#10b981" },
  git: { label: "Git & GitHub", short: "Git", color: "#f05032" },
  linux: { label: "Linux", short: "$_", color: "#475569" },
  cmd: { label: "Windows CMD", short: "C:\\", color: "#0078d4" },
  arch: { label: "Microsserviços", short: "μS", color: "#0891b2" },
  sql: { label: "SQL & MySQL", short: "SQL", color: "#00758f" },
  figma: { label: "Figma", short: "Fg", color: "#a259ff" },
  excel: { label: "Excel", short: "Xl", color: "#217346" },
};

window.TRACKS = [
  {
    id: "zero",
    name: "A partir do zero: iniciante em programação",
    description:
      "Base sólida em lógica, arquitetura de computadores, terminal, HTML, CSS, JavaScript e versionamento com Git.",
    tech: "logic",
  },
  {
    id: "java",
    name: "Aprenda a programar em Java com Orientação a Objetos",
    description:
      "Do primeiro programa ao consumo de APIs, coleções, tratamento de erros e os pilares da orientação a objetos.",
    tech: "java",
  },
  {
    id: "python",
    name: "Aprenda a programar em Python com Orientação a Objetos",
    description:
      "Criação de aplicações em Python, orientação a objetos aplicada e consumo de APIs.",
    tech: "python",
  },
  {
    id: "cpp",
    name: "Linguagem C++",
    description:
      "STL, classes, herança, templates, testes de unidade com Catch2 e otimização de performance.",
    tech: "cpp",
  },
  {
    id: "c",
    name: "Linguagem C",
    description:
      "Fundamentos e recursos avançados da linguagem que está na base de boa parte da computação moderna.",
    tech: "c",
  },
  {
    id: "excel",
    name: "Excel",
    description:
      "Funções, lógica booleana, gráficos, tabelas dinâmicas e automação de tarefas com Macros.",
    tech: "excel",
  },
];

window.COURSES = [
  // ── Trilha: Linguagem C ─────────────────────────────────────────────
  { title: "C: conhecendo a Linguagem das Linguagens", start: "2024-01-22", end: "2024-01-22", hours: 8, area: "back-end", tech: "c", track: "c" },
  { title: "C: avançando na linguagem", start: "2024-01-22", end: "2024-02-01", hours: 8, area: "back-end", tech: "c", track: "c" },
  { title: "C: recursos avançados da linguagem", start: "2024-02-01", end: "2024-02-01", hours: 8, area: "back-end", tech: "c", track: "c" },

  // ── Trilha: Python com Orientação a Objetos ─────────────────────────
  { title: "Python: crie a sua primeira aplicação", start: "2024-01-02", end: "2024-01-02", hours: 8, area: "back-end", tech: "python", track: "python" },
  { title: "Python: aplicando a Orientação a Objetos", start: "2024-01-02", end: "2024-01-02", hours: 6, area: "back-end", tech: "python", track: "python" },
  { title: "Python: avance na Orientação a Objetos e consuma API", start: "2024-01-02", end: "2024-01-02", hours: 8, area: "back-end", tech: "python", track: "python" },

  // ── Trilha: Java com Orientação a Objetos ───────────────────────────
  { title: "Java: criando a sua primeira aplicação", start: "2023-07-19", end: "2023-07-21", hours: 8, area: "back-end", tech: "java", track: "java" },
  { title: "Java: trabalhando com listas e coleções de dados", start: "2023-07-21", end: "2023-08-25", hours: 8, area: "back-end", tech: "java", track: "java" },
  { title: "Java: consumindo API, gravando arquivos e lidando com erros", start: "2023-08-25", end: "2023-10-02", hours: 10, area: "back-end", tech: "java", track: "java" },
  { title: "Java: aplicando a Orientação a Objetos", start: "2023-07-28", end: "2023-08-07", hours: 10, area: "back-end", tech: "java", track: "java" },

  // ── Trilha: Linguagem C++ ───────────────────────────────────────────
  { title: "C++: Conhecendo a linguagem e a STL", start: "2024-01-21", end: "2024-01-21", hours: 8, area: "back-end", tech: "cpp", track: "cpp" },
  { title: "Avançando com C++: entenda melhor a linguagem", start: "2024-01-21", end: "2024-01-21", hours: 10, area: "back-end", tech: "cpp", track: "cpp" },
  { title: "Orientação a Objetos com C++: Classes, métodos e atributos", start: "2024-01-22", end: "2024-01-22", hours: 10, area: "back-end", tech: "cpp", track: "cpp" },
  { title: "Orientação a Objetos com C++: trabalhando com herança", start: "2024-01-22", end: "2024-01-22", hours: 8, area: "back-end", tech: "cpp", track: "cpp" },
  { title: "Avançando com C++: Enum, templates e mais recursos", start: "2024-01-22", end: "2024-01-22", hours: 8, area: "back-end", tech: "cpp", track: "cpp" },
  { title: "C++ e TDD: testes de unidade com Catch2", start: "2024-01-22", end: "2024-01-22", hours: 8, area: "back-end", tech: "cpp", track: "cpp" },
  { title: "Avançando com C++: performance e otimização", start: "2024-01-22", end: "2024-01-22", hours: 8, area: "back-end", tech: "cpp", track: "cpp" },

  // ── Trilha: A partir do zero ────────────────────────────────────────
  { title: "Lógica de programação: comece em lógica com o jogo Pong e JavaScript", start: "2023-03-14", end: "2023-04-19", hours: 6, area: "fundamentos", tech: "logic", track: "zero" },
  { title: "Lógica de programação: laços e listas com JavaScript", start: "2023-04-24", end: "2023-04-26", hours: 4, area: "fundamentos", tech: "logic", track: "zero" },
  { title: "Arquitetura de computadores: por trás de como seu programa funciona", start: "2023-04-26", end: "2023-06-30", hours: 8, area: "fundamentos", tech: "logic", track: "zero" },
  { title: "Linux I: conhecendo e utilizando o terminal", start: "2023-06-30", end: "2023-06-30", hours: 4, area: "devops", tech: "linux", track: "zero" },
  { title: "HTML e CSS: ambientes de desenvolvimento, estrutura de arquivos e tags", start: "2023-06-30", end: "2023-07-07", hours: 8, area: "front-end", tech: "htmlcss", track: "zero" },
  { title: "HTML e CSS: Classes, posicionamento e Flexbox", start: "2023-07-07", end: "2023-07-07", hours: 8, area: "front-end", tech: "htmlcss", track: "zero" },
  { title: "HTML e CSS: cabeçalho, footer e variáveis CSS", start: "2023-07-07", end: "2023-07-13", hours: 6, area: "front-end", tech: "htmlcss", track: "zero" },
  { title: "HTML e CSS: trabalhando com responsividade e publicação de projetos", start: "2023-07-13", end: "2023-07-13", hours: 6, area: "front-end", tech: "htmlcss", track: "zero" },
  { title: "JavaScript para Web: Crie páginas dinâmicas", start: "2023-07-13", end: "2023-07-19", hours: 10, area: "front-end", tech: "js", track: "zero" },
  { title: "Git e GitHub: repositório, commit e versões", start: "2023-07-18", end: "2023-07-19", hours: 8, area: "devops", tech: "git", track: "zero" },

  // ── Trilha: Excel ───────────────────────────────────────────────────
  { title: "Excel: domine o editor de planilhas", start: "2024-02-11", end: "2024-02-11", hours: 8, area: "produtividade", tech: "excel", track: "excel" },
  { title: "Funções com Excel: operações matemáticas e filtros", start: "2024-02-12", end: "2024-02-12", hours: 8, area: "produtividade", tech: "excel", track: "excel" },
  { title: "Recursos Visuais com Excel: explorando gráficos e formatos", start: "2024-02-12", end: "2024-02-12", hours: 8, area: "produtividade", tech: "excel", track: "excel" },
  { title: "Excel: aprendendo lógica booleana e busca por valores", start: "2024-02-12", end: "2024-02-12", hours: 8, area: "produtividade", tech: "excel", track: "excel" },
  { title: "Excel: utilizando tabelas dinâmicas e gráficos dinâmicos", start: "2024-02-12", end: "2024-02-12", hours: 8, area: "produtividade", tech: "excel", track: "excel" },
  { title: "Excel: automatizando tarefas com Macros", start: "2024-02-12", end: "2024-02-12", hours: 8, area: "produtividade", tech: "excel", track: "excel" },

  // ── Cursos avulsos: Back-end ────────────────────────────────────────
  { title: "Certificação Java SE 7 Programmer I", start: "2024-02-01", end: "2024-02-01", hours: 8, area: "back-end", tech: "java", track: null },
  { title: "Certificação Java SE 7 Programmer I: tipos de Dados", start: "2024-02-01", end: "2024-02-01", hours: 8, area: "back-end", tech: "java", track: null },
  { title: "Certificação Java SE 7 Programmer I: Operadores", start: "2024-02-01", end: "2024-02-01", hours: 8, area: "back-end", tech: "java", track: null },
  { title: "Java Collections: Dominando Listas, Sets e Mapas", start: "2023-10-05", end: "2023-10-05", hours: 20, area: "back-end", tech: "java", track: null },
  { title: "Python: começando com a linguagem", start: "2023-10-03", end: "2023-10-05", hours: 12, area: "back-end", tech: "python", track: null },
  { title: "Maven: gerenciamento de dependências e build de aplicações Java", start: "2023-10-04", end: "2024-01-02", hours: 8, area: "back-end", tech: "maven", track: null },
  { title: "Spring Boot 3: desenvolva uma API Rest em Java", start: "2023-10-04", end: "2024-01-02", hours: 10, area: "back-end", tech: "spring", track: null },
  { title: "C#: criando sua primeira aplicação", start: "2024-04-19", end: "2024-04-20", hours: 8, area: "back-end", tech: "csharp", track: null },
  { title: "Lógica de programação: mergulhe em programação com JavaScript", start: "2024-03-12", end: "2024-03-13", hours: 6, area: "fundamentos", tech: "logic", track: null },
  { title: "Lógica de programação: explore funções e listas", start: "2024-03-13", end: "2024-08-13", hours: 6, area: "fundamentos", tech: "logic", track: null },
  { title: "PHP: criando sua aplicação", start: "2024-11-18", end: "2024-12-16", hours: 8, area: "back-end", tech: "php", track: null },
  { title: "Pensamento computacional: fundamentos da computação e lógica de programação", start: "2025-09-16", end: "2025-09-30", hours: 8, area: "fundamentos", tech: "logic", track: null },
  { title: "Carreira Desenvolvimento Back-End Java: Boas-vindas e primeiros passos", start: "2025-09-16", end: "2025-09-16", hours: 1, area: "back-end", tech: "java", track: null },

  // ── Cursos avulsos: Front-end ───────────────────────────────────────
  { title: "HTML e CSS: praticando HTML/CSS", start: "2024-01-02", end: "2024-01-02", hours: 8, area: "front-end", tech: "htmlcss", track: null },

  // ── Cursos avulsos: DevOps ──────────────────────────────────────────
  { title: "Microsserviços na prática: entendendo a tomada de decisões", start: "2023-10-05", end: "2024-01-02", hours: 8, area: "devops", tech: "arch", track: null },
  { title: "Windows Prompt: utilizando o CMD", start: "2023-07-19", end: "2023-07-19", hours: 8, area: "devops", tech: "cmd", track: null },

  // ── Cursos avulsos: UX & Design ─────────────────────────────────────
  { title: "Figma: construindo o layout do seu site mobile", start: "2023-03-20", end: "2023-10-02", hours: 10, area: "design", tech: "figma", track: null },

  // ── Cursos avulsos: Dados ───────────────────────────────────────────
  { title: "SQL com MySQL: manipule e consulte dados", start: "2023-02-04", end: "2023-06-30", hours: 12, area: "dados", tech: "sql", track: null },
];
