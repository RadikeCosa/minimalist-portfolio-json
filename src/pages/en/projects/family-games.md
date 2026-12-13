---
layout: "../../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Family Games"
seoTitle: "Family Games · Ramiro Nicolás Cosa"
description: "An app for playing together in person, with each player connected through their own phone. This case study covers Impostor and Tutti Frutti and the decisions involved in coordinating the same game across devices."
seoDescription: "Building Impostor and Tutti Frutti: game flows, synchronization across devices, and rule validation with Next.js, Supabase, and PostgreSQL."
locale: "en"
alternateUrl: "/proyectos/juegos-familiares/"
role: "My contribution: Game flows, rules, and full-stack implementation."
status: "Impostor and Tutti Frutti are live · Internet connection required."
stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"]
website: "https://juegos-familiares.vercel.app/"
websiteLabel: "Open games"
repository: "https://github.com/RadikeCosa/juegos-familiares"
repositoryLabel: "View source"
---

## Playing together on separate phones

In Impostor, each player checks their private information and shares clues in person before voting. In Tutti Frutti, players enter answers for the same letter and categories, then review them together.

The development challenge was coordinating these game flows: what each player can see, which actions are available, and when the game can move forward.

## What I built

I designed the game flows and implemented the interfaces, persistence, and communication between devices. The platform shares access to groups and rooms, while each game retains its own rules and states.

<div class="games-case-gallery">
<figure class="games-case-capture games-case-capture-1">
  <a href="/case-studies/impostor/private-role-local.webp"><img src="/case-studies/impostor/private-role-local.webp" alt="Impostor screen showing the word “tres” and a control to start the round." width="395" height="581" loading="lazy" decoding="async" /></a>
  <figcaption>Private information during an Impostor round.</figcaption>
</figure>
<figure class="games-case-capture games-case-capture-2">
  <a href="/case-studies/impostor/voting-local.webp"><img src="/case-studies/impostor/voting-local.webp" alt="Impostor voting screen with two test participants and a Vote button." width="395" height="581" loading="lazy" decoding="async" /></a>
  <figcaption>Selecting a player during voting.</figcaption>
</figure>
<figure class="games-case-capture games-case-capture-3">
  <a href="/case-studies/juegos-familiares/tutti-frutti-round.png"><img src="/case-studies/juegos-familiares/tutti-frutti-round.png" alt="Tutti Frutti screen showing the letter D, five empty answer fields, and game settings." width="1416" height="4722" loading="lazy" decoding="async" /></a>
  <figcaption>Letter, answers, and settings for a Tutti Frutti round.</figcaption>
</figure>
</div>

## Technical decisions

- **Validate actions outside the browser.** In Impostor, protected operations check identity, permissions, and game state through PostgreSQL functions. Access policies and authorized reads limit the information each player receives.
- **Use Realtime to signal changes.** Notifications allow connected screens to update. Persisted database state remains the reference for reconstructing the game.
- **Recover context on return.** The Impostor client queries authorized state to recover the session when a player returns to the app. This does not resolve every disconnection scenario.

## Use and validation

Impostor has been used in more than 100 family games. Observing those sessions informed improvements to wording, game flows, and behaviour across devices. This figure applies only to Impostor.

The repository includes unit tests, database validation, and permission and synchronization checks.

## Scope and limitations

The experience is designed for small groups gathering in person and requires an internet connection. In Impostor, a player disconnecting during a session can prevent actions that require everyone’s participation from completing.
