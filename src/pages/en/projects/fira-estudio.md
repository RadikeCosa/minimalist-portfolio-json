---
layout: "../../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Fira Estudio"
seoTitle: "Fira Estudio · Ramiro Nicolás Cosa"
description: "A web catalogue of handmade textile products, built around the client’s visual identity. Visitors can explore products, check their details, and prepare a WhatsApp enquiry containing their selected product and variant."
seoDescription: "Building a handmade textile catalogue with Next.js and TypeScript: the client’s visual identity, product variants, and WhatsApp enquiries, without online payments."
locale: "en"
alternateUrl: "/proyectos/fira-estudio/"
role: "My contribution: Web design and implementation · Adapting the product scope."
status: "Web catalogue · No online purchases or payments."
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"]
website: "https://fira-estudio-cyan.vercel.app/"
websiteLabel: "Open catalogue"
repository: "https://github.com/RadikeCosa/fira-estudio"
repositoryLabel: "View source"
---

## A website for showcasing handmade work

I developed the website to introduce the business and organize its products into a catalogue. Using the visual identity supplied by the client, I translated it into the layout, typography, and presentation of product photography.

Product pages bring together images, descriptions, variants, materials, care instructions, and production lead times. Availability is presented as reference information to check with the business.

<div class="case-capture-gallery">
<figure>
  <a href="/case-studies/fira/home-cover-2026-09-27.webp"><img src="/case-studies/fira/home-cover-2026-09-27.webp" alt="Fira Estudio homepage with a photograph of textiles on a table and a link to explore the catalogue." width="1200" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Introducing the business and linking to the catalogue.</figcaption>
</figure>
<figure>
  <a href="/case-studies/fira/product-detail-2026-09-27.webp"><img src="/case-studies/fira/product-detail-2026-09-27.webp" alt="Camino de Mesa Magnolia product page with an image gallery, description, delivery time, material, and care instructions." width="1200" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Product page with photographs, description, material, and care instructions.</figcaption>
</figure>
</div>

## From online store to catalogue

The project began with an online-store scope that included a Mercado Pago payment implementation.

Handmade production required confirming availability and the details of each order before accepting payment. I adapted the website to that process: browse the catalogue and speak with the business before agreeing on a purchase.

The current product does not offer a cart, checkout, payments, or online order creation. The earlier implementation remains in the project’s Git history.

## Enquiries with context

I implemented variant selection and WhatsApp messages containing the selected product and option. This lets visitors start an enquiry with those details already prepared.

The link opens a conversation; it does not confirm availability, reserve products, or record a purchase on the website.

## Technical decisions

- **Separate presentation from data access.** The catalogue uses Supabase and a data-access layer to retrieve products, categories, variants, and images.
- **Prepare each page for search engines and shared links.** I implemented metadata, canonical URLs, a sitemap, and structured data. Filtered and paginated pages have specific indexing rules.
- **Adapt images to the screen.** The interface uses image components with responsive sizing and lazy loading where appropriate.

## Testing and maintenance

The repository includes unit and browser tests for navigation, variant selection, enquiry messages, and catalogue behaviour across screen sizes. It also contains accessibility and keyboard-navigation checks.

Adapting the website into a catalogue included removing transactional-flow dependencies from the public website’s operation.

## Current scope

Fira Estudio is a digital showcase with manual contact. The website presents products and supports enquiries; availability and order details are confirmed directly with the business.
