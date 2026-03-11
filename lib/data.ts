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
  image: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  category: string;
  status: "completado" | "en-progreso" | "planificado";
  image: string;
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;
  functionalities: string[];
  role: string;
  team: string[];
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
  skills: string[];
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
    image: "/services/web-development.png",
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
    image: "/services/mobile-development.png",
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
    image: "/services/backend-api.png",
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
    image: "/services/cloud-devops.png",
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
    image: "/services/ui-ux-design.png",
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
    image: "/services/consulting.png",
  },
];

// =============================================
// PROJECTS
// =============================================
export const projects: Project[] = [
  {
    id: "proyecto-final-web",
    title: "Proyecto Final Web",
    description:
      "Plataforma web full stack para gestión de reservas hoteleras con panel administrativo y autenticación basada en roles.",
    fullDescription:
      "Sistema completo de gestión hotelera desarrollado con Laravel y tecnologías modernas. Incluye sistema de reservas en tiempo real, panel administrativo completo y autenticación OAuth con Google.",
    technologies: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript"],
    category: "Web",
    status: "completado",
    image: "/proyectos/Web.png",
    repoUrl: "https://github.com/ArielParedesLozada/Proyecto-Final-Web",
    featured: true,
    functionalities: [
      "Sistema de reservas con validación de disponibilidad en tiempo real",
      "Autenticación y autorización basada en roles (Admin / Usuario)",
      "Dashboard administrativo para gestión de habitaciones y reservas",
      "Integración completa frontend-backend usando arquitectura MVC",
    ],
    role: "Desarrollo Full Stack",
    team: ["Ariel Paredes", "Equipo de desarrollo"],
    date: "Septiembre - Diciembre 2025",
  },
  {
    id: "proyecto-final-distribuidas",
    title: "Proyecto Final Distribuidas",
    description:
      "Marketplace digital con arquitectura de microservicios, incluyendo sistema de pagos integrado y gateway API.",
    fullDescription:
      "Aplicación distribuida con microservicios desarrollada en .NET Core. Incluye servicio de autenticación, servicio de choferes, gateway API y frontend en React/Next.js con despliegue en la nube.",
    technologies: ["C#", ".NET Core", "JavaScript", "React", "Docker"],
    category: "Backend",
    status: "en-progreso",
    image: "/proyectos/Distribuidas.png",
    repoUrl: "https://github.com/ArielParedesLozada/Proyecto-Final-Distribuidas",
    featured: true,
    functionalities: [
      "Arquitectura de microservicios con comunicación asíncrona",
      "Gateway API para enrutamiento y balanceo de carga",
      "Sistema de autenticación distribuido",
      "Frontend cloud-native con despliegue automatizado",
    ],
    role: "Desarrollo Backend y Arquitectura",
    team: ["Ariel Paredes", "Equipo de desarrollo"],
    date: "Enero - Mayo 2025",
  },
  {
    id: "proyecto-gpis",
    title: "Proyecto GPIS",
    description:
      "Sistema de gestión e información con arquitectura escalable y base de datos optimizada para grandes volúmenes de datos.",
    fullDescription:
      "Sistema integral de gestión desarrollado para optimizar procesos empresariales. Incluye módulos de reportes, análisis de datos y dashboard interactivo.",
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "React", "AWS"],
    category: "SaaS",
    status: "completado",
    image: "/proyectos/GPIS.png",
    repoUrl: "https://github.com/ArielParedesLozada/ProyectoGPIS",
    featured: true,
    functionalities: [
      "Sistema de gestión de información empresarial",
      "Reportes y análisis de datos en tiempo real",
      "Dashboard interactivo con visualizaciones",
      "API RESTful con documentación completa",
    ],
    role: "Desarrollo Full Stack",
    team: ["Ariel Paredes", "Equipo de desarrollo"],
    date: "Marzo - Junio 2025",
  },
  {
    id: "pacman-patrones-php",
    title: "Pacman — Patrones PHP",
    description:
      "Juego de Pacman refactorizado implementando patrones de diseño en PHP con principios SOLID y patrones creacionales, estructurales y de comportamiento.",
    fullDescription:
      "Refactorización completa del clásico juego Pacman utilizando PHP y aplicando diversos patrones de diseño. El proyecto demuestra la implementación práctica de patrones como Factory, Strategy, Observer, Singleton y más.",
    technologies: ["PHP", "Patrones de Diseño", "SOLID", "OOP"],
    category: "Web",
    status: "completado",
    image: "/proyectos/PacMan.png",
    repoUrl: "https://github.com/Elkinnn/PatronesPHPFront",
    featured: false,
    functionalities: [
      "Implementación de patrones creacionales (Factory, Builder)",
      "Aplicación de patrones estructurales (Adapter, Decorator)",
      "Uso de patrones de comportamiento (Strategy, Observer)",
      "Arquitectura limpia siguiendo principios SOLID",
    ],
    role: "Desarrollo Backend y Arquitectura",
    team: ["Elkin López", "Equipo de desarrollo"],
    date: "2025",
  },
  {
    id: "sistema-medico-distribuido",
    title: "Sistema Médico Distribuido",
    description:
      "Aplicación distribuida con arquitectura hexagonal para gestión de centros médicos, consultas y administración de servicios de salud.",
    fullDescription:
      "Sistema médico distribuido desarrollado con arquitectura hexagonal (Clean Architecture). Incluye API Gateway, servicios de administración y médico, frontend en React, y base de datos con Prisma.",
    technologies: ["Node.js", "TypeScript", "React", "Prisma", "Docker"],
    category: "Backend",
    status: "completado",
    image: "/proyectos/Clinix.png",
    repoUrl: "https://github.com/Elkinnn/PruebaDistribuidas",
    featured: true,
    functionalities: [
      "Arquitectura hexagonal con separación de capas",
      "API Gateway para enrutamiento y gestión de peticiones",
      "Servicios independientes: Admin Service y Médico Service",
      "Frontend React con páginas de administrador y médico",
      "Base de datos con Prisma y scripts SQL para migraciones",
    ],
    role: "Desarrollo Full Stack y Arquitectura",
    team: ["Elkin López", "Equipo de desarrollo"],
    date: "2025",
  },
];

// =============================================
// TEAM MEMBERS
// =============================================
export const team: TeamMember[] = [
  {
    id: "member-1",
    name: "Ariel Paredes",
    role: "Backend Developer",
    description:
      "Especialista en infraestructura cloud y desarrollo backend. Apasionado por la automatización, los microservicios y el rendimiento.",
    avatar: "/team/ariel.jpg",
    skills: [".NET", "PHP", "Laravel", "SQL Server", "REST APIs"],
    portfolioUrl: "https://arielparedeslozada.github.io/",
    githubUrl: "https://github.com/ArielParedesLozada",
    linkedinUrl: "https://linkedin.com/company/aled-core",
  },
  {
    id: "member-2",
    name: "Diego Jijón",
    role: "Frontend Developer",
    description:
      "Creador de interfaces que combinan estética y funcionalidad. Experto en React, animaciones y diseño de sistemas visuales.",
    avatar: "/team/diego.png",
    skills: ["React", "Next.js", "TypeScript", "Tailwind", "Figma"],
    portfolioUrl: "https://diego200509.github.io/DiegoJijon.github.io/",
    githubUrl: "https://github.com/Diego200509",
    linkedinUrl: "https://linkedin.com/company/aled-core",
  },
  {
    id: "member-3",
    name: "Leonel Barros",
    role: "DevOps Engineer",
    description:
      "Experto en CI/CD, contenedores y automatización de infraestructura. Garantiza despliegues estables, seguros y en tiempo récord.",
    avatar: "/team/leonel.png",
    skills: ["Docker", "AWS", "GitHub Actions", "Terraform", "Linux"],
    portfolioUrl: "https://my-profile-fawn-ten.vercel.app/#hero",
    githubUrl: "https://github.com/Leo538",
    linkedinUrl: "https://linkedin.com/company/aled-core",
  },
  {
    id: "member-4",
    name: "Elkin López",
    role: "Full Stack Developer",
    description:
      "Arquitecto de software con pasión por las soluciones escalables. Especializado en ecosistemas JavaScript y arquitecturas cloud-native.",
    avatar: "/team/elkin.png",
    skills: ["Node.js", "React", "PostgreSQL", "GraphQL", "MongoDB"],
    portfolioUrl: "https://elkinnn.github.io/ElkinLopez.github.io/",
    githubUrl: "https://github.com/Elkinnn",
    linkedinUrl: "https://linkedin.com/company/aled-core",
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
