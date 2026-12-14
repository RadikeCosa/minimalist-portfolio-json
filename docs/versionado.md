# Ramas, versiones publicadas y etiquetas

Esquema acordado el 13/12/2026. Documentarlo no autoriza merge, push, creación de etiquetas remotas ni publicación.

## Qué conserva cada referencia

| Referencia | Función |
|---|---|
| `main` | Línea integrada para producción. Se busca que coincida con la publicación vigente; su nombre o su avance no prueban qué commit está desplegado. |
| `feature/<cambio>` | Trabajo en preparación, con vista previa y revisión antes de integrar. La rama actual es `feature/portfolio-claro-verde`. |
| `portfolio-vX.Y.Z` | Etiqueta anotada del commit exacto cuya publicación se comprobó. No se mueve ni se reutiliza. |
| Ramas históricas existentes | Conservar `bauhaus` y `archive/editorial-plex` como referencias del trabajo anterior. No borrarlas ni renombrarlas como parte de este cambio. |
| `dev` | Rama existente, actualmente al mismo commit que `main` según las referencias locales revisadas. Se conserva; el nuevo flujo no exige pasar por ella. |

Una rama puede avanzar. Una etiqueta de publicación queda fija. Las capturas documentan la apariencia; la etiqueta identifica el código. Para reconstruir exactamente un sitio también pueden ser necesarios los datos y la configuración del despliegue: Git no sustituye ese respaldo.

## Convención de versiones

Se usa `portfolio-vX.Y.Z` como convención interna:

- `X`: cambio de identidad o estructura general del portfolio.
- `Y`: incorporación de casos o secciones dentro de la misma identidad.
- `Z`: correcciones de textos, enlaces o presentación de alcance acotado.

La primera publicación verificada bajo este esquema podrá llevar `portfolio-v1.0.0`. No se asigna ahora y no significa que las versiones históricas hayan sido reconstruidas o verificadas. Una versión candidata o una aprobación parcial no recibe una etiqueta de publicación.

El nombre del diseño, por ejemplo «Claro y verde», irá en la anotación de la etiqueta. No hace falta crear una rama permanente por cada nueva publicación.

## Flujo para un cambio nuevo

1. Revisar estado local, instrucciones y modificaciones pendientes. No cambiar de rama ni trasladar trabajo ajeno automáticamente.
2. Partir de `main` vigente al comenzar el cambio, o continuar la rama ya acordada. Usar worktree cuando haya trabajo paralelo que preservar.
3. Preparar cambios y textos; obtener aprobación de textos públicos antes de incorporarlos. Una aprobación visual parcial solo cubre la etapa indicada.
4. Revisar el diff y crear commits locales con archivos seleccionados. Una rama sin commits nuevos no conserva en Git sus modificaciones locales: siguen siendo archivos pendientes.
5. Ejecutar las verificaciones correspondientes al alcance y revisar la vista previa.
6. Integrar y publicar únicamente con autorización de Ramiro. Un push o merge puede activar automatizaciones del proveedor; no usarlo como mecanismo de respaldo sin revisar sus efectos.
7. Comprobar en producción el commit servido, URL, idiomas, enlaces y presentación. Solo entonces marcar esa publicación mediante una etiqueta anotada.

No se modifican los workflows ni la configuración del proveedor como parte de esta documentación. El workflow actual valida en push y pull request; eso no basta para describir la configuración de despliegue de Vercel.

## Qué registrar en una etiqueta

La anotación debe incluir:

- Nombre y versión del portfolio.
- SHA completo comprobado en el despliegue, sin asumir que sea el HEAD local.
- Fecha de comprobación, con zona horaria Argentina.
- URL o ID del despliegue y URL canónica pública.
- Resumen del cambio, validaciones realizadas y limitaciones pendientes.
- Referencia a capturas y manifiesto cuando existan; usar ubicaciones duraderas, sin secretos ni datos privados.

Los datos de comprobación se guardan en la anotación y en la evidencia de la publicación; no se mantiene una segunda lista manual de versiones que pueda divergir de las etiquetas.

Antes de crearla, verificar que el SHA existe, pertenece al historial de `main` y es el que sirve producción, que no hay cambios pendientes necesarios para esa versión y que el nombre no existe. Crear una etiqueta anotada sobre ese SHA, nunca sobre un HEAD implícito. Si se publica en remoto, enviar únicamente la etiqueta concreta, no todas las etiquetas locales.

La etiqueta anotada de cada publicación es la fuente del SHA verificado y de la evidencia del despliegue. No usar un HEAD implícito al crear etiquetas.

## Historial y recuperación

- No inferir que el último commit de `bauhaus` o `archive/editorial-plex` fue exactamente el publicado. Las etiquetas históricas solo se crearán después de contrastar evidencia del despliegue correspondiente.
- Si se necesita inspeccionar una versión anterior, abrir un worktree separado desde su etiqueta. No resetear `main` ni reemplazar archivos del checkout actual.
- Una recuperación productiva requiere su propia autorización. Mantener el historial Git y registrar qué despliegue se volvió a servir; no mover ni borrar la etiqueta anterior.

## Estado al documentar

- No hay etiquetas en las referencias locales inspeccionadas. No se consultaron ni actualizaron las referencias remotas en esta tarea.
- La primera etapa visual fue aprobada por Ramiro el 13/12/2026.
- Sus cambios siguen locales en `feature/portfolio-claro-verde`, basada en `2422188`; no hay commit nuevo de esta etapa todavía.
- Los tres cambios clínicos ES/EN elegidos por Ramiro están trasladados al worktree y conservados también en el checkout original.
- Family Utils continúa fuera de esta rama. No se incorporó `9b605cf`.
- No se creó ninguna etiqueta ni se hizo merge, push o publicación al documentar este esquema.

## Actualización posterior del 13/12/2026

Ramiro aprobó e indicó incorporar la ficha y el caso de Family Utils en ES/EN, como segundo destacado. Se implementaron localmente con imágenes de pruebas ficticias y sin incorporar el commit antiguo completo. El estado anterior «fuera de esta rama» corresponde al momento inicial de documentación. La incorporación no creó etiquetas ni implicó publicación.


## Cierre local posterior del 13/12/2026

Después de las etapas y la revisión integral, se conservaron los archivos seleccionados en commits locales de `feature/portfolio-claro-verde`:

- `b4909e85fab3d523c7581fa5c9894a0ca807fb51`: rediseño editorial bilingüe, casos, Sobre mí, metadatos y comprobaciones.
- `923942713ff4515b4660d7dd45fee35719c46bfe`: generadores compartidos y CV ES/EN regenerados con la copia aprobada y enlaces corregidos.

Un commit separado conserva el cierre de documentación. Esto sustituye el estado inicial «sin commit nuevo» como descripción actual; los apartados anteriores siguen documentando sus respectivos momentos. Main y los archivos previos del checkout original se preservan. No se creó una etiqueta, no se consultaron remotos ni se hizo push, merge o publicación.

La guía vigente de revisión es [Portfolio claro y verde](claro-verde-review.md). Los límites externos que no se verificaron allí no se dan por completados al guardar commits.


## Integración local autorizada con el main remoto — 13/12/2026

La inspección de GitHub comprobó que main remoto estaba en `2c928de6dc7266f0f843ab36db0f5534c7ada243`, posterior a la base local `2422188`, con la publicación histórica de Family Utils. Vercel declaró ese mismo SHA para el despliegue productivo existente `dpl_HYtWtN4MYtwnWddnYiXz6TR66MJe` (READY, alias `ramirocosa.is-a.dev`). Es evidencia del despliegue anterior, no una publicación del rediseño ni una nueva etiqueta.

Ramiro autorizó expresamente conciliar ese historial localmente, conservar el diseño/copia aprobados y mantener las doce capturas antiguas solo en respaldo e historial. Se ejecutó `git fetch --no-tags origin main`, sin cambiar main local ni los remotos, y se resolvieron los once conflictos de la simulación.

Commit de integración: `48577c62a120f79a71ac9940c502367e0adc92eb`, con padres `091bf0d7d780a3e65a9ec6b390b5aa4ee2df5c0d` y `2c928de6dc7266f0f843ab36db0f5534c7ada243`. Su árbol coincide exactamente con el rediseño aprobado previo; las tres capturas sintéticas de Family Utils permanecen y las doce antiguas no se sirven en la vista local nueva. El historial remoto, incluido9b605cf, se conserva como ascendencia, sin restaurar su contenido público anterior.

El respaldo de las doce imágenes y sus hashes está en `laburo/artifacts/portfolio-preparacion-integracion-2026-12-13`; el resultado y validaciones en `laburo/artifacts/portfolio-integracion-local-2026-12-13`. Main local y los archivos previos del checkout original se preservan. La autorización cubrió integración local: no se hizo push, merge en main, etiqueta o publicación. Un commit documental posterior registra este estado.


## Publicación autorizada y cierre de Git — 13/12/2026

Ramiro autorizó publicar el portfolio y ordenar Git. El [PR #28](https://github.com/RadikeCosa/minimalist-portfolio-json/pull/28) pasó las verificaciones de push y pull request y se integró en main mediante merge, conservando todos los commits de desarrollo e integración. El primer despliegue productivo de esta publicación fue `dpl_Fo9KL4PjpUHAwUnwSVHCJd2PsEhW`, SHA `5116705899866def20767b99d61746403d993d22`, comprobado READY y con el alias `ramirocosa.is-a.dev`.

Se comprobaron en el dominio público catorce páginas y sus bytes contra el build aprobado, dos PDF, dos imágenes sociales, tres capturas sintéticas y el sitemap. Las doce capturas antiguas respondieron 404. También pasaron la revisión completa de navegador en cinco anchos y la comprobación específica del inicio a 1440×900 y 390×844 en ES/EN. El cierre documental posterior no modifica código ni recursos públicos; la etiqueta anotada `portfolio-v1.0.0` identifica el commit final cuyo despliegue se verifica después de ese cierre.

Los cuatro archivos pendientes del checkout original se guardaron sin modificaciones en la rama **local** `archive/local-pending-pre-claro-verde-20261213`, commit `3947d9c21f9fb1550c82eba9fa9fcacc9559affd`, además del respaldo en laburo. No se mezclaron ni publicaron como cambios nuevos. Main local se actualizó mediante avance directo.

Se conserva `bauhaus`, `archive/editorial-plex`, `dev` y la rama histórica de Family Utils. `dev` no es una etapa obligatoria ni se sincroniza artificialmente con main. Una vez verificada la publicación, se cierra únicamente `feature/portfolio-claro-verde`, ya integrada; el worktree de revisión puede quedar en el commit de la versión, sin cambios pendientes. Los futuros cambios parten de main y usan una nueva rama temporal.

Evidencia y capturas: `laburo/artifacts/portfolio-publicacion-2026-12-13`. La anotación de la etiqueta registra el SHA y el despliegue final para evitar autorreferencias en este documento. Se mantienen como límites la comprobación manual de LinkedIn (HTTP 999 en automatización) y las cachés de vistas previas sociales externas.
