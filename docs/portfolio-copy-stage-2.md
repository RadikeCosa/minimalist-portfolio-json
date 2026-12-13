# Portfolio claro y verde — textos de la siguiente etapa

**Revisión ES/EN — 13/12/2026.**

Ramiro aprobó e indicó implementar únicamente capacidades, cómo trabajo, trayectoria breve y contacto el 13/12/2026. Las fichas recibieron aprobaciones posteriores registradas más abajo; el pie recibió una aprobación posterior registrada más abajo. La aprobación no autoriza publicación.

La primera etapa (encabezado, inicio y ficha de Juegos Familiares) fue aprobada el 13/12/2026 y se conserva. Esta tanda comprende las fichas pendientes y las secciones restantes de la portada. Los casos extensos, la página Sobre mí y los metadatos tendrán revisiones completas separadas antes de modificarse. Las doce imágenes de Family Utils siguen pendientes de aprobación como material histórico; no se propone reutilizarlas como capturas actuales.

## Orden propuesto de portada

Presentación aprobada → proyectos (Juegos Familiares, Family Utils, Fira, aplicación clínica y landing complementaria) → capacidades → cómo trabajo → trayectoria breve → contacto → pie.

No añadir filtros ni pestañas. Cada ficha debe poder leerse sin abrir el caso y enlazar a la evidencia disponible. Las fichas conservan el patrón de lectura de Juegos Familiares. La landing mantiene jerarquía complementaria, con los mismos campos informativos.

## 02 · Family Utils

Nota de revisión: esta ficha anterior fue reemplazada por los textos de ficha y caso aprobados posteriormente por Ramiro e implementados en `/proyectos/family-utils/` y `/en/projects/family-utils/`. La aprobación de Family Utils no se extiende a las otras fichas pendientes.

### ES — ficha completa

**Título:** Family Utils

**Qué construí**
Una plataforma privada para organizar tareas, comidas, compras y otras actividades familiares desde un mismo espacio.

**Mi aporte**
Desarrollé la interfaz, los perfiles familiares, los permisos de acceso y la persistencia de los datos.

**Tecnologías**
Next.js · TypeScript · PostgreSQL · Drizzle

**Estado**
Plataforma familiar privada · PWA

**Enlaces**
Ver caso de estudio · Abrir Family Utils

**Nota de acceso junto al enlace**
El acceso a la aplicación requiere autorización.

### EN — complete card

**Title:** Family Utils

**What I built**
A private platform for organizing chores, meals, shopping, and other family activities in one shared space.

**My contribution**
I developed the interface, family profiles, access permissions, and data persistence.

**Technologies**
Next.js · TypeScript · PostgreSQL · Drizzle

**Status**
Private family platform · PWA

**Links**
Read case study · Open Family Utils

**Access note beside the link**
Access to the application requires authorization.

### Evidencia y pendientes

- Implementación local inspeccionada: Next.js, TypeScript, PostgreSQL/Drizzle, autenticación y permisos en servidor. La descripción de aportes coincide con el rol ya documentado; la inspección de código acredita la implementación, no autoría independiente.
- La URL abrió en la sesión disponible el 13/12/2026; no se comprobó acceso anónimo. No presentarlo como demo pública.
- No hay URL de repositorio público en la ficha preparada. No añadir un botón de código sin comprobarlo.
- El caso de `9b605cf` necesita actualizar su número de aplicaciones, Biblioteca/Cinemateca y la afirmación sobre sincronización deportiva antes de aprobar su incorporación.
- Destinos propuestos: `/proyectos/family-utils/`, `/en/projects/family-utils/` y `https://family-utils-umber.vercel.app/`. Las rutas del caso aún no existen en la rama actual.
- No integrar esta ficha con un enlace de caso roto: su implementación dependerá de que ficha y caso actualizado queden aprobados.

## 03 · Fira Estudio

### ES — ficha completa

**Título:** Fira Estudio

**Qué construí**
Un catálogo web para presentar productos textiles artesanales y facilitar consultas sobre disponibilidad por WhatsApp.

**Mi aporte**
Desarrollé el sitio a partir de la identidad visual del cliente y adapté la tienda inicial al funcionamiento actual del emprendimiento.

**Tecnologías**
Next.js · TypeScript

**Estado**
Catálogo web · Sin compras ni pagos online

**Enlaces**
Ver caso de estudio · Abrir catálogo · Ver código

### EN — complete card

**Title:** Fira Estudio

**What I built**
A web catalogue showcasing handmade textile products and helping visitors ask about availability through WhatsApp.

**My contribution**
I built the site using the client's visual identity and adapted the original online store to the way the business operates today.

**Technologies**
Next.js · TypeScript

**Status**
Web catalogue · No online purchases or payments

**Links**
Read case study · Open catalogue · View source

### Evidencia y pendientes

- Alcance vigente contrastado con el README del proyecto: catálogo y consultas, sin carrito, checkout ni pagos online.
- Identidad aportada por el cliente e historia de adaptación documentadas en el caso existente del portfolio.
- Tecnologías documentadas en los materiales actuales. Accesibilidad y SEO se explicarán como trabajo realizado donde haya evidencia concreta; no se presentan como nombres de tecnologías ni como resultados medidos.
- Conservar las URLs existentes y volver a comprobar su disponibilidad antes de implementar: caso ES/EN, `https://fira-estudio-cyan.vercel.app/` y `https://github.com/RadikeCosa/fira-estudio`.

## 04 · Aplicación clínica

### ES — ficha completa

**Título:** Aplicación clínica para kinesiología domiciliaria

**Qué construí**
Una aplicación para organizar pacientes, tratamientos y visitas domiciliarias, registrar la atención y preparar informes.

**Mi aporte**
Definí los flujos desde mi práctica profesional e implementé la aplicación, las validaciones de registro y el modelo clínico con FHIR.

**Tecnologías**
Next.js · TypeScript · HAPI FHIR

**Estado**
Funciona localmente · En desarrollo y evaluación · Sin demo pública

**Enlaces**
Ver caso de estudio · Ver código

### EN — complete card

**Title:** Clinical app for home physiotherapy

**What I built**
An app for organizing patients, treatments, and home visits, recording care, and preparing reports.

**My contribution**
I defined the workflows around my professional practice and implemented the app, record validation, and clinical model using FHIR.

**Technologies**
Next.js · TypeScript · HAPI FHIR

**Status**
Runs locally · In development and evaluation · No public demo

**Links**
Read case study · View source

### Evidencia y pendientes

- Funcionamiento local confirmado por Ramiro; no se atribuye despliegue SaaS ni uso clínico comercial.
- Flujos, validaciones y papel de HAPI documentados en el caso actual y sus tres cambios autorizados.
- No afirmar interoperabilidad externa implementada, conformidad legal certificada ni eficacia clínica.
- Mantener solo capturas con datos ficticios y revisar cada imagen y su texto alternativo antes de incorporarla al nuevo diseño.
- Conservar casos ES/EN y `https://github.com/RadikeCosa/kinesiologia-clinica`; no añadir enlace de demo.

## 05 · Proyecto complementario

### ES — ficha completa

**Etiqueta de jerarquía:** También desarrollé

**Título:** Web de kinesiología domiciliaria

**Qué construí**
Un sitio para explicar el servicio de kinesiología domiciliaria en Neuquén y orientar el primer contacto por WhatsApp.

**Mi aporte**
Diseñé el contenido y el recorrido de consulta e implementé la web, los metadatos y los mensajes de contacto según la situación elegida.

**Tecnologías**
Next.js · TypeScript · Tailwind CSS

**Estado**
Sitio informativo · Contacto por WhatsApp

**Enlaces**
Ver caso de estudio · Abrir sitio · Ver código

### EN — complete card

**Hierarchy label:** Also built

**Title:** Home physiotherapy website

**What I built**
A website explaining the home physiotherapy service in Neuquén and guiding visitors towards a first conversation on WhatsApp.

**My contribution**
I designed the content and enquiry flow and implemented the website, metadata, and contact messages tailored to the selected situation.

**Technologies**
Next.js · TypeScript · Tailwind CSS

**Status**
Informational website · Contact through WhatsApp

**Links**
Read case study · Open website · View source

### Evidencia y pendientes

- Contenido, mensajes y metadatos documentados en el caso existente. No afirmar captación, consultas concretadas ni mejora de rendimiento a partir de clics.
- Conservar casos ES/EN y destinos existentes: `https://kinesiologiaadomicilio.vercel.app/` y `https://github.com/RadikeCosa/kinesiologiaadomicilio`. Comprobar disponibilidad antes de implementar.

## Capacidades

Se propone reemplazar el listado suelto de tecnologías por tres grupos breves, después de los proyectos. Las herramientas siguen relacionadas con tareas concretas, sin barras de nivel ni etiquetas de seniority.

### ES — sección completa

**Título:** Qué puedo aportar

**Desarrollo web y datos**
Interfaces con React, Next.js y TypeScript; APIs REST y persistencia con PostgreSQL.

**Análisis e implementación**
Comprender necesidades, definir flujos y reglas de negocio, y traducirlos en una solución que acompañe el trabajo de sus usuarios.

**Pruebas y mantenimiento**
Pruebas unitarias con Vitest y de recorridos con Playwright, revisión de errores y ajustes sobre aplicaciones existentes.

### EN — complete section

**Title:** What I bring

**Web development and data**
Interfaces built with React, Next.js, and TypeScript; REST APIs and PostgreSQL persistence.

**Analysis and implementation**
Understanding needs, defining workflows and business rules, and turning them into software that supports how people work.

**Testing and maintenance**
Unit tests with Vitest, user-flow tests with Playwright, debugging, and improvements to existing applications.

## Forma de trabajo

### ES — sección completa

**Título:** Cómo trabajo

**Entender el problema**
Escucho a quienes van a usar la solución y ordeno necesidades, prioridades y restricciones.

**Definir el alcance**
Organizo los flujos y las etapas de trabajo para decidir qué hace falta resolver primero.

**Implementar y revisar**
Desarrollo por etapas, pruebo el comportamiento y reviso las decisiones a partir del uso.

### EN — complete section

**Title:** How I work

**Understand the problem**
I listen to the people who will use the solution and clarify their needs, priorities, and constraints.

**Define the scope**
I map out workflows and stages of work to decide what needs to be solved first.

**Build and review**
I develop in stages, test the behaviour, and revisit decisions based on use.

## Trayectoria breve

### ES — sección completa

**Título:** Desarrollo con experiencia en salud

Soy desarrollador web y Licenciado en Kinesiología y Fisioterapia. Desde 2020 me formo en desarrollo y construyo proyectos propios y para clientes.

Mi experiencia en atención, coordinación y auditoría de servicios de salud me ayuda a comprender procesos, escuchar necesidades distintas y tomar decisiones dentro de restricciones reales. Aplico esa mirada en proyectos sanitarios y de otros sectores.

**Enlace:** Más sobre mi recorrido

### EN — complete section

**Title:** Web development informed by healthcare

I am a web developer with a degree in Kinesiology and Physiotherapy. Since 2020, I have been studying web development and building projects of my own and for clients.

My experience in patient care, coordination, and healthcare service review helps me understand processes, listen to different needs, and make decisions within real constraints. I bring that perspective to healthcare projects and work in other sectors.

**Link:** More about my background

## Contacto

### ES — sección completa

**Título:** Contacto

Busco oportunidades laborales en desarrollo web e implementación técnica donde pueda aportar programación, análisis de procesos y conocimiento del trabajo en salud. También estoy disponible para conversar sobre proyectos independientes con un alcance concreto.

**Acción principal:** Enviar email

**Enlaces:** Descargar CV · LinkedIn · GitHub

**Asunto del email:** Portfolio — oportunidad profesional

### EN — complete section

**Title:** Contact

I am looking for web development and technical implementation roles where I can contribute programming, process analysis, and an understanding of healthcare work. I am also available to discuss independent projects with a defined scope.

**Primary action:** Email me

**Links:** Download CV · LinkedIn · GitHub

**Email subject:** Portfolio — professional opportunity

### Datos y textos auxiliares de contacto

Se conservan el email, teléfono, perfiles y PDFs existentes. No se copian datos de contacto al borrador ni se cambian sus destinos. Al implementar, usar los datos del CV de cada idioma.

- ES — etiqueta accesible de enlaces: **Perfiles profesionales y CV**.
- EN — accessible link-group label: **Professional profiles and CV**.
- ES — aviso accesible para destinos externos: **(abre una pestaña nueva)**.
- EN — accessible notice for external destinations: **(opens in a new tab)**.
- Los enlaces de caso son internos. Las aplicaciones y repositorios externos mantienen el aviso de pestaña nueva solo si efectivamente se abren así.

## Pie de página

### ES — texto completo

Ramiro Nicolás Cosa

Desarrollo web y análisis funcional

**Enlace:** Volver arriba

### EN — complete text

Ramiro Nicolás Cosa

Web development and functional analysis

**Link:** Back to top

## Pies y alternativas de imágenes

No se aprueban ni sustituyen imágenes en esta tanda. No usar el mismo texto alternativo para imágenes diferentes. Las leyendas y alternativas nuevas se presentarán completas en ES/EN junto con la imagen concreta antes de incorporarlas; no atribuir datos ficticios ni una fecha o versión de captura sin evidencia.

## Verificación y límites de esta propuesta

- Desarrollo e implementación mantienen presencia explícita; salud es un diferencial, sin limitar todas las oportunidades a ese sector.
- Los textos de capacidades se apoyan en el perfil, los proyectos y el contenido actual. No se declara dominio avanzado, trabajo corporativo ni años de experiencia SaaS.
- Las fechas biográficas y el título proceden del perfil y los textos existentes; no son una nueva comprobación externa.
- Fira: alcance vigente contrastado con su README. Resto de fichas: materiales concretos del portfolio y verificaciones de esta conversación, con los límites indicados en cada una.
- No se añadieron métricas, promesas de impacto ni cifras de uso. La cifra de Impostor no se generaliza a otros juegos ni aparece en estas fichas.
- No se ejecutaron suites de los proyectos ni se comprobaron nuevamente los despliegues en esta tanda editorial.
- La aprobación de estos textos no autoriza publicación ni incorporación automática de un caso de Family Utils todavía desactualizado.

## Aprobación posterior de las fichas restantes

Ramiro respondió «Perfecto» a la propuesta completa ES/EN de las fichas de Fira Estudio, aplicación clínica y web de kinesiología. Se implementaron esas fichas con la identidad editorial. Esta aprobación no abarca cambios a los casos extensos ni publicación. El pie continuaba pendiente en esa etapa.


## Aprobación e implementación del pie y metadatos — 13/12/2026

Ramiro aprobó con «Si» la propuesta completa ES/EN de pie, título y descripción de portada, imágenes sociales y alternativas. Implementación local en la rama existente; sin publicación, push ni etiquetas. Los casos extensos no se modifican en esta etapa.

| Elemento | ES | EN |
|---|---|---|
| Nombre | Ramiro Nicolás Cosa | Ramiro Nicolás Cosa |
| Pie | Desarrollo web y análisis de procesos | Web development and process analysis |
| Enlace | Volver arriba | Back to top |
| Título | Ramiro Nicolás Cosa · Desarrollador web | Ramiro Nicolás Cosa · Web developer |
| Descripción | Desarrollador web en Neuquén, Argentina. Proyectos con React, Next.js y TypeScript, análisis de procesos y experiencia en salud. | Web developer based in Neuquén, Argentina. Projects built with React, Next.js, and TypeScript, informed by process analysis and healthcare experience. |
| Imagen: rol | Desarrollador web | Web developer |
| Imagen: línea secundaria | Programación · Procesos · Experiencia en salud | Programming · Processes · Healthcare experience |
| Alternativa | Portfolio de Ramiro Nicolás Cosa, desarrollador web con experiencia en salud. | Portfolio of Ramiro Nicolás Cosa, a web developer with healthcare experience. |

Imágenes PNG/SVG de 1200×630 generadas con Archivo local, fondo #F7F8F5, texto #202923 y acento #205C45, columna lateral y nombre como firma pequeña. Sin emblema grande. URL social con versión nueva para invalidación de caché; se mantienen rutas canónicas y alternativas de idioma. El pie compartido conserva controles de al menos 44×44; la composición editorial se aplica a las páginas que ya usan esa identidad.

Verificación: build y validación estática de 14 rutas; navegador en cinco anchos, axe, teclado, impresión y movimiento reducido. Comprobación exacta de textos y metadatos ES/EN, foco del pie, enlace de retorno al inicio y capturas en 1440×900/390×844 con preferencias clara y oscura. Respaldo previo en `laburo/respaldos/portfolio-antes-pie-metadatos-20261213`; galería en `laburo/artifacts/portfolio-pie-metadatos-2026-12-13`.


## Caso Juegos Familiares — aprobación e implementación posterior, 13/12/2026

Ramiro aprobó con «Si» los textos completos ES/EN del caso, metadatos, pies y alternativas de sus tres capturas. Se implementó solo este caso con la composición editorial de Family Utils. Los archivos de cada idioma contienen la copia aprobada; el layout admite título SEO, descripción SEO y etiqueta de repositorio opcionales sin cambiar los valores por defecto de otros casos.

El caso está centrado en Impostor y Tutti Frutti, sin presentarlos como el total de juegos: la documentación del repositorio inspeccionado en `4b36a9c` registra otros juegos publicados. La cifra de más de 100 partidas sigue siendo un reporte previo de Ramiro, únicamente sobre Impostor. No se ejecutaron pruebas del proyecto de juegos ni se inspeccionó su base remota; el intento de lectura web del despliegue falló. Las pruebas ejecutadas corresponden al portfolio.

Se conservaron las tres imágenes existentes inspeccionadas: palabra privada, votación con participantes de prueba y ronda de Tutti Frutti con respuestas vacías. No se añadieron datos ni imágenes. Respaldo previo en `laburo/respaldos/portfolio-antes-caso-juegos-20261213`. Capturas ES/EN 1440×900 y 390×844 y reportes en `laburo/artifacts/portfolio-caso-juegos-2026-12-13`.

Build y chequeo Astro sin errores, validación estática de 14 rutas y navegador en cinco anchos con axe, teclado e impresión; comprobaciones específicas de texto completo, SEO, controles 44×44 y foco en preferencias clara y oscura. Los otros casos permanecen fuera de esta etapa; no se hizo commit, push, merge, etiqueta ni publicación.


## Caso Fira Estudio — aprobación e implementación posterior, 13/12/2026

Ramiro aprobó con «aprobado» el caso completo ES/EN, los pies y alternativas de las dos imágenes y los metadatos. Se implementaron únicamente las páginas del caso Fira y los estilos necesarios para sus capturas, reutilizando el layout editorial existente. Se actualizaron las comprobaciones que aún esperaban los textos anteriores.

La copia aprobada distingue la implementación histórica de tienda de los pagos reales, que no se afirman, y deja explícito que el producto actual no ofrece carrito, checkout, pagos ni creación de pedidos online. Se retiró la promesa anterior de migrar a Storage y desarrollar un panel, sin incorporarla como tarea. La ficha de portada y los otros casos no se modifican en esta etapa.

Se conservaron byte por byte las capturas de portada y detalle ya inspeccionadas, con pies y alternativas aprobados, sin atribuirles una nueva fecha ni equivalencia con el despliegue actual. Textos aprobados, hashes y capturas de revisión en `laburo/artifacts/portfolio-caso-fira-2026-12-13`; respaldo previo en `laburo/respaldos/portfolio-antes-caso-fira-20261213`.

El repo fuente se inspeccionó previamente en `5dcd677`, sin ejecutar sus suites. La herramienta web pudo abrir GitHub y no el despliegue: no se atribuye una nueva verificación de configuración remota de WhatsApp ni de producción. La presente validación corresponde al portfolio: Astro check y build sin errores, 14 rutas estáticas, navegador en cinco anchos con axe, teclado e impresión; texto completo, SEO, imágenes, foco y controles 44×44 en ES/EN, 1440×900 y 390×844, preferencias clara y oscura.

No se hizo commit, push, merge, etiqueta ni publicación; se preservan los cambios de las etapas anteriores.


## Caso clínico — aprobación e implementación posterior, 13/12/2026

Ramiro aprobó con «aprobados» la propuesta completa ES/EN del caso clínico, pies, alternativas y metadatos. Se implementó en la composición editorial existente; las páginas de cada idioma contienen la copia aprobada. La ficha de portada y los otros casos no se reescribieron. El layout reutilizado incorpora el enlace de código al cierre cuando el caso editorial tiene repositorio y no tiene sitio público.

La revisión previa inspeccionó `kinesiologia-clinica` en `0aacc76`, con árbol limpio. La nueva copia reemplaza el estado anterior de preparación de uso real por el estado documentado: entorno local con datos ficticios, piloto real deshabilitado, sin demo pública. Se retiraron promesas de IA/offline y referencias legales del caso anterior conforme a la propuesta aprobada. Se explicitan los límites de validación, una instancia de servidor y borradores en memoria. No se modificó la aplicación clínica, se habilitó un entorno ni se consultaron datos clínicos.

Las dos capturas ficticias existentes se conservaron byte por byte; los hashes, textos aprobados y capturas ES/EN de 1440×900 y 390×844 están en `laburo/artifacts/portfolio-caso-clinico-2026-12-13`. Respaldo previo en `laburo/respaldos/portfolio-antes-caso-clinico-20261213`. No se presentan como capturas nuevas de la aplicación ni evidencia de uso real.

Validación del portfolio: Astro check y build sin errores; validación estática de 14 rutas; navegador en cinco anchos con axe, teclado, fuentes alternativas, movimiento reducido, touch e impresión. Comprobación de texto completo, SEO, imágenes y pies, aviso de datos ficticios, ausencia de enlace de demo, foco y controles 44×44, ES/EN, escritorio/móvil y preferencias clara/oscura. No se ejecutaron suites de la aplicación clínica.

No se hizo commit, push, merge, etiqueta ni publicación. Los cambios preexistentes y las etapas anteriores se preservan.


## Caso web de kinesiología — aprobación e implementación posterior, 13/12/2026

Ramiro aprobó e indicó implementar el caso completo ES/EN de la web de kinesiología, con pies, alternativa y metadatos, y solicitó capturas de escritorio y móvil sin publicar. Se adaptaron únicamente las dos páginas del caso a la presentación editorial existente, sin modificar estilos ni layout compartido. Se actualizaron las comprobaciones estáticas que esperaban el texto anterior. La ficha de portada y los otros casos se preservan.

La copia distingue orientación pública de evaluación clínica, intención de contacto de envío/consulta/turno, e instrumentación de Analytics de activación efectiva. No se atribuyen mejoras de rendimiento ni resultados de captación. Se retiraron la auditoría histórica y la propuesta de seguimiento futuro del caso anterior conforme a la nueva copia aprobada. La aplicación clínica conserva su propio caso separado.

La revisión previa inspeccionó `kinesiologiaadomicilio` en `df874fe`, preservando los archivos locales no versionados existentes. No se ejecutaron suites ni se consultó analítica o información clínica. El lector web pudo abrir sitio y repositorio, pero devolvió contenido anterior: no acredita equivalencia del despliegue con código local o captura.

La única captura aprobada se conserva byte por byte y muestra la presentación profesional pública, sin pacientes ni información clínica. Textos aprobados, hash y capturas ES/EN 1440×900 y 390×844 están en `laburo/artifacts/portfolio-caso-web-kinesiologia-2026-12-13`. Respaldo previo en `laburo/respaldos/portfolio-antes-caso-web-kinesiologia-20261213`.

Validación del portfolio: Astro check y build sin errores, validación estática de 14 rutas, navegador en cinco anchos con axe, teclado, fuentes alternativas, movimiento reducido, touch e impresión; texto completo, metadatos, imagen, pie y alternativa, enlaces públicos, foco y controles 44×44, ES/EN y preferencias clara/oscura. No se modificó el sitio fuente ni se hizo commit, push, merge, etiqueta o publicación.


## Sobre mí — aprobación e implementación posterior, 13/12/2026

Ramiro aprobó e indicó implementar la propuesta completa ES/EN y los metadatos de Sobre mí, con capturas de escritorio y móvil y sin publicar. Se actualizaron el contenido, el componente AboutPage y sus dos rutas para usar la identidad editorial y conservar la semántica ProfilePage. La página conserva los destinos de CV, proyectos y contacto, sin actualizar PDFs ni CV JSON.

Se muestran las tres etapas superpuestas del recorrido y el alcance documentado del certificado EF SET 2022; solo español e inglés. El texto aprobado de IA es parte del enfoque de trabajo y no atribuye dominio avanzado o experiencia corporativa. No se agregaron imágenes. Las fechas y datos proceden del perfil y registros existentes, sin nueva comprobación externa.

Respaldo previo en `laburo/respaldos/portfolio-antes-sobre-mi-20261213`; textos aprobados, capturas ES/EN de 1440×900 y 390×844 y reportes en `laburo/artifacts/portfolio-sobre-mi-2026-12-13`. Se preservan los casos y la portada.

Validación: Astro check/build sin errores, 14 rutas estáticas, navegador en cinco anchos con axe, fuentes alternativas, teclado, movimiento reducido, touch e impresión. Comprobación específica de texto completo, metadatos, ProfilePage, dos idiomas, navegación, PDFs y anclas, foco y controles44, en preferencias clara y oscura. Ajuste final de títulos al color editorial y eliminación del subrayado duplicado del retorno, con nueva comprobación focal y capturas. No se hizo commit, push, merge, etiqueta ni publicación.


## CV descargables — aprobación e implementación posterior, 13/12/2026

Ramiro aprobó los textos completos ES/EN y enlaces de los CV e indicó actualizar los generadores, regenerar ambos PDF y mostrar sus páginas sin publicar. Se conservaron los generadores ES/EN como entradas y se separaron la copia aprobada (`scripts/cv-content.json`) y la composición común (`scripts/cv_renderer.py`). ReportLab sigue fijado en 4.4.9; se utilizó el Python del runtime con esa versión, sin instalar dependencias ni modificar el entorno del sistema. Se ignora la caché Python del módulo compartido.

Ambos PDF tienen dos páginas: presentación y cuatro destacados en la primera, proyecto complementario, capacidades, experiencia, formación e idiomas en la segunda. Se conserva todo el contenido aprobado, Family Utils segundo, enlace clínico correcto, límites del entorno ficticio y piloto real deshabilitado, sin demo clínica y alcance de EF SET 2022. Full Stack Open solo declara inicio en 2025. No se modificaron CV JSON, casos ni portada en esta etapa.

Respaldo previo de generadores y PDF en `laburo/respaldos/portfolio-antes-cv-aprobados-20261213`. PDF de revisión, capturas de las cuatro páginas, textos extraídos, copia aprobada y reporte en `laburo/artifacts/portfolio-cv-2026-12-13`.

Validación: 76 comprobaciones de texto por idioma sin faltantes, cinco proyectos en orden, conjunto exacto de enlaces anotados y repositorios clínico/público diferenciados, metadatos, idioma del documento, dos páginas y límites de texto. Las cuatro páginas se renderizaron con Poppler e inspeccionaron visualmente. Regeneración repetida con SHA256 idéntico; descarga local HTTP200 con los bytes nuevos. Astro check/build y verificación estática de las 14 rutas aprobados; diff check sin errores. No se reejecutó la suite completa de navegador porque esta etapa solo cambia los generadores y PDF, y las descargas se comprobaron directamente.

Los enlaces a casos usan URLs canónicas, incluida Family Utils; el rediseño aún es local. LinkedIn conserva el destino aprobado y la limitación de comprobación automática registrada en la revisión final. No hubo commit, push, merge, etiqueta ni publicación.
