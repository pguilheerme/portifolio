export const projects = [
  {
    id: "violence-monitoring",
    category: { pt: "Sistema de Governo", en: "Government System" },
    title: {
      pt: "Sistema de Monitoramento de Violência",
      en: "Violence Monitoring System",
    },
    description: {
      pt: "Plataforma de dados em tempo real para monitoramento e análise de ocorrências de violência urbana, integrada com múltiplos órgãos governamentais. Processa dezenas de milhares de registros por dia com dashboards executivos e alertas georreferenciados.",
      en: "Real-time data platform for monitoring and analyzing urban violence occurrences, integrated with multiple government agencies. Processes tens of thousands of records daily with executive dashboards and georeferenced alerts.",
    },
    tags: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Docker", "AWS"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=560&fit=crop&auto=format",
    featured: true,
    hasGithub: false,
    hasDemo: false,
  },
  {
    id: "microfrontend",
    category: { pt: "Arquitetura", en: "Architecture" },
    title: { pt: "Plataforma de Microfrontends", en: "Microfrontend Platform" },
    description: {
      pt: "Arquitetura modular com Module Federation permitindo múltiplas equipes deployarem features independentemente, com design system compartilhado e CI/CD por domínio.",
      en: "Modular architecture with Module Federation enabling multiple teams to deploy features independently, with a shared design system and per-domain CI/CD.",
    },
    tags: ["React", "TypeScript", "Webpack", "NestJS", "GitHub Actions"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&h=560&fit=crop&auto=format",
    featured: false,
    hasGithub: true,
    hasDemo: false,
  },
  {
    id: "analytics",
    category: { pt: "Dados & BI", en: "Data & BI" },
    title: { pt: "Analytics Dashboard", en: "Analytics Dashboard" },
    description: {
      pt: "Dashboard de alta performance com visualizações em tempo real, filtros avançados e exportação de dados. Renderiza milhões de pontos com latência sub-segundo.",
      en: "High-performance dashboard with real-time visualizations, advanced filters, and data export. Renders millions of data points with sub-second latency.",
    },
    tags: ["React", "TypeScript", "Recharts", "PostgreSQL", "Prisma"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=560&fit=crop&auto=format",
    featured: false,
    hasGithub: true,
    hasDemo: true,
  },
  {
    id: "notification",
    category: { pt: "Plataforma", en: "Platform" },
    title: { pt: "Plataforma de Notificações", en: "Notification Platform" },
    description: {
      pt: "Sistema multicanal (push, email, SMS, in-app) com segmentação, scheduling, templates dinâmicos e analytics de entrega em tempo real.",
      en: "Multi-channel system (push, email, SMS, in-app) with segmentation, scheduling, dynamic templates, and real-time delivery analytics.",
    },
    tags: ["NestJS", "Redis", "Bull Queue", "React", "WebSockets"],
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&h=560&fit=crop&auto=format",
    featured: false,
    hasGithub: true,
    hasDemo: false,
  },
  {
    id: "mobile-app",
    category: { pt: "Mobile", en: "Mobile" },
    title: { pt: "Aplicativo React Native", en: "React Native App" },
    description: {
      pt: "App cross-platform com autenticação biométrica, modo offline-first, sincronização em tempo real e performance nativa. Publicado na App Store e Google Play.",
      en: "Cross-platform app with biometric authentication, offline-first mode, real-time sync, and native performance. Published on App Store and Google Play.",
    },
    tags: ["React Native", "Expo", "TypeScript", "Redux", "SQLite"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=560&fit=crop&auto=format",
    featured: false,
    hasGithub: false,
    hasDemo: true,
  },
];
