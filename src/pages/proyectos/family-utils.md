---
layout: "../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Family Utils"
description: "Una plataforma de herramientas familiares con perfiles, permisos y datos compartidos, desarrollada con Next.js, TypeScript y PostgreSQL."
locale: "es"
alternateUrl: "/en/projects/family-utils/"
role: "Diseño de producto y desarrollo full stack"
status: "Plataforma familiar privada · Soporte PWA"
stack:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "CSS Modules"
  - "PostgreSQL"
  - "Drizzle"
  - "Better Auth"
website: "https://family-utils-umber.vercel.app/"
websiteLabel: "Abrir Family Utils"
coverImage: "/case-studies/family-utils/home-test.png"
coverImageAlt: "Inicio de Family Utils con una familia ficticia de prueba y el catálogo de aplicaciones."
coverImageCaption: "Captura local de prueba con datos ficticios."
---

## Un espacio común para lo cotidiano

Desarrollé Family Utils para reunir herramientas que ayudan a organizar la vida familiar: repartir tareas, planificar comidas, compartir compras y consultar actividades desde un mismo lugar.

Mi trabajo abarca la experiencia de uso, la interfaz, el modelo de datos y las reglas que determinan qué puede consultar o modificar cada integrante. La interfaz está pensada para el teléfono y adapta su navegación a pantallas más amplias.

## Distintas herramientas, una navegación compartida

La plataforma reúne utilidades con necesidades diferentes:

- **Tareas y rutinas:** organización diaria, responsabilidades e historial.
- **Menús, recetas y compras:** planificación de comidas, recetas compartidas y listas de compras. El paso de ingredientes a una lista permite revisar qué se va a incorporar antes de confirmar.
- **Cinemateca:** una colección de películas con estados personales, valoraciones y filtros familiares.
- **Galería:** organización de dibujos y colecciones, con controles de acceso para compartirlos.
- **Deportes:** agendas, resultados y pronósticos familiares para River, UFC y Champions.
- **Entrenamiento:** planificación personal, registro de sesiones y consulta del historial.
- **Clima y cocina:** consulta del pronóstico y conversión de medidas, ingredientes y temperaturas.

Cada utilidad conserva sus propias reglas. Las aplicaciones disponibles dependen de la configuración, y la navegación compartida permite pasar entre ellas conservando el contexto de cada recorrido.

<div class="family-utils-gallery">
  <figure>
    <img src="/case-studies/family-utils/recipe-test.png" alt="Receta ficticia Tarta de prueba en la interfaz móvil de Family Utils." width="390" height="900" loading="lazy" decoding="async" />
    <figcaption>Receta de prueba en la interfaz móvil. Datos ficticios.</figcaption>
  </figure>
  <figure>
    <img src="/case-studies/family-utils/cinemateca-test.png" alt="Cinemateca de una familia ficticia con la película de ejemplo Una película en familia." width="390" height="900" loading="lazy" decoding="async" />
    <figcaption>Cinemateca en una sesión local de prueba. Datos ficticios.</figcaption>
  </figure>
</div>

## Perfiles y permisos en el servidor

Implementé la autenticación con Better Auth y la organización de los integrantes dentro de cada familia. Las operaciones comprueban identidad, pertenencia familiar y permisos en el servidor.

Esto permite distinguir información compartida, contenido personal y acciones de administración. Por ejemplo, una lista de compras puede tener editores definidos, mientras que los registros de entrenamiento pertenecen al ámbito personal de cada integrante.

## Cambios compartidos y concurrencia

Cuando varias personas usan una herramienta desde distintos dispositivos, el estado puede cambiar mientras alguien está editando.

En Tareas implementé comprobaciones de versión: si el registro cambió desde que se abrió, la API informa el conflicto y requiere actualizar la información. Las transacciones agrupan operaciones relacionadas para guardar sus cambios de forma consistente.

Las consultas de tareas utilizan revisiones y ETags para comprobar si la lista necesita actualizarse. La sincronización se apoya en lecturas del estado guardado y en la detección de cambios.

## Integraciones con un alcance definido

El conversor de cocina realiza los cálculos en el dispositivo, con la página abierta, sin guardar las consultas. Puede utilizarse sin iniciar sesión.

El módulo deportivo trabaja con contenido administrado en la plataforma. Aunque el repositorio conserva adaptadores para proveedores externos, su automatización está desactivada en el código actual.

La aplicación también incorpora consultas meteorológicas desde el servidor, con caché y tratamiento de respuestas incompletas o desactualizadas.

## Pruebas y evolución

El repositorio incluye pruebas de reglas de negocio, integración con PostgreSQL y recorridos móviles con Playwright.

La separación entre reglas, acceso a datos y presentación permite revisar cada utilidad según su alcance. Los cambios de esquema se conservan mediante migraciones, y las funciones que requieren activación se controlan desde el servidor.

## Estado y acceso

Family Utils es un proyecto familiar privado con soporte PWA. Los recorridos que consultan o guardan datos compartidos requieren conexión.

El sitio incluye funciones públicas, como el conversor de cocina. Las herramientas que trabajan con información familiar requieren autorización; abrir el enlace no concede acceso a esos datos.
