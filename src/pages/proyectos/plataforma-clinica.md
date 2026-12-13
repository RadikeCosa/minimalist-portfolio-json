---
layout: "../../layouts/ProjectCaseLayout.astro"
presentation: "editorial"
title: "Aplicación clínica para kinesiología domiciliaria"
seoTitle: "Aplicación clínica para kinesiología domiciliaria · Ramiro Nicolás Cosa"
description: "Una aplicación privada para organizar consultas, pacientes, tratamientos y visitas domiciliarias, registrar la atención y preparar informes. La desarrollé desde mi práctica profesional, con reglas implementadas en TypeScript y persistencia clínica mediante HAPI FHIR."
seoDescription: "Desarrollo de una aplicación clínica local con Next.js, TypeScript y HAPI FHIR: agenda, visitas e informes. En evaluación con datos ficticios y sin demo pública."
locale: "es"
alternateUrl: "/en/projects/clinical-platform/"
role: "Mi aporte: Análisis de procesos, diseño de flujos e implementación full stack."
status: "Funciona localmente con datos ficticios · En desarrollo y evaluación · Sin demo pública."
stack: ["Next.js", "TypeScript", "HAPI FHIR", "FHIR R4", "Vitest", "Playwright"]
repository: "https://github.com/RadikeCosa/kinesiologia-clinica"
repositoryLabel: "Ver código"
---

## Del trabajo cotidiano al software

El proyecto parte de mi experiencia en kinesiología domiciliaria: recibir una consulta, coordinar visitas, registrar lo realizado y recuperar esa información para continuar la atención.

Definí un modelo que distingue consulta, paciente, tratamiento, visita, evaluación e informe. Esa separación permite representar situaciones diferentes sin convertir cada contacto en un tratamiento ni confundir una cita programada con una atención realizada.

## Qué construí

Implementé los recorridos de ingreso, consultas, pacientes, agenda y visitas. La vista Hoy reúne pendientes del día y permite organizar el recorrido; cambiar el orden de las visitas no modifica sus horarios acordados.

El registro de una visita reúne estado y respuesta, intervención realizada y, cuando corresponde, evaluaciones, procedimientos y próximo paso.

También desarrollé resúmenes editables para familiares e informes por período que pueden revisarse antes de guardarse y descargarse como PDF. Preparar una comunicación no acredita su envío: la revisión y el envío son manuales.

<p class="clinical-image-notice">Todas las capturas de este caso utilizan datos ficticios.</p>

<div class="case-capture-gallery case-capture-gallery--portrait">
<figure>
  <a href="/case-studies/clinical-app/today-fictional.png"><img src="/case-studies/clinical-app/today-fictional.png" alt="Vista Hoy de la aplicación clínica con navegación por días y visitas de pacientes ficticios, con horario, estado y acciones de registro." width="750" height="2726" loading="lazy" decoding="async" /></a>
  <figcaption>Organización de las visitas del día en un entorno local con datos ficticios.</figcaption>
</figure>
<figure>
  <a href="/case-studies/clinical-app/visit-fictional.png"><img src="/case-studies/clinical-app/visit-fictional.png" alt="Formulario de una visita ficticia con horarios, precauciones y campos de estado y respuesta, intervención realizada, evaluaciones y próximo paso." width="750" height="3778" loading="lazy" decoding="async" /></a>
  <figcaption>Formulario móvil de registro de una visita. Entorno local y datos ficticios.</figcaption>
</figure>
</div>

## Guardar una visita sin duplicarla

El cierre de una visita valida los datos y prepara los registros relacionados para guardarlos juntos mediante una transacción FHIR.

Implementé controles de versión para detectar cambios sobre información ya leída. Los reintentos conservan la identidad de la operación y comprueban el contenido: si se pierde una respuesta, la aplicación puede reconocer una escritura ya realizada sin duplicarla ni tratar datos diferentes como el mismo reintento.

Las correcciones y anulaciones requieren un motivo. Los reemplazos de informes conservan los originales.

## Separar las reglas del formato clínico

Organicé el código en presentación, casos de uso, dominio y adaptadores de infraestructura. Las reglas del dominio no dependen de Next.js ni del formato FHIR.

Los adaptadores convierten los conceptos de la aplicación en recursos FHIR R4. HAPI aporta el servidor y la persistencia; la aplicación implementa los flujos, las validaciones y la integración.

El navegador no consulta HAPI directamente. El uso de FHIR permite trabajar con un estándar existente, pero no acredita interoperabilidad con otros sistemas: esas integraciones no están implementadas.

## Acceso y revisión profesional

La aplicación implementa ingreso con passkeys, sesiones por dispositivo y mecanismos de revocación y recuperación. La validación con un autenticador independiente y el recorrido físico completo de recuperación siguen pendientes.

Los informes y resúmenes requieren revisión profesional. La aplicación no realiza interpretaciones clínicas automáticas ni sustituye las decisiones del profesional.

## Pruebas y límites actuales

El repositorio incluye pruebas unitarias de reglas y casos de uso, integración con un servidor HAPI local de pruebas y recorridos de navegador. Entre los escenarios cubiertos están los reintentos, las respuestas perdidas, los conflictos de versión y las correcciones.

El entorno actual funciona localmente, con conexión y datos ficticios. El piloto con datos reales permanece deshabilitado y la aplicación no tiene una demo pública.

La operación está diseñada para una sola instancia del servidor de la aplicación. El trabajo offline no está implementado y los borradores de informes y resúmenes se mantienen en memoria: cerrar o recargar la página puede perderlos.

Quedan pendientes validaciones de uso, acceso y recuperación, informes en dispositivos físicos y aceptación operativa antes de habilitar datos reales.
