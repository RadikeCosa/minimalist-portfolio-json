---
layout: "../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Juegos Familiares"
seoTitle: "Juegos Familiares · Ramiro Nicolás Cosa"
description: "Una aplicación para compartir juegos en persona, con cada participante conectado desde su teléfono. Este caso recorre Impostor y Tutti Frutti y las decisiones necesarias para coordinar una misma partida entre dispositivos."
seoDescription: "Desarrollo de Impostor y Tutti Frutti: flujos de juego, sincronización entre dispositivos y validación de reglas con Next.js, Supabase y PostgreSQL."
locale: "es"
alternateUrl: "/en/projects/family-games/"
role: "Mi aporte: Diseño de flujos, reglas e implementación full stack."
status: "Impostor y Tutti Frutti publicados · Requieren conexión a internet."
stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"]
website: "https://juegos-familiares.vercel.app/"
websiteLabel: "Abrir juegos"
repository: "https://github.com/RadikeCosa/juegos-familiares"
repositoryLabel: "Ver código"
---

## Jugar juntos desde distintos teléfonos

En Impostor, cada participante consulta su información privada y comparte pistas en persona antes de votar. En Tutti Frutti, cada persona completa respuestas para una misma letra y categorías, que después se revisan en grupo.

El desafío de desarrollo fue coordinar esos recorridos: qué puede ver cada participante, qué acciones tiene disponibles y cuándo puede avanzar la partida.

## Qué construí

Diseñé los flujos de juego e implementé las interfaces, la persistencia y la comunicación entre dispositivos. La plataforma comparte el acceso a grupos y salas, mientras cada juego conserva sus reglas y estados.

<div class="games-case-gallery">
<figure class="games-case-capture games-case-capture-1">
  <a href="/case-studies/impostor/private-role-local.webp"><img src="/case-studies/impostor/private-role-local.webp" alt="Pantalla de Impostor con la palabra «tres» visible y un control para comenzar la ronda." width="395" height="581" loading="lazy" decoding="async" /></a>
  <figcaption>Consulta privada durante una ronda de Impostor.</figcaption>
</figure>
<figure class="games-case-capture games-case-capture-2">
  <a href="/case-studies/impostor/voting-local.webp"><img src="/case-studies/impostor/voting-local.webp" alt="Pantalla de votación de Impostor con dos participantes de prueba y el botón Votar." width="395" height="581" loading="lazy" decoding="async" /></a>
  <figcaption>Selección de un participante durante la votación.</figcaption>
</figure>
<figure class="games-case-capture games-case-capture-3">
  <a href="/case-studies/juegos-familiares/tutti-frutti-round.png"><img src="/case-studies/juegos-familiares/tutti-frutti-round.png" alt="Pantalla de Tutti Frutti con la letra D, cinco campos de respuesta vacíos y la configuración de la partida." width="1416" height="4722" loading="lazy" decoding="async" /></a>
  <figcaption>Letra, respuestas y configuración de una ronda de Tutti Frutti.</figcaption>
</figure>
</div>

## Decisiones técnicas

- **Validar las acciones fuera del navegador.** En Impostor, las operaciones protegidas comprueban identidad, permisos y estado mediante funciones de PostgreSQL. Las políticas de acceso y las lecturas autorizadas limitan qué información recibe cada participante.
- **Usar Realtime para avisar de cambios.** Las notificaciones permiten actualizar las pantallas conectadas. El estado persistido en la base de datos sigue siendo la referencia para reconstruir la partida.
- **Recuperar el contexto al volver.** El cliente de Impostor consulta el estado autorizado para recuperar la sesión al regresar a la aplicación. Esto no implica resolver todos los casos de desconexión.

## Uso y validación

Impostor se utilizó en más de 100 partidas familiares. La observación de esas sesiones permitió ajustar textos, recorridos y comportamientos entre dispositivos. Esta cifra corresponde únicamente a Impostor.

El repositorio incluye pruebas unitarias, validaciones de base de datos y comprobaciones de permisos y sincronización.

## Alcance y límites

La experiencia está pensada para grupos pequeños que se reúnen en persona y requiere conexión a internet. En Impostor, una desconexión durante la sesión puede impedir completar acciones que necesitan la participación de todo el grupo.
