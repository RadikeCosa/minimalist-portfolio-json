---
layout: "../../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Clinical App for Home Physiotherapy"
seoTitle: "Clinical App for Home Physiotherapy · Ramiro Nicolás Cosa"
description: "A private application for organizing enquiries, patients, treatments, and home visits, recording care, and preparing reports. I developed it around my professional practice, with rules implemented in TypeScript and clinical persistence through HAPI FHIR."
seoDescription: "Building a local clinical app with Next.js, TypeScript, and HAPI FHIR: scheduling, visits, and reports. Under evaluation with fictional data and no public demo."
locale: "en"
alternateUrl: "/proyectos/plataforma-clinica/"
role: "My contribution: Process analysis, workflow design, and full-stack implementation."
status: "Runs locally with fictional data · In development and evaluation · No public demo."
stack: ["Next.js", "TypeScript", "HAPI FHIR", "FHIR R4", "Vitest", "Playwright"]
repository: "https://github.com/RadikeCosa/kinesiologia-clinica"
repositoryLabel: "View source"
---

## From everyday practice to software

The project draws on my experience in home physiotherapy: receiving an enquiry, coordinating visits, recording care, and retrieving that information to support subsequent visits.

I defined a model that distinguishes enquiries, patients, treatments, visits, evaluations, and reports. This separation represents different situations without turning every enquiry into a treatment or confusing a scheduled appointment with care that has already taken place.

## What I built

I implemented the sign-in, enquiry, patient, scheduling, and visit flows. The Today view brings together the day’s pending work and supports arranging the visit sequence; changing that sequence does not change agreed appointment times.

A visit record brings together the patient’s status and response, the intervention performed, and, where relevant, evaluations, procedures, and next steps.

I also developed editable summaries for families and period reports that can be reviewed before saving and downloaded as PDFs. Preparing a communication does not establish that it was sent: review and sending remain manual.

<p class="clinical-image-notice">All screenshots in this case study use fictional data.</p>

<div class="case-capture-gallery case-capture-gallery--portrait">
<figure>
  <a href="/case-studies/clinical-app/today-fictional.png"><img src="/case-studies/clinical-app/today-fictional.png" alt="Clinical app Today view with day navigation and fictional patients’ visits, showing times, statuses, and recording actions." width="750" height="2726" loading="lazy" decoding="async" /></a>
  <figcaption>Organizing the day’s visits in a local environment with fictional data.</figcaption>
</figure>
<figure>
  <a href="/case-studies/clinical-app/visit-fictional.png"><img src="/case-studies/clinical-app/visit-fictional.png" alt="Fictional visit form with times, precautions, and fields for status and response, intervention performed, evaluations, and next steps." width="750" height="3778" loading="lazy" decoding="async" /></a>
  <figcaption>Mobile visit-recording form. Local environment and fictional data.</figcaption>
</figure>
</div>

## Saving a visit without duplicating it

Completing a visit validates the data and prepares related records to be saved together through a FHIR transaction.

I implemented version checks to detect changes to previously read information. Retries retain the operation’s identity and check its content: if a response is lost, the application can recognize an existing write without duplicating it or treating different data as the same retry.

Corrections and annulments require a reason. Report replacements preserve the originals.

## Separating rules from the clinical format

I organized the code into presentation, use cases, domain, and infrastructure adapters. Domain rules do not depend on Next.js or the FHIR format.

Adapters map application concepts to FHIR R4 resources. HAPI provides the server and persistence; the application implements the workflows, validation, and integration.

The browser does not query HAPI directly. Using FHIR provides an established standard to work with, but does not establish interoperability with other systems: those integrations are not implemented.

## Access and professional review

The application implements passkey sign-in, per-device sessions, and revocation and recovery mechanisms. Validation with an independent authenticator and the complete recovery flow on physical devices remain pending.

Reports and summaries require professional review. The application does not provide automated clinical interpretations or replace the professional’s decisions.

## Testing and current limitations

The repository includes unit tests for rules and use cases, integration tests against a local HAPI test server, and browser flows. Covered scenarios include retries, lost responses, version conflicts, and corrections.

The current environment runs locally, requires a connection, and uses fictional data. The real-data pilot remains disabled, and the application has no public demo.

Operation is designed for a single application-server instance. Offline work is not implemented, and report and summary drafts remain in memory: closing or reloading the page can lose them.

Further validation of usability, access and recovery, reports on physical devices, and operational acceptance is required before enabling real data.
