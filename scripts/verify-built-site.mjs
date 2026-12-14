import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";

const pages = [
  "index.html",
  "en/index.html",
  "sobre-mi/index.html",
  "en/about/index.html",
  "proyectos/plataforma-clinica/index.html",
  "en/projects/clinical-platform/index.html",
  "proyectos/landing-kinesiologia/index.html",
  "en/projects/home-rehabilitation-landing/index.html",
  "proyectos/juegos-familiares/index.html",
  "en/projects/family-games/index.html",
  "proyectos/family-utils/index.html",
  "en/projects/family-utils/index.html",
  "proyectos/fira-estudio/index.html",
  "en/projects/fira-estudio/index.html",
];

const failures = [];

const sitemap = await readFile(join("dist", "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>/g)].length;
if (sitemapUrls !== pages.length) {
  failures.push(`sitemap.xml: se esperaban ${pages.length} rutas, hay ${sitemapUrls}`);
}
if (/\/(?:en\/)?(?:servicios|services)\//i.test(sitemap)) {
  failures.push("sitemap.xml: contiene una ruta de Servicios retirada");
}
for (const route of ["/proyectos/juegos-familiares/", "/en/projects/family-games/"]) {
  if (!sitemap.includes(route)) failures.push(`sitemap.xml: falta la ruta ${route}`);
}
if (/\/(?:en\/projects|proyectos)\/impostor\//.test(sitemap)) {
  failures.push("sitemap.xml: contiene una ruta anterior de Juegos Familiares");
}

const redirects = JSON.parse(await readFile("vercel.json", "utf8")).redirects || [];
for (const expected of [
  { source: "/servicios", destination: "/", statusCode: 307 },
  { source: "/servicios/", destination: "/", statusCode: 307 },
  { source: "/servicios/:path*", destination: "/", statusCode: 307 },
  { source: "/en/services", destination: "/en/", statusCode: 307 },
  { source: "/en/services/", destination: "/en/", statusCode: 307 },
  { source: "/en/services/:path*", destination: "/en/", statusCode: 307 },
  { source: "/proyectos/impostor", destination: "/proyectos/juegos-familiares/", statusCode: 301 },
  { source: "/proyectos/impostor/", destination: "/proyectos/juegos-familiares/", statusCode: 301 },
  { source: "/en/projects/impostor", destination: "/en/projects/family-games/", statusCode: 301 },
  { source: "/en/projects/impostor/", destination: "/en/projects/family-games/", statusCode: 301 },
]) {
  if (!redirects.some((redirect) => Object.entries(expected).every(([key, value]) => redirect[key] === value))) {
    failures.push(`vercel.json: falta la redirección ${expected.source} → ${expected.destination} (${expected.statusCode})`);
  }
}

for (const [file, expectedProjects] of [
  ["cv.json", ["Aplicación clínica", "Landing para", "Juegos Familiares", "Fira Estudio", "Family Utils"]],
  ["cv-en.json", ["Clinical App", "Home Rehabilitation", "Juegos Familiares", "Fira Estudio", "Family Utils"]],
]) {
  const data = JSON.parse(await readFile(file, "utf8"));
  if (data.projects?.length !== expectedProjects.length) {
    failures.push(`${file}: se esperaban cinco casos en el CV`);
  }
  for (const [index, expected] of expectedProjects.entries()) {
    if (!data.projects?.[index]?.name?.startsWith(expected)) {
      failures.push(`${file}: el caso ${index + 1} debe ser ${expected}`);
    }
  }
  for (const project of data.projects || []) {
    if (project.image) {
      try {
        await stat(join("dist", project.image.replace(/^\//, "")));
      } catch {
        failures.push(`${file}: falta la imagen del proyecto ${project.name}`);
      }
    }
  }
}

const casePairs = [
  ["proyectos/plataforma-clinica/index.html", "en/projects/clinical-platform/index.html"],
  ["proyectos/landing-kinesiologia/index.html", "en/projects/home-rehabilitation-landing/index.html"],
  ["proyectos/juegos-familiares/index.html", "en/projects/family-games/index.html"],
  ["proyectos/fira-estudio/index.html", "en/projects/fira-estudio/index.html"],
];
for (const pair of casePairs) {
  const rendered = await Promise.all(pair.map((page) => readFile(join("dist", page), "utf8")));
  for (const [index, html] of rendered.entries()) {
    const isFamilyGames = pair[index].includes("juegos-familiares/") || pair[index].includes("family-games/");
    const isFira = pair[index].includes("fira-estudio/");
    const isClinical = pair[index].includes("plataforma-clinica/") || pair[index].includes("clinical-platform/");
    const isLanding = pair[index].includes("landing-kinesiologia/") || pair[index].includes("home-rehabilitation-landing/");
    if (isFamilyGames || isFira || isClinical || isLanding) {
      if (!/<main\b[^>]*class="[^"]*\bcase-product\b/.test(html) || !/<p\b[^>]*class="[^"]*\bproduct-status\b/.test(html)) {
        failures.push(`${pair[index]}: falta la presentación de producto o su estado`);
      }
      if (/<section\b[^>]*class="case-summary"/.test(html) || /<dt\b/.test(html)) {
        failures.push(`${pair[index]}: conserva el resumen anterior`);
      }
      const expected = isLanding ? (index === 0
        ? ["Explicar el servicio antes del primer contacto", "Orientar la consulta", "whatsapp_intent", "Google Analytics es opcional", "no confirma disponibilidad ni reserva turnos", "repositorio separado"]
        : ["Explaining the service before first contact", "Guiding the enquiry", "whatsapp_intent", "Google Analytics integration is optional", "does not confirm availability or book appointments", "separate repository"]) : isClinical ? (index === 0
        ? ["Del trabajo cotidiano al software", "Guardar una visita sin duplicarla", "FHIR R4", "esas integraciones no están implementadas", "passkeys", "piloto con datos reales permanece deshabilitado", "offline no está implementado", "datos ficticios"]
        : ["From everyday practice to software", "Saving a visit without duplicating it", "FHIR R4", "those integrations are not implemented", "passkey", "real-data pilot remains disabled", "Offline work is not implemented", "fictional data"]) : isFamilyGames ? (index === 0
        ? ["Jugar juntos desde distintos teléfonos", "Decisiones técnicas", "Uso y validación", "más de 100 partidas familiares", "requiere conexión"]
        : ["Playing together on separate phones", "Technical decisions", "Use and validation", "more than 100 family games", "requires an internet connection"]) : (index === 0
        ? ["identidad visual aportada por el cliente", "De tienda online a catálogo", "Mercado Pago", "Consultas con contexto", "no ofrece carrito, checkout, pagos ni creación de pedidos online"]
        : ["visual identity supplied by the client", "From online store to catalogue", "Mercado Pago", "Enquiries with context", "does not offer a cart, checkout, payments, or online order creation"]);
      for (const text of expected) {
        if (!html.includes(text)) failures.push(`${pair[index]}: falta ${text}`);
      }
      continue;
    }
    const labels = index === 0 ? ["Problema", "Aporte", "Decisión clave"] : ["Problem", "Contribution", "Key decision"];
    if (!html.includes("case-summary") || !html.includes("case-status")) {
      failures.push(`${pair[index]}: falta el resumen del caso o su estado`);
    }
    const fieldLabels = [...html.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>/g)].map(match => match[1].replace(/<[^>]*>/g, "").trim());
    for (const label of labels) {
      if (!fieldLabels.includes(label)) failures.push(`${pair[index]}: falta el campo ${label}`);
    }
  }
  const fieldCounts = rendered.map((html) => (html.match(/<dt\b/g) || []).length);
  if (fieldCounts[0] !== fieldCounts[1]) failures.push(`${pair.join(" / ")}: los campos del resumen no tienen paridad`);
}

for (const [page, title] of [
  ["proyectos/juegos-familiares/index.html", "Juegos Familiares"],
  ["en/projects/family-games/index.html", "Family Games"],
]) {
  const html = await readFile(join("dist", page), "utf8");
  if (!html.includes(`<title>${title} · Ramiro Nicolás Cosa</title>`)) failures.push(`${page}: título de caso incorrecto`);
  if (!html.includes(`property="og:title" content="${title} · Ramiro Nicolás Cosa"`)) failures.push(`${page}: título Open Graph incorrecto`);
  if (!html.includes(`name="twitter:title" content="${title} · Ramiro Nicolás Cosa"`)) failures.push(`${page}: título Twitter incorrecto`);
  if (!html.includes("Tutti Frutti")) failures.push(`${page}: falta Tutti Frutti`);
  if (html.includes("Juegos Familiares — Impostor")) failures.push(`${page}: conserva el título anterior`);
  if (!html.includes(`"name":"${title} · Ramiro Nicolás Cosa"`)) failures.push(`${page}: nombre JSON-LD incorrecto`);
}

for (const page of ["index.html", "en/index.html"]) {
  const html = await readFile(join("dist", page), "utf8");
  const order = ["name-family-games", "name-family-utils", "name-fira-estudio", "name-clinical-app"].map(id => html.indexOf(`id="${id}"`));
  if (order.some(i => i < 0) || order.some((i,n) => n > 0 && i <= order[n-1])) failures.push(`${page}: orden de destacados incorrecto`);
  for (const id of ["top", "projects", "approach", "about", "skills", "contact"]) {
    if (!html.includes(`id="${id}"`)) failures.push(`${page}: falta ancla ${id}`);
  }
  if (!html.includes("secondary-project")) failures.push(`${page}: falta proyecto complementario`);
}
for (const [page, intro] of [["sobre-mi/index.html", "Soy Ramiro Nicolás Cosa, desarrollador web y Licenciado en Kinesiología y Fisioterapia."], ["en/about/index.html", "I am Ramiro Nicolás Cosa, a web developer with a degree in Kinesiology and Physiotherapy."]]) {
  const html = await readFile(join("dist", page), "utf8");
  if (!html.includes(intro)) failures.push(`${page}: falta presentación personal`);
  for (const id of ["experience", "current", "languages"]) if (!html.includes(`id="${id}"`)) failures.push(`${page}: falta sección ${id}`);
  if (!["2004", "2013", "2020", "2024"].every(year => html.includes(year))) failures.push(`${page}: recorrido incompleto`);
}
for (const page of ["proyectos/plataforma-clinica/index.html", "en/projects/clinical-platform/index.html"]) {
  const html = await readFile(join("dist", page), "utf8");
  const plainText = html.replace(/<[^>]*>/g, "");
  const noDemo = page.startsWith("en/") ? "the application has no public demo." : "la aplicación no tiene una demo pública.";
  if (!html.includes("FHIR R4") || !plainText.includes(noDemo) || /<a\b[^>]*href="https:\/\/kinesiologiaadomicilio\.vercel\.app/.test(html)) failures.push(`${page}: estado clínico o límites de acceso incorrectos`);
  if (!html.includes('href="https://github.com/RadikeCosa/kinesiologia-clinica"')) failures.push(`${page}: falta el repositorio clínico actual`);
  if (/comenzando a trabajar con datos reales|beginning to work with real data/.test(plainText)) failures.push(`${page}: afirma uso real que todavía se está preparando`);
  const disabledPilot = page.startsWith("en/") ? "real-data pilot remains disabled" : "piloto con datos reales permanece deshabilitado";
  if (!plainText.includes(disabledPilot)) failures.push(`${page}: falta el límite de datos reales`);
  if (/preparando el comienzo del uso con datos reales|preparing to begin using real data/.test(plainText)) failures.push(`${page}: conserva el estado clínico anterior`);
}
const homeChecks = [
  ["index.html", "Desarrollador web", "Ver proyectos"],
  ["en/index.html", "Web developer", "View projects"],
];
for (const [page, ...expected] of homeChecks) {
  const html = await readFile(join("dist", page), "utf8");
  for (const text of expected) {
    if (!html.replace(/<br\b[^>]*>/g, " ").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").includes(text)) failures.push(`${page}: falta texto principal "${text}"`);
  }
}

for (const [page, title] of [
  ["index.html", "Ramiro Nicolás Cosa · Desarrollador web"],
  ["en/index.html", "Ramiro Nicolás Cosa · Web developer"],
]) {
  const html = await readFile(join("dist", page), "utf8");
  if (!html.includes(`<title>${title}</title>`)) failures.push(`${page}: falta el título SEO local`);
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  const graph = json ? JSON.parse(json)["@graph"] : [];
  const service = graph.find(entity => entity["@type"] === "Service");
  if (service?.areaServed?.name !== "Neuquén" || service?.provider?.["@id"] !== "https://ramirocosa.is-a.dev/#person") {
    failures.push(`${page}: datos del servicio local incompletos`);
  }
  if (service?.url !== `https://ramirocosa.is-a.dev/${page.startsWith("en/") ? "en/" : ""}`) {
    failures.push(`${page}: el servicio debe apuntar a su página canónica`);
  }
}

for (const page of pages) {
  const path = join("dist", page);
  let html;
  try {
    html = await readFile(path, "utf8");
  } catch {
    failures.push(`${page}: archivo faltante`);
    continue;
  }

  if (!html.includes('class="site-header no-print"') || !html.includes('class="site-footer no-print"')) failures.push(`${page}: falta navegación compartida`);
  if (html.includes('id="theme-toggle"') || html.includes('localStorage.getItem("theme")')) failures.push(`${page}: conserva lógica de tema oscuro`);
  if (!/<link rel="preload"[^>]+as="font"/.test(html)) failures.push(`${page}: falta precarga de fuente`);
  if (!html.includes('name="theme-color" content="#F0F0F0"')) failures.push(`${page}: theme-color incorrecto`);
  for (const property of ['og:title', 'og:description', 'og:image', 'og:image:alt']) {
    if (!new RegExp(`property="${property}" content="[^" ]`).test(html)) failures.push(`${page}: falta ${property}`);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
    if (!new RegExp(`name="${name}" content="[^" ]`).test(html)) failures.push(`${page}: falta ${name}`);
  }
  for (const pdf of ["CV_Ramiro_Nicolas_Cosa.pdf", "CV_Ramiro_Nicolas_Cosa_EN.pdf"]) await stat(join("dist", "cv", pdf));
  const h1Count = (html.match(/<h1(?:\s|>)/g) || []).length;
  if (h1Count !== 1) failures.push(`${page}: ${h1Count} títulos h1`);
  if (!/<link rel="canonical" href="https:\/\/ramirocosa\.is-a\.dev\//.test(html)) {
    failures.push(`${page}: canonical ausente o inválido`);
  }
  if ((html.match(/<link\b[^>]*hreflang=/g) || []).length !== 3) {
    failures.push(`${page}: alternates de idioma incompletos`);
  }
  if (!/og:image:width" content="1200"/.test(html) || !/og:image:height" content="630"/.test(html)) {
    failures.push(`${page}: imagen social incompleta`);
  }
  if (/[ÃÂ]|â€/.test(html)) failures.push(`${page}: posible texto mal codificado`);

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch {
      failures.push(`${page}: JSON-LD inválido`);
    }
  }
}

for (const image of ["portfolio-es.png", "portfolio-en.png"]) {
  try {
    const info = await stat(join("dist", "og", image));
    if (info.size === 0) failures.push(`${image}: imagen vacía`);
    const bytes = await readFile(join("dist", "og", image));
    if (bytes.readUInt32BE(16) !== 1200 || bytes.readUInt32BE(20) !== 630) failures.push(`${image}: dimensiones incorrectas`);
  } catch {
    failures.push(`${image}: imagen social faltante`);
  }
}

for (const page of pages) {
  const html = await readFile(join("dist", page), "utf8");
  for (const match of html.matchAll(/<a\b[^>]*href="([^" ]+)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const url = new URL(href, `https://portfolio.test/${page.replace(/index.html$/, "")}`);
    const target = url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname;
    try {
      const bytes = await readFile(join("dist", target.replace(/^\//, "")));
      if (url.hash && !new RegExp(`id=["']${decodeURIComponent(url.hash.slice(1))}["']`).test(bytes.toString())) failures.push(`${page}: ancla inexistente ${href}`);
    } catch { failures.push(`${page}: enlace local inexistente ${href}`); }
  }
}
if (failures.length) {
  console.error(`Validación fallida:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}

console.log(`Validación completa: ${pages.length} rutas, metadatos, i18n y recursos sociales.`);
