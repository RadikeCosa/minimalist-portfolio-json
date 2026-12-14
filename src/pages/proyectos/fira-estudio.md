---
layout: "../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Fira Estudio"
seoTitle: "Fira Estudio · Ramiro Nicolás Cosa"
description: "Un catálogo web de productos textiles artesanales, desarrollado a partir de la identidad visual del cliente. Permite explorar productos, consultar sus características y preparar una consulta por WhatsApp con el producto y la variante elegidos."
seoDescription: "Desarrollo de un catálogo de textiles artesanales con Next.js y TypeScript: identidad visual del cliente, variantes de producto y consultas por WhatsApp, sin pagos online."
locale: "es"
alternateUrl: "/en/projects/fira-estudio/"
role: "Mi aporte: Diseño e implementación web · Adaptación del alcance del producto."
status: "Catálogo web · Sin compras ni pagos online."
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"]
website: "https://fira-estudio-cyan.vercel.app/"
websiteLabel: "Abrir catálogo"
repository: "https://github.com/RadikeCosa/fira-estudio"
repositoryLabel: "Ver código"
---

## Una web para presentar el trabajo artesanal

Desarrollé el sitio para presentar el emprendimiento y organizar sus productos en un catálogo. Trabajé a partir de la identidad visual aportada por el cliente y la trasladé a la composición, la tipografía y la presentación de las fotografías.

Las fichas reúnen imágenes, descripción, variantes, materiales, cuidados y tiempos de confección. La disponibilidad se presenta como información de referencia para consultar con el emprendimiento.

<div class="case-capture-gallery">
<figure>
  <a href="/case-studies/fira/home-cover-2026-09-27.webp"><img src="/case-studies/fira/home-cover-2026-09-27.webp" alt="Portada de Fira Estudio con una fotografía de textiles sobre una mesa y el enlace Explorar el catálogo." width="1200" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Presentación del emprendimiento y acceso al catálogo.</figcaption>
</figure>
<figure>
  <a href="/case-studies/fira/product-detail-2026-09-27.webp"><img src="/case-studies/fira/product-detail-2026-09-27.webp" alt="Ficha del Camino de Mesa Magnolia con galería de imágenes, descripción, tiempo de entrega, material e instrucciones de cuidado." width="1200" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Ficha de producto con fotografías, descripción, material y cuidados.</figcaption>
</figure>
</div>

## De tienda online a catálogo

El proyecto comenzó con un alcance de tienda online que incluía una implementación de pagos con Mercado Pago.

La confección artesanal requería confirmar disponibilidad y condiciones de cada encargo antes de aceptar el pago. Adapté el sitio a ese funcionamiento: explorar el catálogo y conversar con el emprendimiento antes de acordar la compra.

El producto actual no ofrece carrito, checkout, pagos ni creación de pedidos online. La implementación anterior se conserva en el historial del proyecto.

## Consultas con contexto

Implementé la selección de variantes y la generación de mensajes de WhatsApp que incluyen el producto y la opción elegidos. Así, la consulta puede comenzar con esa información preparada.

El enlace abre una conversación; no confirma disponibilidad, reserva productos ni registra una compra en el sitio.

## Decisiones técnicas

- **Separar presentación y acceso a datos.** El catálogo utiliza Supabase y una capa de acceso a datos para consultar productos, categorías, variantes e imágenes.
- **Preparar cada página para buscadores y enlaces compartidos.** Implementé metadatos, URLs canónicas, sitemap y datos estructurados. Las páginas de filtros y paginación tienen reglas de indexación específicas.
- **Adaptar las imágenes a la pantalla.** La interfaz utiliza componentes de imagen con tamaños responsive y carga diferida donde corresponde.

## Pruebas y mantenimiento

El repositorio incluye pruebas unitarias y de navegador para navegación, selección de variantes, mensajes de consulta y comportamiento del catálogo en distintos tamaños de pantalla. También contiene comprobaciones de accesibilidad y navegación por teclado.

La adaptación a catálogo incluyó retirar las dependencias del flujo transaccional del funcionamiento público del sitio.

## Alcance actual

Fira Estudio es una vidriera digital con contacto manual. El sitio presenta los productos y facilita la consulta; la confirmación de disponibilidad y las condiciones del encargo se resuelven directamente con el emprendimiento.
