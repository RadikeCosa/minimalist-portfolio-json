import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const baseURL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4323';
const output = process.env.QA_OUTPUT || '/tmp/portfolio-stage-one-qa';
await mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {})});
const results = [], failures = [];
const selectors = '.wordmark, #hero-title, .hero-description, .hero .stage-button-primary';
const context = await browser.newContext({deviceScaleFactor:1});
const page = await context.newPage();
page.on('pageerror', e => failures.push(e.message));
async function geometry(label) {
  const measurements = await page.locator(selectors).evaluateAll(elements => elements.map(el => {
    const r=el.getBoundingClientRect();
    return {text:el.textContent.trim(), top:r.top, bottom:r.bottom, left:r.left, right:r.right,
      visible:r.width>0 && r.height>0 && r.top>=0 && r.left>=0 && r.bottom<=innerHeight && r.right<=innerWidth};
  }));
  if(measurements.length!==4 || measurements.some(m=>!m.visible)) failures.push(`${label}: first viewport ${JSON.stringify(measurements)}`);
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  if(overflow) failures.push(`${label}: horizontal overflow`);
  const controls=await page.locator('.site-header a, .hero nav a, .game-project nav a').evaluateAll(els=>els.map(el=>{
    const r=el.getBoundingClientRect();return {text:el.textContent.trim(),width:r.width,height:r.height};
  }));
  for(const c of controls)if(c.width<44 || c.height<44)failures.push(`${label}: target below 44x44 ${JSON.stringify(c)}`);
  results.push({label,measurements,controls});
}
function luminance(rgb) {
  const channels=rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});
  return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
}
function contrast(a,b) { const x=luminance(a),y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }
async function contrasts(label) {
  const colors=await page.locator('.hero-description, .hero h1, .editorial-margin, .stage-button, .game-project dt, .game-project dd, .game-project-stack li, .stage-link, .site-header a').evaluateAll(els=>els.map(el=>{
    let parent=el, bg;
    do {bg=getComputedStyle(parent).backgroundColor;parent=parent.parentElement;} while(parent && (bg==='rgba(0, 0, 0, 0)' || bg==='transparent'));
    const s=getComputedStyle(el);return {text:el.textContent.trim(),foreground:s.color,background:bg,border:s.borderTopColor,borderWidth:parseFloat(s.borderTopWidth),button:el.classList.contains('stage-button')};
  }));
  for(const c of colors){
    const textRatio=contrast(c.foreground,c.background);
    if(textRatio<4.5)failures.push(`${label}: text contrast ${textRatio.toFixed(2)} ${c.text}`);
    // The visible outline of each button must distinguish it from the page surface.
    if(c.button && c.borderWidth>0 && contrast(c.border,'rgb(247, 248, 245)')<3)failures.push(`${label}: button border contrast ${c.text}`);
  }
  const primary=page.locator('.hero .stage-button-primary');await primary.focus();
  const focus=await primary.evaluate(el=>{const s=getComputedStyle(el);return {color:s.outlineColor,width:parseFloat(s.outlineWidth),style:s.outlineStyle,offset:parseFloat(s.outlineOffset)};});
  if(focus.style==='none' || focus.width<2 || contrast(focus.color,'rgb(247, 248, 245)')<3)failures.push(`${label}: focus contrast or thickness`);
  await primary.blur();
  results.push({label,minimumTextContrast:Math.min(...colors.map(c=>contrast(c.foreground,c.background))),focus});
}
try {
  for(const [lang,path] of [['es','/'],['en','/en/']]){
    for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
      await page.setViewportSize(viewport);
      await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
      const response=await page.goto(new URL(path,baseURL).href);if(response.status()!==200)failures.push(`${lang}: HTTP ${response.status()}`);
      await page.evaluate(()=>document.fonts.ready);
      await geometry(`${lang} ${viewport.width}x${viewport.height}`);
      await contrasts(`${lang} ${viewport.width} contrast`);
      const card=page.locator('.game-project[aria-labelledby="name-family-games"]');
      if(await page.locator('.hero .emblem, .site-header .brand-mark').count())failures.push(`${lang}: emblem remains`);
      const expected=lang==='en'?['What I built','My contribution','Technologies','Status','game flows','Impostor and Tutti Frutti are live']:['Qué construí','Mi aporte','Tecnologías','Estado','Impostor y Tutti Frutti publicados'];
      const cardText=await card.textContent();for(const text of expected)if(!cardText.includes(text))failures.push(`${lang}: missing card content ${text}`);
      if(await card.locator('nav a').count()!==3)failures.push(`${lang}: expected case, live and repository links`);
      for(const a of await page.locator('.hero a, .game-project nav a').all()) {
        const href=await a.getAttribute('href');
        if(href.startsWith('/') || href.startsWith('#')){
          const url=new URL(href,new URL(path,baseURL));const check=await page.request.get(url.href);
          if(check.status()!==200)failures.push(`${lang}: local link ${href} HTTP ${check.status()}`);
        }
      }
      // Capture the untouched first viewport before scrolling to load the project image.
      await page.screenshot({path:join(output,`${lang}-${viewport.width}x${viewport.height}.png`)});
      await card.scrollIntoViewIfNeeded();
      await card.locator('img').evaluate(async img=>{await img.decode();});
      await card.screenshot({path:join(output,`${lang}-juegos-${viewport.width}.png`)});
      const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
      for(const v of axe.violations)failures.push(`${lang} ${viewport.width}: axe ${v.id}`);
      // Font failure and OS dark preference must preserve the first-screen contract.
      await page.route('**/*.woff2', route=>route.abort());
      await page.emulateMedia({colorScheme:'dark'});
      await page.goto(new URL(path,baseURL).href);
      await page.addStyleTag({content:'* {font-family:"Archivo Fallback",Arial,sans-serif !important}'});
      await geometry(`${lang} ${viewport.width} fallback/dark preference`);
      await page.unroute('**/*.woff2');
    }
  }
} finally {
  await writeFile(join(output,'stage-one-report.json'),JSON.stringify({baseURL,results,failures},null,2)+'\n');
  await browser.close();
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
else console.log(`Stage-one checks passed: ES/EN, 1440x900 and 390x844, first viewport, 44x44 controls, contrast, axe, local links, fallback fonts and dark OS preference. Artifacts: ${output}`);
