import avatarImg from "../assets/images/avatar.png";
import senacHorasImg from "../assets/images/project-senac-horas.jpg";
import senacHorasLogo from "../assets/images/projects-logo/logoSenac+.svg";
import mattplayImg from "../assets/images/project-mattplay.jpg";
import mattplayLogo from "../assets/images/projects-logo/logomattplay.svg";
import alertaRiskImg from "../assets/images/project-alertaRisk.jpg";
import alertaRiskLogo from "../assets/images/projects-logo/logoAlertaRisk.svg";

export type SectionId = "inicio" | "projetos" | "sobre" | "stack" | "contato";

export interface NavLinkItem {
  id: Exclude<SectionId, "inicio" | "contato">;
  label: string;
  href: string;
}

export interface ProjectItem {
  id: "horas" | "mattplay" | "alertarisk";
  eyebrow: string;
  title: string;
  logo?: string;
  summary: string;
  image: string;
  fallbackImage: string;
  alt: string;
  bgClass: string;
  glowClass: string;
  orbClass: string;
  tags: string[];
  githubUrl: string;
  year: string;
  role: string;
  details: {
    overview: string;
    challenge: string;
    highlights: string[];
  };
}

export type StackCategory = "all" | "frontend" | "backend" | "other";

export type TechId =
  | "react"
  | "typescript"
  | "javascript"
  | "nodejs"
  | "html5"
  | "css3"
  | "python"
  | "kotlin"
  | "mysql"
  | "unity"
  | "figma"
  | "github";

export interface StackItem {
  id: TechId;
  name: string;
  categories: Array<Exclude<StackCategory, "all">>;
  hoverBorder: "purple" | "lime";
  usage: string;
}

export interface AboutFact {
  value: string;
  label: string;
}

export const PROFILE = {
  fullName: "Matheus Alves",
  shortName: "Matt Alves",
  displayWithNickname: "Matheus Alves (Matt)",
  role: "Desenvolvedor Full-Stack",
  availability: "Disponível para novos projetos",
  collaborationBadge: "Aberto a colaborações e vagas",
  heroSummary:
    "Construo produtos digitais rápidos, acessíveis e com acabamento preciso — do front-end interativo à arquitetura de dados.",
  focusLabel: "Foco",
  focusStack: "React · Node · TypeScript",
  location: "Recife, PE",
  email: "contato@mattalves.dev",
  linkedinUrl: "https://linkedin.com",
  githubUrl: "https://github.com",
  avatar: {
    src: avatarImg,
    fallback: "avatarImg",
    alt: "Avatar ilustrado de Matheus Alves",
  },
  portrait: {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrBU5dhXVfrmPh8Ea5PmPMsYV4vTPQi5Krf9vOvZduV-gRsGPXrFEtcPgHZvY4PzMaNMB6v5WLnIe7VHhwzKpVyOs6Z672NXYhUUfMsNB1udUqqsmF801pPyXBiNnxUB5rj2r3WctsYDKfMKQnQhM3fZpz349nvWmTSv-O_UVwVVkYTTp3AoeyJtfXWjkyI7MOpW7BUFnGhzqDcObUv6T3xRxaxtPzDtdiaRo8v8A0jNfLKkQG-R",
    fallback: "/src/assets/images/matt_portrait_1797713053515.jpg",
    alt: "Retrato editorial de Matheus Alves",
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: "sobre", label: "Sobre", href: "#sobre" },
  { id: "projetos", label: "Projetos", href: "#projetos" },
  { id: "stack", label: "Stack", href: "#stack" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "horas",
    eyebrow: "Plataforma Web · Gestão Acadêmica",
    title: "Senac Horas+",
    logo: senacHorasLogo,
    summary:
      "Sistema completo para registro, validação e acompanhamento de horas complementares universitárias, com painel analítico para alunos e coordenação.",
    image: senacHorasImg,
    fallbackImage: senacHorasImg,
    alt: "Preview da interface do projeto Senac Horas+",
    bgClass: "bg-stage-blue",
    glowClass: "from-sky-400/40 via-blue-600/30 to-indigo-700/35",
    orbClass: "bg-cyan-400/50",
    tags: ["React", "TypeScript", "Node.js", "MySQL"],
    githubUrl: "https://github.com",
    year: "2025",
    role: "Full-Stack & UI",
    details: {
      overview:
        "O Senac Horas+ centraliza o envio de comprovantes, o acompanhamento de carga horária obrigatória e o fluxo de aprovação da coordenação em um único painel claro e responsivo.",
      challenge:
        "Substituir controles fragmentados por e-mail e planilhas por um fluxo rastreável, reduzindo dúvidas dos estudantes sobre prazos, categorias aceitas e horas restantes.",
      highlights: [
        "Painel do aluno com progresso por categoria, histórico de envios e status em tempo real.",
        "Fila de revisão para coordenação com filtros rápidos, validação e registro de parecer.",
        "API REST em Node.js e TypeScript integrada a banco relacional MySQL.",
      ],
    },
  },
  {
    id: "mattplay",
    eyebrow: "Entretenimento · Streaming & Games",
    title: "mattplay",
    logo: mattplayLogo,
    summary:
      "Interface imersiva de catálogo e streaming inspirada em plataformas modernas de mídia, com navegação rápida, busca dinâmica e player integrado.",
    image: mattplayImg,
    fallbackImage: mattplayImg,
    alt: "Preview da interface do projeto mattplay",
    bgClass: "bg-stage-lilac",
    glowClass: "from-orange-500/40 via-amber-400/30 to-yellow-300/35",
    orbClass: "bg-amber-400/55",
    tags: ["React", "JavaScript", "CSS3", "Figma"],
    githubUrl: "https://github.com",
    year: "2025",
    role: "Front-end & Design de Interface",
    details: {
      overview:
        "O mattplay explora uma experiência de catálogo visualmente envolvente para títulos de streaming e games, combinando tema escuro confortável, transições suaves e hierarquia focada na arte.",
      challenge:
        "Manter a descoberta de conteúdo ágil e responsiva em telas de diferentes tamanhos sem sacrificar legibilidade ou fluidez durante a navegação por coleções.",
      highlights: [
        "Protótipo inicial construído no Figma e traduzido em componentes reutilizáveis com React.",
        "Busca dinâmica e filtragem por gênero com resposta imediata no navegador.",
        "Seção de destaque cinematográfica acompanhada de trilhos de catálogo e lista pessoal.",
      ],
    },
  },
  {
    id: "alertarisk",
    eyebrow: "Monitoramento · Dados Geoespaciais",
    title: "AlertaRisk",
    logo: alertaRiskLogo,
    summary:
      "Aplicação em tempo real para visualização de zonas de risco ambiental e alertas preventivos com mapas interativos e painel de ocorrências.",
    image: alertaRiskImg,
    fallbackImage: alertaRiskImg,
    alt: "Preview da interface do projeto AlertaRisk",
    bgClass: "bg-stage-lime",
    glowClass: "from-green-500/35 via-acid-lime/30 to-yellow-400/40",
    orbClass: "bg-yellow-400/50",
    tags: ["TypeScript", "Python", "React", "Node.js"],
    githubUrl: "https://github.com",
    year: "2026",
    role: "Full-Stack & Visualização de Dados",
    details: {
      overview:
        "O AlertaRisk cruza dados ambientais e registros geográficos para evidenciar áreas de atenção, facilitando o acompanhamento de incidentes e a emissão de alertas preventivos.",
      challenge:
        "Apresentar camadas cartográficas e diferentes níveis de severidade com leitura instantânea, evitando poluição visual durante eventos críticos.",
      highlights: [
        "Mapa interativo com camadas de risco diferenciadas por cor, ícone e rótulo textual.",
        "Painel lateral de ocorrências recentes com priorização por severidade e horário.",
        "Serviços de ingestão e processamento em Python conectados a front-end em React e TypeScript.",
      ],
    },
  },
];

export const ABOUT_FACTS: AboutFact[] = [
  { value: "Full-Stack", label: "Foco principal" },
  { value: "Recife, PE", label: "Localização" },
  { value: "ADS", label: "Formação" },
];

export const STACK_FILTERS: Array<{ id: StackCategory; label: string }> = [
  { id: "all", label: "Todas" },
  { id: "frontend", label: "Front-end" },
  { id: "backend", label: "Back-end" },
  { id: "other", label: "Outras" },
];

export const STACK_ITEMS: StackItem[] = [
  {
    id: "react",
    name: "React",
    categories: ["frontend"],
    hoverBorder: "purple",
    usage: "Usado em Senac Horas+, mattplay e AlertaRisk",
  },
  {
    id: "typescript",
    name: "TypeScript",
    categories: ["frontend", "backend"],
    hoverBorder: "purple",
    usage: "Usado em Senac Horas+ e AlertaRisk",
  },
  {
    id: "javascript",
    name: "JavaScript",
    categories: ["frontend", "backend"],
    hoverBorder: "lime",
    usage: "Usado em mattplay",
  },
  {
    id: "nodejs",
    name: "Node.js",
    categories: ["backend"],
    hoverBorder: "lime",
    usage: "Usado em Senac Horas+ e AlertaRisk",
  },
  {
    id: "html5",
    name: "HTML5",
    categories: ["frontend"],
    hoverBorder: "purple",
    usage: "Base semântica de todos os projetos web",
  },
  {
    id: "css3",
    name: "CSS3",
    categories: ["frontend"],
    hoverBorder: "purple",
    usage: "Usado em mattplay e interfaces responsivas",
  },
  {
    id: "python",
    name: "Python",
    categories: ["backend"],
    hoverBorder: "lime",
    usage: "Usado em AlertaRisk (dados e alertas)",
  },
  {
    id: "kotlin",
    name: "Kotlin",
    categories: ["other"],
    hoverBorder: "purple",
    usage: "Aplicações e estudos mobile Android",
  },
  {
    id: "mysql",
    name: "MySQL",
    categories: ["backend"],
    hoverBorder: "lime",
    usage: "Usado em Senac Horas+ (banco relacional)",
  },
  {
    id: "unity",
    name: "Unity",
    categories: ["other"],
    hoverBorder: "purple",
    usage: "Protótipos interativos e desenvolvimento de jogos",
  },
  {
    id: "figma",
    name: "Figma",
    categories: ["other", "frontend"],
    hoverBorder: "lime",
    usage: "Usado em mattplay (prototipação UI)",
  },
  {
    id: "github",
    name: "GitHub",
    categories: ["other"],
    hoverBorder: "purple",
    usage: "Versionamento em todos os projetos",
  },
];
