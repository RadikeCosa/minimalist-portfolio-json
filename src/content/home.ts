import type { Language } from "@/i18n/types";

const content = {
  es: {
    hero: {
      title: "Desarrollador web",
      description:
        "Desarrollo aplicaciones y sitios web a partir de necesidades concretas. Combino programación y análisis de procesos para definir flujos, implementar soluciones y comprobar su funcionamiento. Mi experiencia en salud aporta una mirada cercana al trabajo de quienes usan el software.",
      context: "Experiencia en salud desde 2004 · Productos digitales desde 2020",
      primaryAction: "Ver proyectos",
      aboutAction: "Sobre mí",
      cvAction: "Descargar CV",
      secondaryAction: "Contacto",
    },
    differential: {
      title: "Cómo trabajo",
      items: [
        { title: "Entender el problema", description: "Escucho a quienes van a usar la solución y ordeno necesidades, prioridades y restricciones." },
        { title: "Definir el alcance", description: "Organizo los flujos y las etapas de trabajo para decidir qué hace falta resolver primero." },
        { title: "Implementar y revisar", description: "Desarrollo por etapas, pruebo el comportamiento y reviso las decisiones a partir del uso." },
      ],
    },
    capabilities: {
      title: "Qué puedo aportar",
      groups: [
        { title: "Desarrollo web y datos", description: "Interfaces con React, Next.js y TypeScript; APIs REST y persistencia con PostgreSQL." },
        { title: "Análisis e implementación", description: "Comprender necesidades, definir flujos y reglas de negocio, y traducirlos en una solución que acompañe el trabajo de sus usuarios." },
        { title: "Pruebas y mantenimiento", description: "Pruebas unitarias con Vitest y de recorridos con Playwright, revisión de errores y ajustes sobre aplicaciones existentes." },
      ],
    },
    personal: {
      title: "Desarrollo con experiencia en salud",
      paragraphs: [
        "Soy desarrollador web y Licenciado en Kinesiología y Fisioterapia. Desde 2020 me formo en desarrollo y construyo proyectos propios y para clientes.",
        "Mi experiencia en atención, coordinación y auditoría de servicios de salud me ayuda a comprender procesos, escuchar necesidades distintas y tomar decisiones dentro de restricciones reales. Aplico esa mirada en proyectos sanitarios y de otros sectores.",
      ],
      action: "Más sobre mi recorrido",
    },
    contact: {
      title: "Contacto",
      description: "Busco oportunidades laborales en desarrollo web e implementación técnica donde pueda aportar programación, análisis de procesos y conocimiento del trabajo en salud. También estoy disponible para conversar sobre proyectos independientes con un alcance concreto.",
      emailSubject: "Portfolio — oportunidad profesional",
      directTitle: "Contacto directo",
      profileTitle: "Perfil profesional",
      emailAction: "Enviar email",
      cvAction: "Descargar CV",
      linkedinAction: "LinkedIn",
      githubAction: "GitHub",
    },
  },
  en: {
    hero: {
      title: "Web developer",
      description: "I build web applications and websites around specific needs. I combine programming and process analysis to define workflows, implement solutions, and check how they work. My healthcare experience helps me understand the everyday work of the people using the software.",
      context: "Healthcare experience since 2004 · Digital products since 2020",
      primaryAction: "View projects",
      aboutAction: "About",
      cvAction: "Download CV",
      secondaryAction: "Contact",
    },
    differential: {
      title: "How I work",
      items: [
        { title: "Understand the problem", description: "I listen to the people who will use the solution and clarify their needs, priorities, and constraints." },
        { title: "Define the scope", description: "I map out workflows and stages of work to decide what needs to be solved first." },
        { title: "Build and review", description: "I develop in stages, test the behaviour, and revisit decisions based on use." },
      ],
    },
    capabilities: {
      title: "What I bring",
      groups: [
        { title: "Web development and data", description: "Interfaces built with React, Next.js, and TypeScript; REST APIs and PostgreSQL persistence." },
        { title: "Analysis and implementation", description: "Understanding needs, defining workflows and business rules, and turning them into software that supports how people work." },
        { title: "Testing and maintenance", description: "Unit tests with Vitest, user-flow tests with Playwright, debugging, and improvements to existing applications." },
      ],
    },
    personal: {
      title: "Web development informed by healthcare",
      paragraphs: [
        "I am a web developer with a degree in Kinesiology and Physiotherapy. Since 2020, I have been studying web development and building projects of my own and for clients.",
        "My experience in patient care, coordination, and healthcare service review helps me understand processes, listen to different needs, and make decisions within real constraints. I bring that perspective to healthcare projects and work in other sectors.",
      ],
      action: "More about my background",
    },
    contact: {
      title: "Contact",
      description: "I am looking for web development and technical implementation roles where I can contribute programming, process analysis, and an understanding of healthcare work. I am also available to discuss independent projects with a defined scope.",
      emailSubject: "Portfolio — professional opportunity",
      directTitle: "Direct contact",
      profileTitle: "Professional profile",
      emailAction: "Email me",
      cvAction: "Download CV",
      linkedinAction: "LinkedIn",
      githubAction: "GitHub",
    },
  },
} as const;

export function getHomeContent(lang: Language) {
  return content[lang];
}
