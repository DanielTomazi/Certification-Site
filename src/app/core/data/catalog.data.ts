import { Area, AreaId, CourseRecord, Profile, Tech, TechId, Track } from '../models/catalog.models';

/**
 * Fonte única dos dados do portfólio.
 * Para cadastrar um curso novo, adicione um item em COURSES:
 * totais, gráficos, filtros, busca e linha do tempo se atualizam sozinhos.
 */

export const PROFILE: Profile = {
  name: 'Daniel Tomazi de Oliveira',
  firstName: 'Daniel',
  role: 'Desenvolvedor de Software',
  headline: 'Construindo uma base sólida em engenharia de software, do hardware ao back-end.',
  location: 'Brasil',
  issuer: 'Alura',
  certificateUrl:
    'https://cursos.alura.com.br/user/daniel-tomazi-oliveira/fullCertificate/1ad554876a82b7ffefd1224ce0d9f7f1',
  // Preencha para exibir os botões (deixe vazio para ocultar)
  links: {
    github: '',
    linkedin: '',
    email: '',
  },
};

export const AREAS: Record<AreaId, Area> = {
  'back-end': {
    id: 'back-end',
    label: 'Back-end',
    color: '#7c83ff',
    description: 'Linguagens, APIs, orientação a objetos e ecossistemas de servidor.',
  },
  'front-end': {
    id: 'front-end',
    label: 'Front-end',
    color: '#ffb547',
    description: 'Interfaces web com HTML, CSS e JavaScript.',
  },
  fundamentos: {
    id: 'fundamentos',
    label: 'Fundamentos',
    color: '#34d399',
    description: 'Lógica, pensamento computacional e arquitetura de computadores.',
  },
  devops: {
    id: 'devops',
    label: 'DevOps & Infra',
    color: '#38bdf8',
    description: 'Terminal, versionamento e arquitetura de microsserviços.',
  },
  dados: {
    id: 'dados',
    label: 'Dados',
    color: '#f472b6',
    description: 'Modelagem e consulta de dados com SQL.',
  },
  design: {
    id: 'design',
    label: 'UX & Design',
    color: '#c084fc',
    description: 'Prototipação de interfaces no Figma.',
  },
  produtividade: {
    id: 'produtividade',
    label: 'Produtividade',
    color: '#4ade80',
    description: 'Planilhas, análise e automação com Excel.',
  },
};

export const TECH: Record<TechId, Tech> = {
  java: { id: 'java', label: 'Java', short: 'Jv', color: '#f89820' },
  spring: { id: 'spring', label: 'Spring Boot', short: 'Sp', color: '#6db33f' },
  maven: { id: 'maven', label: 'Maven', short: 'Mv', color: '#e0445e' },
  python: { id: 'python', label: 'Python', short: 'Py', color: '#4b8bbe' },
  c: { id: 'c', label: 'C', short: 'C', color: '#7986cb' },
  cpp: { id: 'cpp', label: 'C++', short: 'C++', color: '#3b82f6' },
  csharp: { id: 'csharp', label: 'C#', short: 'C#', color: '#a179dc' },
  php: { id: 'php', label: 'PHP', short: 'Php', color: '#8892bf' },
  js: { id: 'js', label: 'JavaScript', short: 'JS', color: '#f7df1e' },
  htmlcss: { id: 'htmlcss', label: 'HTML & CSS', short: '</>', color: '#f06529' },
  logic: { id: 'logic', label: 'Lógica & Computação', short: 'λ', color: '#34d399' },
  git: { id: 'git', label: 'Git & GitHub', short: 'Git', color: '#f05032' },
  linux: { id: 'linux', label: 'Linux', short: '$_', color: '#94a3b8' },
  cmd: { id: 'cmd', label: 'Windows CMD', short: 'C:\\', color: '#2b9af3' },
  arch: { id: 'arch', label: 'Microsserviços', short: 'μS', color: '#22d3ee' },
  sql: { id: 'sql', label: 'SQL & MySQL', short: 'SQL', color: '#00a3c4' },
  figma: { id: 'figma', label: 'Figma', short: 'Fg', color: '#a259ff' },
  excel: { id: 'excel', label: 'Excel', short: 'Xl', color: '#21a366' },
};

export const TRACKS: Track[] = [
  {
    id: 'zero',
    name: 'A partir do zero: iniciante em programação',
    shortName: 'A partir do zero',
    description:
      'Base sólida em lógica, arquitetura de computadores, terminal, HTML, CSS, JavaScript e versionamento com Git.',
    tech: 'logic',
    skills: ['Lógica', 'Arquitetura', 'Linux', 'HTML & CSS', 'JavaScript', 'Git'],
  },
  {
    id: 'java',
    name: 'Aprenda a programar em Java com Orientação a Objetos',
    shortName: 'Java com OO',
    description:
      'Do primeiro programa ao consumo de APIs, coleções, tratamento de erros e os pilares da orientação a objetos.',
    tech: 'java',
    skills: ['Java', 'Orientação a Objetos', 'Coleções', 'APIs', 'Exceções'],
  },
  {
    id: 'python',
    name: 'Aprenda a programar em Python com Orientação a Objetos',
    shortName: 'Python com OO',
    description: 'Criação de aplicações em Python, orientação a objetos aplicada e consumo de APIs.',
    tech: 'python',
    skills: ['Python', 'Orientação a Objetos', 'APIs'],
  },
  {
    id: 'cpp',
    name: 'Linguagem C++',
    shortName: 'C++',
    description:
      'STL, classes, herança, templates, testes de unidade com Catch2 e otimização de performance.',
    tech: 'cpp',
    skills: ['C++', 'STL', 'Templates', 'TDD', 'Performance'],
  },
  {
    id: 'c',
    name: 'Linguagem C',
    shortName: 'C',
    description:
      'Fundamentos e recursos avançados da linguagem que está na base de boa parte da computação moderna.',
    tech: 'c',
    skills: ['C', 'Ponteiros', 'Memória'],
  },
  {
    id: 'excel',
    name: 'Excel',
    shortName: 'Excel',
    description:
      'Funções, lógica booleana, gráficos, tabelas dinâmicas e automação de tarefas com Macros.',
    tech: 'excel',
    skills: ['Fórmulas', 'Tabelas dinâmicas', 'Gráficos', 'Macros'],
  },
];

export const COURSES: CourseRecord[] = [
  // Trilha: Linguagem C
  { title: 'C: conhecendo a Linguagem das Linguagens', start: '2024-01-22', end: '2024-01-22', hours: 8, area: 'back-end', tech: 'c', track: 'c' },
  { title: 'C: avançando na linguagem', start: '2024-01-22', end: '2024-02-01', hours: 8, area: 'back-end', tech: 'c', track: 'c' },
  { title: 'C: recursos avançados da linguagem', start: '2024-02-01', end: '2024-02-01', hours: 8, area: 'back-end', tech: 'c', track: 'c' },

  // Trilha: Python com Orientação a Objetos
  { title: 'Python: crie a sua primeira aplicação', start: '2024-01-02', end: '2024-01-02', hours: 8, area: 'back-end', tech: 'python', track: 'python' },
  { title: 'Python: aplicando a Orientação a Objetos', start: '2024-01-02', end: '2024-01-02', hours: 6, area: 'back-end', tech: 'python', track: 'python' },
  { title: 'Python: avance na Orientação a Objetos e consuma API', start: '2024-01-02', end: '2024-01-02', hours: 8, area: 'back-end', tech: 'python', track: 'python' },

  // Trilha: Java com Orientação a Objetos
  { title: 'Java: criando a sua primeira aplicação', start: '2023-07-19', end: '2023-07-21', hours: 8, area: 'back-end', tech: 'java', track: 'java' },
  { title: 'Java: trabalhando com listas e coleções de dados', start: '2023-07-21', end: '2023-08-25', hours: 8, area: 'back-end', tech: 'java', track: 'java' },
  { title: 'Java: consumindo API, gravando arquivos e lidando com erros', start: '2023-08-25', end: '2023-10-02', hours: 10, area: 'back-end', tech: 'java', track: 'java' },
  { title: 'Java: aplicando a Orientação a Objetos', start: '2023-07-28', end: '2023-08-07', hours: 10, area: 'back-end', tech: 'java', track: 'java' },

  // Trilha: Linguagem C++
  { title: 'C++: Conhecendo a linguagem e a STL', start: '2024-01-21', end: '2024-01-21', hours: 8, area: 'back-end', tech: 'cpp', track: 'cpp' },
  { title: 'Avançando com C++: entenda melhor a linguagem', start: '2024-01-21', end: '2024-01-21', hours: 10, area: 'back-end', tech: 'cpp', track: 'cpp' },
  { title: 'Orientação a Objetos com C++: Classes, métodos e atributos', start: '2024-01-22', end: '2024-01-22', hours: 10, area: 'back-end', tech: 'cpp', track: 'cpp' },
  { title: 'Orientação a Objetos com C++: trabalhando com herança', start: '2024-01-22', end: '2024-01-22', hours: 8, area: 'back-end', tech: 'cpp', track: 'cpp' },
  { title: 'Avançando com C++: Enum, templates e mais recursos', start: '2024-01-22', end: '2024-01-22', hours: 8, area: 'back-end', tech: 'cpp', track: 'cpp' },
  { title: 'C++ e TDD: testes de unidade com Catch2', start: '2024-01-22', end: '2024-01-22', hours: 8, area: 'back-end', tech: 'cpp', track: 'cpp' },
  { title: 'Avançando com C++: performance e otimização', start: '2024-01-22', end: '2024-01-22', hours: 8, area: 'back-end', tech: 'cpp', track: 'cpp' },

  // Trilha: A partir do zero
  { title: 'Lógica de programação: comece em lógica com o jogo Pong e JavaScript', start: '2023-03-14', end: '2023-04-19', hours: 6, area: 'fundamentos', tech: 'logic', track: 'zero' },
  { title: 'Lógica de programação: laços e listas com JavaScript', start: '2023-04-24', end: '2023-04-26', hours: 4, area: 'fundamentos', tech: 'logic', track: 'zero' },
  { title: 'Arquitetura de computadores: por trás de como seu programa funciona', start: '2023-04-26', end: '2023-06-30', hours: 8, area: 'fundamentos', tech: 'logic', track: 'zero' },
  { title: 'Linux I: conhecendo e utilizando o terminal', start: '2023-06-30', end: '2023-06-30', hours: 4, area: 'devops', tech: 'linux', track: 'zero' },
  { title: 'HTML e CSS: ambientes de desenvolvimento, estrutura de arquivos e tags', start: '2023-06-30', end: '2023-07-07', hours: 8, area: 'front-end', tech: 'htmlcss', track: 'zero' },
  { title: 'HTML e CSS: Classes, posicionamento e Flexbox', start: '2023-07-07', end: '2023-07-07', hours: 8, area: 'front-end', tech: 'htmlcss', track: 'zero' },
  { title: 'HTML e CSS: cabeçalho, footer e variáveis CSS', start: '2023-07-07', end: '2023-07-13', hours: 6, area: 'front-end', tech: 'htmlcss', track: 'zero' },
  { title: 'HTML e CSS: trabalhando com responsividade e publicação de projetos', start: '2023-07-13', end: '2023-07-13', hours: 6, area: 'front-end', tech: 'htmlcss', track: 'zero' },
  { title: 'JavaScript para Web: Crie páginas dinâmicas', start: '2023-07-13', end: '2023-07-19', hours: 10, area: 'front-end', tech: 'js', track: 'zero' },
  { title: 'Git e GitHub: repositório, commit e versões', start: '2023-07-18', end: '2023-07-19', hours: 8, area: 'devops', tech: 'git', track: 'zero' },

  // Trilha: Excel
  { title: 'Excel: domine o editor de planilhas', start: '2024-02-11', end: '2024-02-11', hours: 8, area: 'produtividade', tech: 'excel', track: 'excel' },
  { title: 'Funções com Excel: operações matemáticas e filtros', start: '2024-02-12', end: '2024-02-12', hours: 8, area: 'produtividade', tech: 'excel', track: 'excel' },
  { title: 'Recursos Visuais com Excel: explorando gráficos e formatos', start: '2024-02-12', end: '2024-02-12', hours: 8, area: 'produtividade', tech: 'excel', track: 'excel' },
  { title: 'Excel: aprendendo lógica booleana e busca por valores', start: '2024-02-12', end: '2024-02-12', hours: 8, area: 'produtividade', tech: 'excel', track: 'excel' },
  { title: 'Excel: utilizando tabelas dinâmicas e gráficos dinâmicos', start: '2024-02-12', end: '2024-02-12', hours: 8, area: 'produtividade', tech: 'excel', track: 'excel' },
  { title: 'Excel: automatizando tarefas com Macros', start: '2024-02-12', end: '2024-02-12', hours: 8, area: 'produtividade', tech: 'excel', track: 'excel' },

  // Cursos avulsos: Back-end
  { title: 'Certificação Java SE 7 Programmer I', start: '2024-02-01', end: '2024-02-01', hours: 8, area: 'back-end', tech: 'java', track: null },
  { title: 'Certificação Java SE 7 Programmer I: tipos de Dados', start: '2024-02-01', end: '2024-02-01', hours: 8, area: 'back-end', tech: 'java', track: null },
  { title: 'Certificação Java SE 7 Programmer I: Operadores', start: '2024-02-01', end: '2024-02-01', hours: 8, area: 'back-end', tech: 'java', track: null },
  { title: 'Java Collections: Dominando Listas, Sets e Mapas', start: '2023-10-05', end: '2023-10-05', hours: 20, area: 'back-end', tech: 'java', track: null },
  { title: 'Python: começando com a linguagem', start: '2023-10-03', end: '2023-10-05', hours: 12, area: 'back-end', tech: 'python', track: null },
  { title: 'Maven: gerenciamento de dependências e build de aplicações Java', start: '2023-10-04', end: '2024-01-02', hours: 8, area: 'back-end', tech: 'maven', track: null },
  { title: 'Spring Boot 3: desenvolva uma API Rest em Java', start: '2023-10-04', end: '2024-01-02', hours: 10, area: 'back-end', tech: 'spring', track: null },
  { title: 'C#: criando sua primeira aplicação', start: '2024-04-19', end: '2024-04-20', hours: 8, area: 'back-end', tech: 'csharp', track: null },
  { title: 'Lógica de programação: mergulhe em programação com JavaScript', start: '2024-03-12', end: '2024-03-13', hours: 6, area: 'fundamentos', tech: 'logic', track: null },
  { title: 'Lógica de programação: explore funções e listas', start: '2024-03-13', end: '2024-08-13', hours: 6, area: 'fundamentos', tech: 'logic', track: null },
  { title: 'PHP: criando sua aplicação', start: '2024-11-18', end: '2024-12-16', hours: 8, area: 'back-end', tech: 'php', track: null },
  { title: 'Pensamento computacional: fundamentos da computação e lógica de programação', start: '2025-09-16', end: '2025-09-30', hours: 8, area: 'fundamentos', tech: 'logic', track: null },
  { title: 'Carreira Desenvolvimento Back-End Java: Boas-vindas e primeiros passos', start: '2025-09-16', end: '2025-09-16', hours: 1, area: 'back-end', tech: 'java', track: null },

  // Cursos avulsos: Front-end
  { title: 'HTML e CSS: praticando HTML/CSS', start: '2024-01-02', end: '2024-01-02', hours: 8, area: 'front-end', tech: 'htmlcss', track: null },

  // Cursos avulsos: DevOps
  { title: 'Microsserviços na prática: entendendo a tomada de decisões', start: '2023-10-05', end: '2024-01-02', hours: 8, area: 'devops', tech: 'arch', track: null },
  { title: 'Windows Prompt: utilizando o CMD', start: '2023-07-19', end: '2023-07-19', hours: 8, area: 'devops', tech: 'cmd', track: null },

  // Cursos avulsos: UX & Design
  { title: 'Figma: construindo o layout do seu site mobile', start: '2023-03-20', end: '2023-10-02', hours: 10, area: 'design', tech: 'figma', track: null },

  // Cursos avulsos: Dados
  { title: 'SQL com MySQL: manipule e consulte dados', start: '2023-02-04', end: '2023-06-30', hours: 12, area: 'dados', tech: 'sql', track: null },
];
