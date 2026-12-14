# Ramiro Nicolás Cosa — Portfolio

Bilingual portfolio focused on web development, with functional analysis as a differentiator and healthcare experience as part of the professional background.

[Live site](https://ramirocosa.is-a.dev/) · [Current redesign review](docs/claro-verde-review.md)

## Design and content

- The home page, About and all five bilingual cases share clear backgrounds, a dark green accent and an editorial reading margin.
- One locally hosted variable family: Archivo, WOFF2, normal weights 400–900, Latin and Latin Extended. Only Latin is preloaded.
- Light theme throughout, shared navigation, keyboard focus, reduced-motion and print layouts.
- Selected work: Juegos Familiares, Family Utils, Fira Estudio and the clinical application. The rehabilitation landing page is a secondary case.
- Fourteen routes: home, About and five cases, each in Spanish and English. Existing URLs and redirects remain stable.
- Project `id` values link to the typed presentation map in `src/content/projects.ts`. Web presentation order is independent of the legacy CV JSON order. The regenerated PDF CVs use the same five-project order as the home page.
- The regenerated two-page CVs use approved ES/EN copy, include Family Utils second and link the clinical project to its own repository. The clinical app runs locally with fictional data, its real-data pilot is disabled and it has no public demo. Fira is a catalogue without online purchases or payments.

## Visual history

Historical portfolio screenshots belong in `public/<version-name>/`, alongside a README and capture manifest. Keep each archived design in its own folder.

[`public/editorial-plex/`](public/editorial-plex/README.md) contains 22 production screenshots of the previous IBM Plex design, in light and dark themes, on desktop and mobile. Its source is preserved in `archive/editorial-plex`; the Bauhaus redesign is preserved in `bauhaus`.

## Versioning and current review

Keep `main` as the production integration line and use short-lived feature branches for changes. Annotated `portfolio-vX.Y.Z` tags identify verified published commits; they do not replace deployment evidence. Existing historical branches are preserved. See [branches and release tags](docs/versionado.md).

The clear-and-green redesign was published with Ramiro’s authorization on 13 December 2026 (Argentina), through [PR #28](https://github.com/RadikeCosa/minimalist-portfolio-json/pull/28). All approved sections, five bilingual cases, About, metadata, sharing images and regenerated ES/EN CVs are live. The [approval record](docs/portfolio-copy-stage-2.md) preserves the reviewed copy. Production checks passed for fourteen routes, five viewport widths, accessibility, first-screen content, CV downloads and resource hashes. Consult the annotated `portfolio-v1.0.0` release tag for the exact verified production commit and deployment, and the [current review](docs/claro-verde-review.md) for evidence and limits.

## Development

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run verify
npx playwright install chromium
npm run preview -- --host 127.0.0.1 --port 4323
npm run verify:browser
```

The static check verifies fourteen routes, local links and anchors, metadata, locale alternates, project selection, CV files and social-image dimensions. Browser checks cover every route at 360, 390, 768, 1024 and 1440 px; axe accessibility; title wrapping; font fallback and cold loading; keyboard; text enlargement; reduced motion; touch; and print. Reports and screenshots default to `/tmp/bauhaus-browser-qa`.

Optional environment variables: `PORTFOLIO_URL` for another preview, `QA_OUTPUT` for artifacts and `CHROMIUM_PATH` for an existing Chromium executable. GitHub Actions runs both checks and uploads review artifacts.

Regenerate the self-contained SVG and PNG social images:

```sh
npm run generate:social
```

CV copy lives in `scripts/cv-content.json`. The ES/EN entry points share `scripts/cv_renderer.py`; update only approved copy, regenerate both languages, then inspect all pages and PDF link annotations. The renderer requires two pages per language. Install the declared dependency into your chosen Python environment:

```sh
python3 -m pip install -r requirements-cv.txt
npm run generate:cv
```

## Origin

Started from [midudev/minimalist-portfolio-json](https://github.com/midudev/minimalist-portfolio-json). The [September baseline](docs/portfolio-baseline-v2-2026-09.md) and [Bauhaus review](docs/bauhaus-review.md) are historical references. Current presentation and review criteria are described above and in [the clear-and-green review](docs/claro-verde-review.md).

Family Utils is published as the second featured project, with approved ES/EN copy and a shared opt-in editorial case layout. Its image provenance is recorded in [`public/case-studies/family-utils/manifest.json`](public/case-studies/family-utils/manifest.json). These are synthetic local test artifacts, not production screenshots.

The five case studies and About use the approved ES/EN copy and editorial presentation. Original case URLs remain unchanged; Family Utils adds one route per language. No website, source repository or demo link was invented where unavailable.
