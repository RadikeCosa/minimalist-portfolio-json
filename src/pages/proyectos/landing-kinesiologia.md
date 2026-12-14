---
layout: "../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Web de kinesiología domiciliaria"
seoTitle: "Web de kinesiología domiciliaria · Ramiro Nicolás Cosa"
description: "Un sitio para explicar el servicio de kinesiología domiciliaria en Neuquén y orientar el primer contacto por WhatsApp. Diseñé el contenido, el recorrido de consulta y la implementación a partir de mi experiencia profesional."
seoDescription: "Desarrollo de una web de kinesiología domiciliaria en Neuquén con Next.js y TypeScript: contenido, orientación inicial, SEO local y contacto por WhatsApp."
locale: "es"
alternateUrl: "/en/projects/home-rehabilitation-landing/"
role: "Mi aporte: Diseño, contenido e implementación web."
status: "Sitio informativo público · Contacto por WhatsApp."
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
website: "https://kinesiologiaadomicilio.vercel.app/"
websiteLabel: "Abrir sitio"
repository: "https://github.com/RadikeCosa/kinesiologiaadomicilio"
repositoryLabel: "Ver código"
---

## Explicar el servicio antes del primer contacto

Organicé la web alrededor de las preguntas que pueden aparecer antes de consultar: quién atiende, en qué zona, qué servicios ofrece y cómo se coordina una primera visita.

La presentación del profesional, las descripciones de servicios y las opciones de contacto permiten recorrer esa información desde el teléfono o una pantalla más amplia.

<div class="case-capture-gallery">
<figure>
  <a href="/case-studies/kinesiology-landing/cover-2026-09-27.webp"><img src="/case-studies/kinesiology-landing/cover-2026-09-27.webp" alt="Portada de la web de kinesiología domiciliaria con fotografía de Ramiro Cosa, presentación del servicio en Neuquén y enlaces de contacto y del proceso de atención." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Presentación del profesional, el servicio en Neuquén y las opciones de contacto.</figcaption>
</figure>
</div>

## Orientar la consulta

Implementé un recorrido en el que la persona elige una situación, lee una orientación inicial y puede abrir WhatsApp con un mensaje preparado para esa opción.

El contenido está definido para cada alternativa. Es un recorrido de orientación y contacto; no realiza diagnósticos ni automatiza una evaluación clínica.

También adapté los mensajes según el punto de entrada, como una consulta para un familiar o por un servicio específico.

## Decisiones de implementación

- **Relacionar contenido y contacto.** Los enlaces de WhatsApp conservan el contexto de la opción elegida para preparar el inicio de la conversación.
- **Describir cada página.** Implementé títulos, descripciones, URLs canónicas y metadatos para compartir enlaces en inicio, servicios y orientación. El sitemap y los datos estructurados describen el sitio y el servicio en Neuquén.
- **Cuidar la navegación.** La interfaz incluye imágenes con tamaños responsive, prioridad de carga para la imagen principal, foco visible y un enlace para saltar al contenido.

## Medir la interacción sin confundirla con resultados

Incorporé eventos para identificar desde qué botón se intenta iniciar el contacto y hasta dónde se recorre la página. La integración con Google Analytics es opcional y está limitada a las rutas públicas.

El evento `whatsapp_intent` representa un clic de intención de contacto. No demuestra que se haya enviado el mensaje, concretado una consulta o acordado un turno.

Antes de enviar el destino de WhatsApp en ese evento, el código elimina los parámetros de la URL que contienen el mensaje preparado.

## Pruebas y alcance actual

El repositorio incluye pruebas de metadatos, sitemap, mensajes de WhatsApp y eventos de analítica.

La conversación y la coordinación continúan fuera del sitio. La web no confirma disponibilidad ni reserva turnos.

Este caso corresponde a la web pública. La aplicación clínica privada se desarrolla en un repositorio separado y tiene su propio caso en el portfolio.
