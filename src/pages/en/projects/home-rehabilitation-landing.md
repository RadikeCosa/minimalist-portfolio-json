---
layout: "../../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Home Physiotherapy Website"
seoTitle: "Home Physiotherapy Website · Ramiro Nicolás Cosa"
description: "A website explaining the home physiotherapy service in Neuquén and guiding visitors towards a first conversation on WhatsApp. I designed the content, enquiry flow, and implementation around my professional experience."
seoDescription: "Building a home physiotherapy website for Neuquén with Next.js and TypeScript: content, initial guidance, local SEO, and WhatsApp contact."
locale: "en"
alternateUrl: "/proyectos/landing-kinesiologia/"
role: "My contribution: Web design, content, and implementation."
status: "Public informational website · Contact through WhatsApp."
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
website: "https://kinesiologiaadomicilio.vercel.app/"
websiteLabel: "Open website"
repository: "https://github.com/RadikeCosa/kinesiologiaadomicilio"
repositoryLabel: "View source"
---

## Explaining the service before first contact

I organized the website around questions visitors may have before making an enquiry: who provides care, which area is covered, what services are offered, and how a first visit is arranged.

The professional introduction, service descriptions, and contact options make that information available on phones and larger screens.

<div class="case-capture-gallery">
<figure>
  <a href="/case-studies/kinesiology-landing/cover-2026-09-27.webp"><img src="/case-studies/kinesiology-landing/cover-2026-09-27.webp" alt="Home physiotherapy website homepage with a photograph of Ramiro Cosa, an introduction to the service in Neuquén, and links for contact and the care process." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Introducing the professional, the service in Neuquén, and contact options.</figcaption>
</figure>
</div>

## Guiding the enquiry

I implemented a flow where visitors select a situation, read initial guidance, and can open WhatsApp with a message prepared for that option.

The content is predefined for each alternative. This is a guidance and contact flow; it does not provide diagnoses or automate a clinical assessment.

I also adapted messages to their entry point, such as an enquiry for a family member or about a specific service.

## Implementation decisions

- **Connect content with contact.** WhatsApp links retain the context of the selected option to prepare the start of the conversation.
- **Describe each page.** I implemented titles, descriptions, canonical URLs, and link-sharing metadata for the home, services, and guidance pages. The sitemap and structured data describe the website and the service in Neuquén.
- **Support navigation.** The interface includes responsively sized images, priority loading for the main image, visible focus, and a skip-to-content link.

## Measuring interaction without treating it as an outcome

I added events to identify which button starts a contact attempt and how far visitors scroll. Google Analytics integration is optional and limited to public routes.

The `whatsapp_intent` event represents a click indicating contact intent. It does not establish that a message was sent, an enquiry took place, or an appointment was agreed.

Before sending the WhatsApp destination with that event, the code removes URL parameters containing the prepared message.

## Testing and current scope

The repository includes tests for metadata, the sitemap, WhatsApp messages, and analytics events.

Conversation and coordination continue outside the website. The website does not confirm availability or book appointments.

This case study covers the public website. The private clinical application is developed in a separate repository and has its own portfolio case study.
