import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
const font = await readFile(new URL('../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2',import.meta.url));
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {})});
try {
  const page = await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
  for (const [lang, role, subtitle, alt] of [
    ['es','Desarrollador web','Programación · Procesos · Experiencia en salud','Portfolio de Ramiro Nicolás Cosa, desarrollador web con experiencia en salud.'],
    ['en','Web developer','Programming · Processes · Healthcare experience','Portfolio of Ramiro Nicolás Cosa, a web developer with healthcare experience.'],
  ]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title description">
<title id="title">Ramiro Nicolás Cosa · ${role}</title>
<desc id="description">${alt}</desc>
<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font.toString('base64')}) format('woff2');font-weight:100 900}text{font-family:Archivo,Arial,sans-serif;fill:#202923}</style>
<rect width="1200" height="630" fill="#F7F8F5"/>
<text x="72" y="100" font-size="25" font-weight="600" letter-spacing="-.5">Ramiro Nicolás Cosa</text>
<path d="M72 140H1128" stroke="#c8d1c9"/>
<path d="M72 248H176" stroke="#205C45" stroke-width="2"/>
<text x="208" y="312" font-size="68" font-weight="600" letter-spacing="-2">${role}</text>
<text x="208" y="376" font-size="25" font-weight="400">${subtitle}</text>
<path d="M208 478H1128" stroke="#c8d1c9"/>
<text x="208" y="524" font-size="22" font-weight="500" style="fill:#205C45">ramirocosa.is-a.dev</text>
</svg>`;
    const target = new URL(`../public/og/portfolio-${lang}`,import.meta.url);
    await writeFile(new URL(`${target.href}.svg`),svg+'\n');
    await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
    await page.evaluate(()=>document.fonts.ready);
    const overflow = await page.locator('svg > text').evaluateAll(nodes => nodes.some(node => {const r=node.getBoundingClientRect();return r.right>1200 || r.left<0;}));
    if(overflow)throw new Error(`Social image text overflow: ${lang}`);
    await page.screenshot({path:new URL(`${target.href}.png`).pathname});
  }
} finally { await browser.close(); }
