import { chromium } from '@playwright/test';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const baseURL=process.env.PORTFOLIO_URL||'http://127.0.0.1:4323';
const output=process.env.QA_OUTPUT||'/tmp/portfolio-project-summaries-qa';
const draft=await readFile(new URL('../docs/portfolio-copy-stage-2.md',import.meta.url),'utf8');
const entries=[['fira-estudio','03 · Fira Estudio'],['clinical-app','04 · Aplicación clínica'],['rehabilitation-landing','05 · Proyecto complementario']];
const failures=[],results=[];
const normalize=s=>s.replace(/\s+/g,' ').trim();
function expected(section,lang){
 const block=draft.split(`## ${section}\n`)[1]?.split(/\n## /)[0];
 const text=block?.split(`### ${lang==='es'?'ES — ficha completa':'EN — complete card'}\n`)[1]?.split(/\n### /)[0];
 if(!text)throw new Error(`Missing approved text ${section}/${lang}`);
 return text.trim().split('\n').map(s=>s.trim()).filter(Boolean).flatMap(s=>s.replace(/^\*\*[^*]+:\*\*\s*/,'').replace(/\*\*/g,'').split(' · ').map(normalize));
}
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const context=await browser.newContext({deviceScaleFactor:1});const page=await context.newPage();
page.on('pageerror',e=>failures.push(e.message));
try{
 for(const [lang,path] of [['es','/'],['en','/en/']]){
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   await page.setViewportSize(viewport);await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
   await page.goto(new URL(path,baseURL).href);await page.evaluate(()=>document.fonts.ready);
   const order=await page.locator('#projects article[aria-labelledby]').evaluateAll(els=>els.map(el=>el.getAttribute('aria-labelledby')));
   if(order.join(',')!=='name-family-games,name-family-utils,name-fira-estudio,name-clinical-app,name-rehabilitation-landing')failures.push(`${lang}: project order`);
   if(await page.locator('.project-card').count())failures.push(`${lang}: old card markup remains`);
   for(const [id,section] of entries){
    const card=page.locator(`.project-summary[data-project-id="${id}"]`);
    const text=normalize(await card.textContent());for(const value of expected(section,lang).filter(value=>value!=='Enlaces'&&value!=='Links'))if(!text.includes(value))failures.push(`${lang} ${id}: approved copy missing: ${value}`);
    if(await card.locator('nav').getAttribute('aria-label')!==(lang==='es'?'Enlaces del proyecto':'Project links'))failures.push(`${lang} ${id}: accessible link group label`);
    const links=card.locator('nav a');if(await links.count()!==(id==='clinical-app'?2:3))failures.push(`${lang} ${id}: missing/unavailable links`);
    if(id==='clinical-app'&&await card.locator('a[href^="https:"]').count()!==1)failures.push(`${lang}: clinical demo must not be present`);
    if(id==='rehabilitation-landing'&&!await card.evaluate(el=>el.classList.contains('secondary-project')))failures.push(`${lang}: secondary hierarchy missing`);
    await page.keyboard.press('Tab');
    for(const link of await links.all()){
      const bounds=await link.boundingBox();if(bounds.width<44||bounds.height<44)failures.push(`${lang} ${id}: link below 44x44`);
      await link.focus();const focus=await link.evaluate(el=>{const s=getComputedStyle(el);return {width:parseFloat(s.outlineWidth),style:s.outlineStyle};});
      if(focus.width<2||focus.style==='none')failures.push(`${lang} ${id}: keyboard focus`);await link.blur();
      const href=await link.getAttribute('href');if(href.startsWith('/')){const response=await page.request.get(new URL(href,baseURL).href);if(response.status()!==200)failures.push(`${lang} ${id}: case link unavailable`);}
    }
    await card.locator('img').evaluate(async img=>{img.loading='eager';await img.decode();});
    await page.evaluate(()=>window.scrollTo(0,0));const box=await card.boundingBox();
    await page.screenshot({path:join(output,`${lang}-${id}-${viewport.width}.png`),fullPage:true,clip:box});
   }
   await page.evaluate(()=>window.scrollTo(0,0));const first=await page.locator('.project-summary').first().boundingBox(),last=await page.locator('.project-summary').last().boundingBox();
   await page.screenshot({path:join(output,`${lang}-tres-fichas-${viewport.width}.png`),fullPage:true,clip:{x:first.x,y:first.y,width:first.width,height:last.y+last.height-first.y}});
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)failures.push(`${lang} ${viewport.width}: horizontal overflow`);
   results.push({lang,viewport,order});
  }
 }
}finally{await writeFile(join(output,'project-summaries-report.json'),JSON.stringify({baseURL,results,failures},null,2)+'\n');await browser.close();}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log(`Project summaries verified: approved ES/EN copy, five-project order, clinical limits, secondary hierarchy, links, focus, 44x44 controls and desktop/mobile captures. Artifacts: ${output}`);
