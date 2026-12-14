import type { Language } from "@/i18n/types";

const aboutContent = {
  "es": {
    "title": "Sobre mí",
    "profile": "Desarrollo web · Análisis de procesos",
    "intro": [
      "Soy Ramiro Nicolás Cosa, desarrollador web y Licenciado en Kinesiología y Fisioterapia. Vivo en Neuquén, Argentina. Desde 2020 me formo en desarrollo y construyo proyectos propios y para clientes.",
      "Me interesa entender cómo trabajan las personas y convertir sus necesidades en aplicaciones y sitios que les resulten útiles. Combino programación y análisis de procesos para definir flujos, organizar datos e implementar soluciones."
    ],
    "backgroundTitle": "Mi recorrido",
    "background": [
      {
        "period": "Desde 2020",
        "title": "Desarrollo web",
        "text": "Desarrollo proyectos con necesidades diferentes: aplicaciones familiares, juegos compartidos, un catálogo de productos y herramientas para la atención domiciliaria. Trabajo con TypeScript, React, Next.js y PostgreSQL, e incorporo otras herramientas según el proyecto."
      },
      {
        "period": "2013–2024",
        "title": "Coordinación y auditoría en salud",
        "text": "Coordiné y audité servicios de atención domiciliaria, articulando necesidades de pacientes, familias, profesionales y equipos internos. Esa experiencia me ayuda a ordenar prioridades, comprender restricciones y comunicar decisiones entre personas con perspectivas distintas."
      },
      {
        "period": "Desde 2004",
        "title": "Práctica profesional en kinesiología",
        "text": "Mantengo mi práctica clínica, con evaluación, planificación y seguimiento de tratamientos. El contacto cotidiano con pacientes y familias aporta conocimiento del contexto en el que se utilizan las herramientas sanitarias que desarrollo."
      }
    ],
    "currentTitle": "Cómo llevo esa experiencia al desarrollo",
    "current": [
      "Al construir una aplicación, busco comprender qué necesita resolver cada persona, qué información requiere y qué puede suceder cuando el recorrido no sale como se esperaba.",
      "Esa mirada se traduce en decisiones concretas: separar estados y responsabilidades, validar acciones, contemplar errores y revisar el comportamiento de la solución. La aplico tanto en proyectos sanitarios como en otros sectores.",
      "Uso herramientas de IA para investigar, explorar alternativas, implementar y revisar. Contrasto sus propuestas con el código, las pruebas y el comportamiento de la aplicación."
    ],
    "languagesTitle": "Idiomas",
    "languages": [
      {
        "name": "Español",
        "level": "nativo."
      },
      {
        "name": "Inglés",
        "level": "certificado EF SET C1 Advanced, obtenido en 2022, con evaluación de lectura y comprensión auditiva."
      }
    ],
    "lookingTitle": "Qué busco",
    "looking": "Busco oportunidades laborales en desarrollo web e implementación técnica donde pueda aportar programación, análisis de procesos y conocimiento del trabajo en salud. También estoy disponible para conversar sobre proyectos independientes con un alcance concreto.",
    "back": "Volver al portfolio",
    "projects": "Ver proyectos",
    "cv": "Descargar CV",
    "contact": "Contacto",
    "actionsLabel": "Acciones",
    "seo": "Soy Ramiro Nicolás Cosa, desarrollador web en Neuquén. Conocé mi recorrido en desarrollo, coordinación de servicios y práctica profesional en salud."
  },
  "en": {
    "title": "About me",
    "profile": "Web development · Process analysis",
    "intro": [
      "I am Ramiro Nicolás Cosa, a web developer with a degree in Kinesiology and Physiotherapy. I live in Neuquén, Argentina. Since 2020, I have been studying web development and building projects of my own and for clients.",
      "I am interested in understanding how people work and turning their needs into useful applications and websites. I combine programming and process analysis to define workflows, organize data, and implement solutions."
    ],
    "backgroundTitle": "My background",
    "background": [
      {
        "period": "Since 2020",
        "title": "Web development",
        "text": "I build projects addressing different needs: family applications, shared games, a product catalogue, and tools for home care. I work with TypeScript, React, Next.js, and PostgreSQL, adding other tools according to the project."
      },
      {
        "period": "2013–2024",
        "title": "Healthcare coordination and service review",
        "text": "I coordinated and reviewed home care services, bringing together the needs of patients, families, professionals, and internal teams. That experience helps me set priorities, understand constraints, and communicate decisions between people with different perspectives."
      },
      {
        "period": "Since 2004",
        "title": "Professional physiotherapy practice",
        "text": "I maintain my clinical practice, including assessment, treatment planning, and follow-up. Everyday contact with patients and families informs my understanding of the context in which the healthcare tools I build are used."
      }
    ],
    "currentTitle": "How I bring that experience to development",
    "current": [
      "When building an application, I want to understand what each person needs to accomplish, which information they require, and what can happen when the flow does not go as expected.",
      "That perspective informs concrete decisions: separating states and responsibilities, validating actions, handling errors, and checking how the solution behaves. I apply it to healthcare projects and work in other sectors.",
      "I use AI tools to research, explore alternatives, implement, and review. I check their proposals against the code, tests, and application behaviour."
    ],
    "languagesTitle": "Languages",
    "languages": [
      {
        "name": "Spanish",
        "level": "native."
      },
      {
        "name": "English",
        "level": "EF SET C1 Advanced certificate, obtained in 2022, assessing reading and listening comprehension."
      }
    ],
    "lookingTitle": "What I am looking for",
    "looking": "I am looking for web development and technical implementation roles where I can contribute programming, process analysis, and an understanding of healthcare work. I am also available to discuss independent projects with a defined scope.",
    "back": "Back to portfolio",
    "projects": "View projects",
    "cv": "Download CV",
    "contact": "Contact",
    "actionsLabel": "Actions",
    "seo": "I am Ramiro Nicolás Cosa, a web developer based in Neuquén. Explore my background in web development, service coordination, and healthcare practice."
  }
} as const;

export function getAboutContent(lang: Language) {
  return aboutContent[lang];
}
