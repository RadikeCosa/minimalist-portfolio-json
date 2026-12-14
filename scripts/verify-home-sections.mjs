import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const baseURL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4323';
const output = process.env.QA_OUTPUT || '/tmp/portfolio-home-sections-qa';
const draft = await readFile(new URL('../docs/portfolio-copy-stage-2.md',import.meta.url),'utf8');
const sections = [['skills','Capacidades'],['approach','Forma de trabajo'],['about','Trayectoria breve'],['contact','Contacto']];
const names = {skills:'capacidades',approach:'como-trabajo',about:'trayectoria',contact:'contacto'};
const failures = [], results = [];
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const context=await browser.newContext({deviceScaleFactor:1});
const page=await context.newPage();
page.on('pageerror',e=>failures.push(e.message));
const normalize=s=>s.replace(/\s+/g,' ').trim();
function approvedText(section,lang) {
  const block=draft.split(`## ${section}\n`)[1]?.split(/\n## /)[0];
  if(!block)throw new Error(`Missing approved section: ${section}`);
  const locale=block.split(`### ${lang==='es'?'ES — sección completa':'EN — complete section'}\n`)[1]?.split(/\n### /)[0];
  if(!locale)throw new Error(`Missing approved locale: ${section}/${lang}`);
  return locale.trim().split('\n').map(s=>s.trim()).filter(Boolean).filter(s=>!s.startsWith('**Asunto')&&!s.startsWith('**Email subject')).flatMap(s=>{
    s=s.replace(/^\*\*[^*]+:\*\*\s*/,'').replace(/\*\*/g,'');
    return s.split(' · ').map(normalize);
  });
}
function luminance(rgb) {
  const v=rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});
  return .2126*v[0]+.7152*v[1]+.0722*v[2];
}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
async function inspect(label) {
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))failures.push(`${label}: horizontal overflow`);
  const controls=await page.locator('.home-details a').evaluateAll(els=>els.map(el=>{
    const r=el.getBoundingClientRect();return {width:r.width,height:r.height};
  }));
  if(controls.some(c=>c.width<44||c.height<44))failures.push(`${label}: control below 44x44`);
  const colors=await page.locator('.home-details h2,.home-details h3,.home-details p,.home-details a,.home-method-index').evaluateAll(els=>els.map(el=>{
    let parent=el,bg;
    do{bg=getComputedStyle(parent).backgroundColor;parent=parent.parentElement;}while(parent&&(bg==='rgba(0, 0, 0, 0)'||bg==='transparent'));
    const s=getComputedStyle(el);return {text:el.textContent.trim(),foreground:s.color,background:bg,border:s.borderTopColor,button:el.classList.contains('stage-button')};
  }));
  const min=Math.min(...colors.map(c=>contrast(c.foreground,c.background)));
  if(min<4.5)failures.push(`${label}: text contrast ${min}`);
  for(const c of colors)if(c.button&&contrast(c.border,'rgb(247, 248, 245)')<3)failures.push(`${label}: button outline contrast`);
  // Establish keyboard input before checking :focus-visible (pointer focus intentionally has no ring).
  await page.keyboard.press('Tab');
  for(const link of await page.locator('.home-details a').all()){
    await link.focus();
    const focus=await link.evaluate(el=>{const s=getComputedStyle(el);return {width:parseFloat(s.outlineWidth),color:s.outlineColor,style:s.outlineStyle};});
    if(focus.width<2||focus.style==='none'||contrast(focus.color,'rgb(247, 248, 245)')<3)failures.push(`${label}: link focus`);
    await link.blur();
  }
  results.push({label,minimumTextContrast:min,controlCount:controls.length});
}
try {
  for(const [lang,path] of [['es','/'],['en','/en/']]){
    const cv=JSON.parse(await readFile(new URL(lang==='es'?'../cv.json':'../cv-en.json',import.meta.url),'utf8'));
    for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
      const label=`${lang} ${viewport.width}x${viewport.height}`;
      await page.setViewportSize(viewport);await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
      await page.goto(new URL(path,baseURL).href);await page.evaluate(()=>document.fonts.ready);
      const order=await page.locator('.home-details > section').evaluateAll(els=>els.map(el=>el.id));
      if(order.join(',')!==sections.map(([id])=>id).join(','))failures.push(`${label}: section order`);
      for(const [id,heading] of sections){
        const text=normalize(await page.locator(`#${id}`).textContent());
        for(const expected of approvedText(heading,lang))if(!text.includes(expected))failures.push(`${label} ${id}: approved text missing: ${expected}`);
      }
      const email=new URL(await page.locator('#contact a[href^="mailto:"]').getAttribute('href'));
      const subject=lang==='es'?'Portfolio — oportunidad profesional':'Portfolio — professional opportunity';
      if(decodeURIComponent(email.pathname)!==cv.basics.email||email.searchParams.get('subject')!==subject)failures.push(`${label}: email destination/subject changed`);
      const tel=await page.locator('#contact a[href^="tel:"]').getAttribute('href');
      if(tel!==`tel:${cv.basics.phone.replace(/[^\d+]/g,'')}`)failures.push(`${label}: phone destination changed`);
      for(const network of ['LinkedIn','GitHub']){
        const href=await page.locator('#contact a', {hasText:network}).getAttribute('href');
        if(href!==cv.basics.profiles.find(p=>p.network===network)?.url)failures.push(`${label}: ${network} destination changed`);
      }
      for(const link of await page.locator('.home-details a[href^="/"]').all()){
        const href=await link.getAttribute('href');const response=await page.request.get(new URL(href,baseURL).href);
        if(response.status()!==200)failures.push(`${label}: local link unavailable`);
      }
      await inspect(label);
      // Exercise the existing header anchor without sending an email or contacting anyone.
      await page.locator(`.site-nav a[href$="#contact"]`).click();
      if(new URL(page.url()).hash!=='#contact')failures.push(`${label}: contact anchor`);
      const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
      for(const v of axe.violations)failures.push(`${label}: axe ${v.id}`);
      // Retain the exact requested viewport dimensions for each section capture.
      for(const [id] of sections){
        await page.locator(`#${id}`).evaluate(el=>el.scrollIntoView({block:'start'}));
        await page.screenshot({path:join(output,`${lang}-${names[id]}-${viewport.width}x${viewport.height}.png`)});
      }
      // A complete reading view complements the individual viewport captures.
      await page.evaluate(()=>window.scrollTo(0,0));
      const box=await page.locator('.home-details').boundingBox();
      await page.screenshot({path:join(output,`${lang}-secciones-${viewport.width}.png`),fullPage:true,clip:box});
      await page.emulateMedia({colorScheme:'dark'});await inspect(`${label} dark OS preference`);
    }
  }
} finally {
  await writeFile(join(output,'sections-report.json'),JSON.stringify({baseURL,results,failures},null,2)+'\n');
  await browser.close();
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
else console.log(`Approved sections verified: exact ES/EN copy, preserved contact destinations, local links, controls, focus, contrast, axe and four capture sizes. Artifacts: ${output}`);
