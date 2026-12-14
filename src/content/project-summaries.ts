import type { Language } from "@/i18n/types";
import type { Projects } from "@/cv";

const summaries = {
  es: {
    "fira-estudio": {
      title: "Fira Estudio",
      built: "Un catálogo web para presentar productos textiles artesanales y facilitar consultas sobre disponibilidad por WhatsApp.",
      contribution: "Desarrollé el sitio a partir de la identidad visual del cliente y adapté la tienda inicial al funcionamiento actual del emprendimiento.",
      technologies: ["Next.js", "TypeScript"],
      status: "Catálogo web · Sin compras ni pagos online",
      live: "Abrir catálogo",
    },
    "clinical-app": {
      title: "Aplicación clínica para kinesiología domiciliaria",
      built: "Una aplicación para organizar pacientes, tratamientos y visitas domiciliarias, registrar la atención y preparar informes.",
      contribution: "Definí los flujos desde mi práctica profesional e implementé la aplicación, las validaciones de registro y el modelo clínico con FHIR.",
      technologies: ["Next.js", "TypeScript", "HAPI FHIR"],
      status: "Funciona localmente · En desarrollo y evaluación · Sin demo pública",
      live: null,
    },
    "rehabilitation-landing": {
      title: "Web de kinesiología domiciliaria",
      built: "Un sitio para explicar el servicio de kinesiología domiciliaria en Neuquén y orientar el primer contacto por WhatsApp.",
      contribution: "Diseñé el contenido y el recorrido de consulta e implementé la web, los metadatos y los mensajes de contacto según la situación elegida.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      status: "Sitio informativo · Contacto por WhatsApp",
      live: "Abrir sitio",
    },
  },
  en: {
    "fira-estudio": {
      title: "Fira Estudio",
      built: "A web catalogue showcasing handmade textile products and helping visitors ask about availability through WhatsApp.",
      contribution: "I built the site using the client's visual identity and adapted the original online store to the way the business operates today.",
      technologies: ["Next.js", "TypeScript"],
      status: "Web catalogue · No online purchases or payments",
      live: "Open catalogue",
    },
    "clinical-app": {
      title: "Clinical app for home physiotherapy",
      built: "An app for organizing patients, treatments, and home visits, recording care, and preparing reports.",
      contribution: "I defined the workflows around my professional practice and implemented the app, record validation, and clinical model using FHIR.",
      technologies: ["Next.js", "TypeScript", "HAPI FHIR"],
      status: "Runs locally · In development and evaluation · No public demo",
      live: null,
    },
    "rehabilitation-landing": {
      title: "Home physiotherapy website",
      built: "A website explaining the home physiotherapy service in Neuquén and guiding visitors towards a first conversation on WhatsApp.",
      contribution: "I designed the content and enquiry flow and implemented the website, metadata, and contact messages tailored to the selected situation.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      status: "Informational website · Contact through WhatsApp",
      live: "Open website",
    },
  },
} as const;

export function getProjectSummary(id: Projects["id"], lang: Language) {
  if (id === "fira-estudio" || id === "clinical-app" || id === "rehabilitation-landing") return summaries[lang][id];
  throw new Error(`No approved summary for project: ${id}`);
}
