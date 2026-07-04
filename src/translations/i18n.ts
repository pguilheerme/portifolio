export type Lang = "pt" | "en";

export const i18n = {
  pt: {
    nav: {
      home: "Início",
      projects: "Projetos",
      experience: "Experiência",
      blog: "Blog",
      contact: "Contato",
      resume: "Currículo",
    },
    hero: {
      greeting: "Olá, sou",
      title: "DESENVOLVEDOR DE SOFTWARE FULL STACK",
      headline:
        "Construindo produtos digitais escaláveis com tecnologias modernas e experiências excepcionais.",
      summary:
        "Especialista em arquitetura de sistemas, performance de aplicações e interfaces que as pessoas realmente usam. Transformo problemas complexos em soluções elegantes e escaláveis.",
      viewProjects: "Ver Projetos",
      downloadResume: "Baixar Currículo",
      available: "Disponível para oportunidades",
    },
    stack: {
      label: "Tecnologias",
      title: "Tecnologias principais",
    },
    projects: {
      label: "Projetos",
      title: "Trabalho com\nimpacto real.",
      subtitle: "Sistemas em produção que resolvem problemas concretos.",
      caseStudy: "Case Study",
      github: "GitHub",
      demo: "Demo ao vivo",
    },
    experience: {
      label: "Experiência",
      title: "Trajetória\nprofissional.",
      subtitle: "Construindo, aprendendo, evoluindo.",
    },
    contact: {
      label: "Contato",
      title: "Vamos\nconversar.",
      subtitle:
        "Aberto a novos projetos, oportunidades e conversas técnicas. Respondo em até 24h.",
    },
    footer: {
      description: "Desenvolvedor de Software Full Stack",
      rights: "Todos os direitos reservados.",
      madeWith: "Feito com",
      in: "em São Gonçalo do Amarante - CE",
    },
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      experience: "Experience",
      blog: "Blog",
      contact: "Contact",
      resume: "Resume",
    },
    hero: {
      greeting: "Hi, I am",
      title: "FULL STACK SOFTWARE DEVELOPER",
      headline:
        "Building scalable digital products with modern technologies and exceptional user experiences.",
      summary:
        "Expert in systems architecture, application performance, and interfaces people actually use. I turn complex problems into elegant, scalable solutions.",
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
    },
    stack: {
      label: "Technologies",
      title: "Full stack,\ndeliberate choices.",
    },
    projects: {
      label: "Projects",
      title: "Work with\nreal impact.",
      subtitle: "Production systems solving concrete problems.",
      caseStudy: "Case Study",
      github: "GitHub",
      demo: "Live Demo",
    },
    experience: {
      label: "Experience",
      title: "Professional\njourney.",
      subtitle: "Building, learning, evolving.",
    },
    contact: {
      label: "Contact",
      title: "Let's\ntalk.",
      subtitle:
        "Open to new projects, opportunities, and technical conversations. I respond within 24h.",
      name: "Name",
    },
    footer: {
      description:
        "Full Stack Software Engineer building the digital future, one commit at a time.",
      rights: "All rights reserved.",
      madeWith: "Made with",
      in: "in São Paulo",
    },
  },
} as const;
