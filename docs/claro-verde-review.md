# Portfolio claro y verde — revisión y publicación

Estado al 13/12/2026. Esta es la revisión vigente del rediseño. Las guías Bauhaus y las líneas base de septiembre se conservan como antecedentes; no añaden aprobaciones ni condiciones nuevas a esta etapa.

## Alcance implementado

- Inicio, cinco fichas y cuatro secciones de apoyo en ES/EN.
- Cinco casos completos y Sobre mí en la identidad editorial: fondo claro, Archivo, acento verde y columna lateral.
- Firma pequeña monocromática, sin emblema grande en las páginas actuales.
- Pie, metadatos, canónicas, alternancias e imágenes sociales aprobadas.
- CV ES/EN regenerados en dos páginas con toda la copia aprobada y enlaces corregidos. Se entregaron PDF y capturas para revisión; no se atribuye aprobación visual específica posterior a su entrega.
- Family Utils como segundo destacado; capturas sintéticas de pruebas con manifiesto y hashes.
- Aplicación clínica local con datos ficticios, piloto real deshabilitado y sin demo pública. Fira como catálogo sin compra ni pago online. La cifra de más de 100 partidas corresponde únicamente a Impostor y al reporte previo de Ramiro.

Las páginas públicas y los textos de CV fueron aprobados por etapas. El registro está en [la copia y aprobaciones](portfolio-copy-stage-2.md). No se atribuye experiencia corporativa, seniority, interoperabilidad externa ni resultados de captación por un clic.

## Evidencia local

En `/home/ramiro/dev/laburo/artifacts/`:

- `portfolio-revision-final-2026-12-13/README.md`: revisión integral, panoramas y capturas completas ES/EN. Informe anterior a la actualización de CV y a este cierre documental; sus pendientes se interpretan con esta actualización, sin reescribir la evidencia histórica.
- `portfolio-cv-2026-12-13/README.md`: PDF, renders de sus cuatro páginas, copia aprobada, enlaces y hashes.
- Las carpetas anteriores de cada etapa conservan su evidencia visual y validaciones.

Resultado de la revisión integral: Astro check/build y verificación estática de 14 rutas aprobados; navegador en cinco anchos con axe, teclado, ampliación, fuentes alternativas, movimiento reducido, touch e impresión. Auditoría adicional de 56 vistas —14 rutas, dos tamaños y preferencias clara/oscura— sin fallos detectados en las comprobaciones de contraste, foco, controles de 44×44 px y cambio de idioma. El primer pantallazo de la portada cumple nombre, rol, presentación y acceso a proyectos en 1440×900 y 390×844.

CV: 76 comprobaciones de texto por idioma sin faltantes, cinco proyectos en orden, conjunto exacto de enlaces, código clínico/público diferenciados, dos páginas y márgenes revisados. Las cuatro páginas se renderizaron e inspeccionaron. Regenerar mantiene el mismo SHA256; las descargas locales entregan los bytes nuevos. No se declara certificación de accesibilidad del PDF.

Estos resultados no acreditan todos los recorridos de las aplicaciones enlazadas ni sus pruebas privadas. No se hicieron nuevas mediciones de rendimiento ni pruebas físicas con lectores de pantalla. No se atribuyen esas comprobaciones como realizadas.

## Pendientes y límites

- LinkedIn bloqueó la comprobación automática con HTTP 999; verificar manualmente el destino conservado. No se considera enlace roto demostrado.
- Las vistas previas sociales de plataformas externas y una eventual publicación no se validaron con este rediseño. Los PNG locales miden 1200×630 y fueron inspeccionados; eso no acredita la caché o el render de LinkedIn/WhatsApp.
- Los enlaces canónicos de los CV apuntan a la ubicación pública prevista; el contenido nuevo, incluido Family Utils, sigue local. Comprobar las URLs servidas cuando exista publicación autorizada.
- Revisar la configuración real de GitHub/Vercel antes de cualquier push/merge que pueda activar un despliegue.
- No se crearon etiquetas de publicación ni se afirma un SHA desplegado. [Versionado](versionado.md) describe cómo registrar la publicación una vez comprobada.

Ninguno de estos puntos autoriza envíos de mensajes, CV, postulaciones, push, merge o publicación. No se añade una nueva etapa de rediseño ni un test con terceros obligatorio a los acuerdos vigentes.

## Conservación

El trabajo está aislado en `feature/portfolio-claro-verde`. Main, las ramas históricas y los cambios previos del checkout original se preservan. Los respaldos por etapa viven en `/home/ramiro/dev/laburo/respaldos/`.

El rediseño está conservado en el commit local `b4909e8` y los CV en `9239427`, ambos descendientes de `2422188`. El cierre documental se conserva en un commit separado. Estos commits no publican el sitio; no se integraron en main ni se enviaron al remoto. La autorización de publicar continúa pendiente.


## Actualización posterior: historial remoto conciliado

Ramiro autorizó la integración local. El merge `48577c6` incorpora la ascendencia del main remoto `2c928de` conservando exactamente el árbol aprobado de `091bf0d`; los once conflictos se resolvieron con el contenido ya revisado. Las doce imágenes históricas quedan en respaldo e historial y no se sirven en el nuevo sitio. Las tres capturas sintéticas aprobadas mantienen sus hashes.

La compilación y validación estática de catorce rutas y la comprobación focal de Family Utils se repitieron tras el merge. No se repitió toda la auditoría de navegador: el árbol del merge es idéntico al ya auditado. El cierre siguiente solo cambia documentación. No hubo push, integración en main, etiquetas ni publicación.


## Actualización posterior: publicación autorizada — 13/12/2026

Ramiro autorizó publicar y ordenar Git. El PR #28 se integró después de pasar CI y la vista previa. Vercel publicó el rediseño en `https://ramirocosa.is-a.dev/`; las catorce rutas, CV y recursos coinciden byte por byte con el build aprobado. Las doce capturas antiguas no se sirven (404). La revisión de navegador completa y los controles del primer pantallazo se repitieron contra el dominio productivo sin fallos. Este estado sustituye las menciones anteriores a contenido exclusivamente local o autorización pendiente, conservadas como historial de las etapas.

El cierre documental siguiente no altera el sitio. El commit y despliegue definitivos se registran en la etiqueta anotada `portfolio-v1.0.0` tras comprobarlos. Main queda como línea de producción y los cambios previos se conservan en una rama local separada; véase [versionado](versionado.md). Evidencia: `laburo/artifacts/portfolio-publicacion-2026-12-13`.

Los pendientes propios de esta publicación —autorización, inspección GitHub/Vercel, URLs públicas nuevas y etiqueta verificable— se resuelven en el cierre de publicación. Continúan sin comprobar manualmente el destino de LinkedIn y el render/caché de las vistas previas sociales en plataformas externas. No se atribuyen pruebas físicas con lectores de pantalla ni nuevas mediciones de rendimiento.
