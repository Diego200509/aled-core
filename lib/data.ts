// =============================================
// ALED CORE — Centralized Data Layer
// =============================================

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  benefits: string[];
  color: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl?: string;
}

export interface Technology {
  name: string;
  icon: string;
  color: string;
}

export interface WorkStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

// =============================================
// SERVICES
// =============================================
export const services: Service[] = [
  {
    id: "web-development",
    icon: "Monitor",
    title: "Desarrollo Web Full Stack",
    description:
      "Construimos aplicaciones web escalables, modernas y de alto rendimiento. Desde landing pages hasta plataformas empresariales complejas.",
    benefits: [
      "Arquitectura limpia y mantenible",
      "Integración con APIs REST y GraphQL",
      "Optimización SEO y rendimiento",
      "Panel de administración incluido",
    ],
    color: "teal",
  },
  {
    id: "mobile-development",
    icon: "Smartphone",
    title: "Aplicaciones Móviles",
    description:
      "Desarrollamos apps nativas e híbridas para iOS y Android con experiencias de usuario excepcionales y sincronización en tiempo real.",
    benefits: [
      "React Native multiplataforma",
      "Diseño UI/UX personalizado",
      "Notificaciones push",
      "Integración con servicios cloud",
    ],
    color: "purple",
  },
  {
    id: "backend-api",
    icon: "Server",
    title: "Backend & APIs",
    description:
      "Diseñamos y desarrollamos APIs robustas, seguras y de alto rendimiento. Infraestructura que soporta el crecimiento de tu negocio.",
    benefits: [
      "APIs RESTful y GraphQL",
      "Autenticación JWT y OAuth",
      "Arquitectura de microservicios",
      "Documentación con Swagger",
    ],
    color: "blue",
  },
  {
    id: "cloud-devops",
    icon: "Cloud",
    title: "Cloud & DevOps",
    description:
      "Automatizamos el ciclo de vida del software con CI/CD, contenedores Docker y despliegue en infraestructura cloud escalable.",
    benefits: [
      "Pipelines CI/CD con GitHub Actions",
      "Contenedores Docker y Kubernetes",
      "AWS, GCP y Azure",
      "Monitoreo y alertas en tiempo real",
    ],
    color: "orange",
  },
  {
    id: "ui-ux-design",
    icon: "Palette",
    title: "Diseño UI/UX",
    description:
      "Creamos interfaces que enamoran al usuario. Diseño centrado en la experiencia, la usabilidad y la identidad de tu marca.",
    benefits: [
      "Prototipado en Figma",
      "Design Systems escalables",
      "Pruebas de usabilidad",
      "Diseño responsive y accesible",
    ],
    color: "teal",
  },
  {
    id: "consulting",
    icon: "Lightbulb",
    title: "Consultoría Técnica",
    description:
      "Asesoramos a empresas en la toma de decisiones tecnológicas, revisión de arquitecturas y planificación de proyectos de software.",
    benefits: [
      "Auditoría de código y arquitectura",
      "Selección de stack tecnológico",
      "Planificación de proyectos ágiles",
      "Estrategia de escalabilidad",
    ],
    color: "purple",
  },
];

// =============================================
// PROJECTS
// =============================================
export const projects: Project[] = [
  {
    id: "ecommerce-platform",
    title: "NexShop — Plataforma E-Commerce",
    description:
      "Plataforma de comercio electrónico completa con catálogo de productos, carrito de compras, pasarela de pagos y panel de administración avanzado.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Redis"],
    category: "E-Commerce",
    image: "/projects/ecommerce.jpg",
    demoUrl: "https://demo.aledcore.dev",
    featured: true,
  },
  {
    id: "saas-dashboard",
    title: "CoreMetrics — Dashboard SaaS",
    description:
      "Dashboard analítico en tiempo real para empresas SaaS. Visualización de KPIs, gestión de suscripciones y reportes automatizados.",
    technologies: ["React", "Node.js", "MongoDB", "WebSockets", "Chart.js"],
    category: "SaaS",
    image: "/projects/dashboard.jpg",
    demoUrl: "https://dashboard.aledcore.dev",
    featured: true,
  },
  {
    id: "health-app",
    title: "VitalSync — App de Salud",
    description:
      "Aplicación móvil para el seguimiento de hábitos saludables, integración con wearables y consultas médicas virtuales.",
    technologies: ["React Native", "TypeScript", "Firebase", "Node.js"],
    category: "Mobile",
    image: "/projects/health.jpg",
    featured: true,
  },
  {
    id: "erp-system",
    title: "FlowERP — Sistema de Gestión",
    description:
      "Sistema ERP modular para PYMES que integra inventario, facturación, recursos humanos y contabilidad en una sola plataforma.",
    technologies: ["Vue.js", "Django", "PostgreSQL", "Docker", "Celery"],
    category: "ERP",
    image: "/projects/erp.jpg",
    featured: false,
  },
  {
    id: "landing-startup",
    title: "LaunchPad — Landing Corporativa",
    description:
      "Landing page de alta conversión para startup fintech con animaciones premium, formularios optimizados y analítica integrada.",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel"],
    category: "Web",
    image: "/projects/landing.jpg",
    demoUrl: "https://launchpad.aledcore.dev",
    featured: false,
  },
  {
    id: "logistics-api",
    title: "TrackFlow — API de Logística",
    description:
      "API de trazabilidad logística con rastreo en tiempo real, notificaciones push e integración con operadores de transporte.",
    technologies: ["Node.js", "Express", "MongoDB", "Redis", "AWS Lambda"],
    category: "Backend",
    image: "/projects/logistics.jpg",
    featured: false,
  },
];

// =============================================
// TEAM MEMBERS
// =============================================
export const team: TeamMember[] = [
  {
    id: "member-1",
    name: "Alejandro Díaz",
    role: "Lead Full Stack Developer",
    description:
      "Arquitecto de software con pasión por las soluciones escalables. Especializado en ecosistemas JavaScript y arquitecturas cloud-native.",
    avatar: "/team/alejandro.jpg",
    portfolioUrl: "https://alejandro.aledcore.dev",
    githubUrl: "https://github.com/alejandro-diaz",
    linkedinUrl: "https://linkedin.com/in/alejandrodiaz",
  },
  {
    id: "member-2",
    name: "Luis Ernesto",
    role: "Frontend Engineer & UI Designer",
    description:
      "Creador de interfaces que combinan estética y funcionalidad. Experto en React, animaciones y diseño de sistemas visuales.",
    avatar: "/team/luis.jpg",
    portfolioUrl: "https://luis.aledcore.dev",
    githubUrl: "https://github.com/luis-ernesto",
    linkedinUrl: "https://linkedin.com/in/luisernesto",
  },
  {
    id: "member-3",
    name: "Emanuel Delgado",
    role: "Backend Developer & DevOps",
    description:
      "Especialista en infraestructura cloud y desarrollo backend. Apasionado por la automatización, los microservicios y el rendimiento.",
    avatar: "/team/emanuel.jpg",
    portfolioUrl: "https://emanuel.aledcore.dev",
    githubUrl: "https://github.com/emanuel-delgado",
    linkedinUrl: "https://linkedin.com/in/emanueldelgado",
  },
  {
    id: "member-4",
    name: "Diego Castellanos",
    role: "Mobile Developer & QA",
    description:
      "Desarrollador móvil multiplataforma con ojo clínico para la calidad. Experto en React Native y estrategias de pruebas automatizadas.",
    avatar: "/team/diego.jpg",
    portfolioUrl: "https://diego.aledcore.dev",
    githubUrl: "https://github.com/diego-castellanos",
    linkedinUrl: "https://linkedin.com/in/diegocastellanos",
  },
];

// =============================================
// TECHNOLOGIES
// =============================================
export const technologies: Technology[] = [
  { name: "Next.js", icon: "⬡", color: "#000000" },
  { name: "React", icon: "⚛", color: "#61DAFB" },
  { name: "TypeScript", icon: "TS", color: "#3178C6" },
  { name: "Tailwind CSS", icon: "🎨", color: "#06B6D4" },
  { name: "Node.js", icon: "⬢", color: "#339933" },
  { name: "PostgreSQL", icon: "🐘", color: "#4169E1" },
  { name: "MongoDB", icon: "🍃", color: "#47A248" },
  { name: "Docker", icon: "🐳", color: "#2496ED" },
  { name: "Git", icon: "⑂", color: "#F05032" },
  { name: "AWS", icon: "☁", color: "#FF9900" },
  { name: "Figma", icon: "✦", color: "#F24E1E" },
  { name: "Prisma", icon: "◈", color: "#2D3748" },
  { name: "Redis", icon: "⚡", color: "#DC382D" },
  { name: "GraphQL", icon: "◈", color: "#E10098" },
  { name: "Vue.js", icon: "◭", color: "#4FC08D" },
  { name: "Python", icon: "🐍", color: "#3776AB" },
  { name: "Vercel", icon: "▲", color: "#000000" },
  { name: "Firebase", icon: "🔥", color: "#FFCA28" },
];

// =============================================
// WORK METHODOLOGY
// =============================================
export const workSteps: WorkStep[] = [
  {
    step: 1,
    title: "Descubrimiento",
    description:
      "Analizamos tus necesidades, objetivos de negocio y contexto técnico para definir una estrategia sólida.",
    icon: "Search",
  },
  {
    step: 2,
    title: "Planificación",
    description:
      "Diseñamos la arquitectura, planificamos los sprints y definimos los entregables con fechas claras.",
    icon: "ClipboardList",
  },
  {
    step: 3,
    title: "Diseño & Prototipo",
    description:
      "Creamos wireframes y prototipos interactivos validados contigo antes de escribir la primera línea de código.",
    icon: "Layers",
  },
  {
    step: 4,
    title: "Desarrollo",
    description:
      "Implementamos con metodología ágil, entregas incrementales y revisiones periódicas para mantener el rumbo.",
    icon: "Code2",
  },
  {
    step: 5,
    title: "QA & Testing",
    description:
      "Pruebas unitarias, de integración y de usuario para garantizar un producto estable y sin sorpresas.",
    icon: "ShieldCheck",
  },
  {
    step: 6,
    title: "Entrega & Soporte",
    description:
      "Despliegue en producción, capacitación al equipo y soporte continuo post-lanzamiento.",
    icon: "Rocket",
  },
];

// =============================================
// WHY US
// =============================================
export const whyUsItems = [
  {
    icon: "Zap",
    title: "Entrega Rápida",
    description:
      "Trabajamos con metodologías ágiles y sprints bien definidos que garantizan entregas puntuales sin sacrificar calidad.",
  },
  {
    icon: "Shield",
    title: "Código de Calidad",
    description:
      "Cada línea pasa por revisión de código, pruebas automatizadas y estándares industriales de desarrollo.",
  },
  {
    icon: "Users",
    title: "Equipo Comprometido",
    description:
      "Un equipo multidisciplinario que se involucra con tu proyecto como si fuera propio, con comunicación transparente.",
  },
  {
    icon: "TrendingUp",
    title: "Escalabilidad",
    description:
      "Construimos pensando en el futuro. Nuestras soluciones crecen con tu negocio sin generar deuda técnica.",
  },
  {
    icon: "Headphones",
    title: "Soporte Continuo",
    description:
      "No desaparecemos después del lanzamiento. Ofrecemos mantenimiento, monitoreo y mejoras continuas.",
  },
  {
    icon: "Globe",
    title: "Visión Global",
    description:
      "Experiencia trabajando con clientes en Latinoamérica, EE.UU. y Europa. Adaptados a distintos contextos y culturas.",
  },
];
