---
layout: "../../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Family Utils"
description: "A platform of family tools with profiles, permissions, and shared data, built with Next.js, TypeScript, and PostgreSQL."
locale: "en"
alternateUrl: "/proyectos/family-utils/"
role: "Product design and full-stack development"
status: "Private family platform · PWA support"
stack:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "CSS Modules"
  - "PostgreSQL"
  - "Drizzle"
  - "Better Auth"
website: "https://family-utils-umber.vercel.app/"
websiteLabel: "Open Family Utils"
coverImage: "/case-studies/family-utils/home-test.png"
coverImageAlt: "Family Utils home page with a fictional test family and the app catalogue."
coverImageCaption: "Local test screenshot with fictional data."
---

## One shared space for everyday life

I developed Family Utils to bring together tools that help organize family life: assigning chores, planning meals, sharing shopping lists, and checking activities in one place.

My work covers the user experience, interface, data model, and rules that determine what each member can view or change. The interface is designed for phones, with navigation that adapts to larger screens.

## Different tools, shared navigation

The platform brings together utilities with different needs:

- **Chores and routines:** daily organization, responsibilities, and history.
- **Menus, recipes, and shopping:** meal planning, shared recipes, and shopping lists. Transferring ingredients to a list includes a review step before confirming what will be added.
- **Family film collection:** a collection of films with personal viewing states, ratings, and family filters.
- **Gallery:** organizing drawings and collections, with access controls for sharing them.
- **Sports:** schedules, results, and family predictions for River Plate, UFC, and the Champions League.
- **Training:** personal planning, session records, and history.
- **Weather and kitchen:** weather forecasts and conversions for measurements, ingredients, and temperatures.

Each utility keeps its own rules. Available apps depend on configuration, while shared navigation lets users move between them and retain the context of each flow.

<div class="family-utils-gallery">
  <figure>
    <img src="/case-studies/family-utils/recipe-test.png" alt="The fictional Tarta de prueba recipe in the Family Utils mobile interface." width="390" height="900" loading="lazy" decoding="async" />
    <figcaption>A test recipe in the mobile interface. Fictional data.</figcaption>
  </figure>
  <figure>
    <img src="/case-studies/family-utils/cinemateca-test.png" alt="A fictional family's film collection with the sample film Una película en familia." width="390" height="900" loading="lazy" decoding="async" />
    <figcaption>Film collection in a local test session. Fictional data.</figcaption>
  </figure>
</div>

## Server-side profiles and permissions

I implemented authentication with Better Auth and organized members within each family. Operations check identity, family membership, and permissions on the server.

This distinguishes shared information, personal content, and administrative actions. For example, a shopping list can have designated editors, while training records belong to each member’s personal space.

## Shared changes and concurrent editing

When several people use a tool from different devices, its state can change while someone is editing.

For Chores, I implemented version checks: if a record has changed since it was opened, the API reports a conflict and requires the information to be refreshed. Transactions group related operations so their changes are saved consistently.

Task queries use revisions and ETags to check whether the list needs updating. Synchronization relies on reading persisted state and detecting changes.

## Integrations with defined boundaries

The kitchen converter calculates on the device while the page is open, without storing queries. It can be used without signing in.

The sports module works with content managed within the platform. Although the repository retains adapters for external providers, their automation is disabled in the current code.

The application also includes server-side weather queries, with caching and handling for incomplete or outdated responses.

## Testing and evolution

The repository includes business-rule tests, PostgreSQL integration tests, and mobile user-flow tests with Playwright.

Separating rules, data access, and presentation allows each utility to be reviewed according to its scope. Schema changes are maintained through migrations, and features that require activation are controlled on the server.

## Status and access

Family Utils is a private family project with PWA support. Flows that read or save shared data require an internet connection.

The site includes public features such as the kitchen converter. Tools that work with family information require authorization; opening the link does not grant access to that data.
