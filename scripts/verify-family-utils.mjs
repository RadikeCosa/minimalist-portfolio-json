import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const baseURL=process.env.PORTFOLIO_URL||'http://127.0.0.1:4323';
const output=process.env.QA_OUTPUT||'/tmp/portfolio-family-utils-qa';
const failures=[],results=[];
await mkdir(output,{recursive:true});
const assets=new URL('../public/case-studies/family-utils/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('manifest.json',assets),'utf8'));
for(const item of manifest.images){const bytes=await readFile(new URL(item.file,assets));if(createHash('sha256').update(bytes).digest('hex')!==item.sha256)failures.push(`Image differs from reviewed synthetic artifact: ${item.file}`);}
if(manifest.images.length!==3||manifest.isolationGuard!=='localhost/127.0.0.1 database ending in _test')failures.push('Missing synthetic screenshot provenance');
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const context=await browser.newContext({deviceScaleFactor:1});
const page=await context.newPage();
page.on('pageerror',e=>failures.push(e.message));
function luminance(rgb){const c=rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
async function inspect(label){
  const geometry=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('main *')].filter(el=>{const r=el.getBoundingClientRect();return getComputedStyle(el).position!=='absolute'&&r.width>0&&(r.right>innerWidth+1||r.left< -1);}).slice(0,5).map(el=>el.tagName+'.'+el.className)}));
  if(geometry.scrollWidth>geometry.width||geometry.overflow.length)failures.push(`${label}: overflow ${JSON.stringify(geometry)}`);
  const controls=await page.locator('.site-header a,.family-utils-project nav a,.editorial-case nav a').evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height};}));
  if(controls.some(c=>c.width<44||c.height<44))failures.push(`${label}: control below 44x44`);
  const samples=await page.locator('.family-utils-project dt,.family-utils-project dd,.family-utils-access-note,.editorial-case h1,.editorial-case h2,.editorial-case p,.editorial-case li,.editorial-case figcaption,.editorial-case a').evaluateAll(els=>els.map(el=>{let parent=el,bg;do{bg=getComputedStyle(parent).backgroundColor;parent=parent.parentElement;}while(parent&&(bg==='rgba(0, 0, 0, 0)'||bg==='transparent'));return {fg:getComputedStyle(el).color,bg};}));
  const min=Math.min(...samples.map(c=>contrast(c.fg,c.bg)));if(min<4.5)failures.push(`${label}: text contrast ${min}`);
  await page.keyboard.press('Tab');
  for(const control of await page.locator('.family-utils-project nav a,.editorial-case nav a').all()){
    await control.focus();const focus=await control.evaluate(el=>{const s=getComputedStyle(el);return {width:parseFloat(s.outlineWidth),style:s.outlineStyle,color:s.outlineColor};});
    if(focus.width<2||focus.style==='none'||contrast(focus.color,'rgb(247, 248, 245)')<3)failures.push(`${label}: focus`);await control.blur();
  }
  results.push({label,...geometry,minimumTextContrast:min});
}
try{
 for(const [lang,home,path,alternate] of [['es','/','/proyectos/family-utils/','/en/projects/family-utils/'],['en','/en/','/en/projects/family-utils/','/proyectos/family-utils/']]){
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   await page.setViewportSize(viewport);await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
   await page.goto(new URL(home,baseURL).href);await page.evaluate(()=>document.fonts.ready);
   const order=await page.locator('#projects h3').allTextContents();if(!order[0]?.includes('Juegos Familiares')||order[1]!=='Family Utils')failures.push(`${lang}: not second featured project`);
   const card=page.locator('.family-utils-project');
   for(const label of lang==='es'?['Qué construí','Mi aporte','Tecnologías','Estado','Las herramientas familiares requieren autorización.']:['What I built','My contribution','Technologies','Status','The family tools require authorization.'])if(!(await card.textContent()).includes(label))failures.push(`${lang}: missing card ${label}`);
   if(await card.locator('nav a').count()!==2||await card.locator('a[href*="github.com"]').count())failures.push(`${lang}: incorrect card links`);
   await inspect(`${lang} home ${viewport.width}`);
   await card.locator('img').evaluate(async img=>{img.loading='eager';await img.decode();});
   await page.evaluate(()=>window.scrollTo(0,0));
   const box=await card.boundingBox();await page.screenshot({path:join(output,`${lang}-ficha-${viewport.width}.png`),fullPage:true,clip:box});
   const response=await page.goto(new URL(path,baseURL).href);if(response.status()!==200)failures.push(`${lang}: case unavailable`);
   await page.evaluate(()=>document.fonts.ready);
   if(!(await page.locator('body').getAttribute('class')).includes('stage-one-home'))failures.push(`${lang}: case identity`);
   const text=await page.locator('main').textContent();
   const headings=lang==='es'?['Un espacio común para lo cotidiano','Distintas herramientas, una navegación compartida','Perfiles y permisos en el servidor','Cambios compartidos y concurrencia','Integraciones con un alcance definido','Pruebas y evolución','Estado y acceso']:['One shared space for everyday life','Different tools, shared navigation','Server-side profiles and permissions','Shared changes and concurrent editing','Integrations with defined boundaries','Testing and evolution','Status and access'];
   for(const heading of headings)if(!text.includes(heading))failures.push(`${lang}: missing section ${heading}`);
   if(/Siete aplicaciones|Seven apps|PostgreSQL 18|PWA en producción|PWA in production/.test(text))failures.push(`${lang}: superseded claim remains`);
   if(!text.includes(lang==='es'?'su automatización está desactivada':'their automation is disabled'))failures.push(`${lang}: sports automation limit missing`);
   const images=await page.locator('main img').evaluateAll(imgs=>imgs.map(img=>({src:img.getAttribute('src'),alt:img.alt})));
   for(const img of images)if(!manifest.images.some(item=>img.src===`/case-studies/family-utils/${item.file}`)||!img.alt)failures.push(`${lang}: image without reviewed synthetic origin/alt`);
   if(images.length!==3)failures.push(`${lang}: expected exactly three reviewed images`);
   const canonical=await page.locator('link[rel="canonical"]').getAttribute('href');if(canonical!==`https://ramirocosa.is-a.dev${path}`)failures.push(`${lang}: canonical`);
   if(await page.locator('.language-nav a').getAttribute('href')!==alternate)failures.push(`${lang}: language switch`);
   if(await page.locator('main a[href*="github.com"]').count())failures.push(`${lang}: unverified repository link`);
   const identity=await page.locator('.editorial-case .case-links a').first().evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}));
   if(identity.background!=='rgb(32, 92, 69)'||identity.color!=='rgb(255, 255, 255)')failures.push(`${lang}: editorial action palette`);
   await inspect(`${lang} case ${viewport.width}`);
   const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();for(const v of axe.violations)failures.push(`${lang} ${viewport.width}: axe ${v.id}`);
   await page.evaluate(async()=>{await Promise.all([...document.images].map(async img=>{img.loading='eager';await img.decode();}));window.scrollTo(0,0);});
   await page.screenshot({path:join(output,`${lang}-caso-${viewport.width}x${viewport.height}.png`)});
   await page.screenshot({path:join(output,`${lang}-caso-completo-${viewport.width}.png`),fullPage:true});
   await page.locator('.language-nav a').click();if(new URL(page.url()).pathname!==alternate)failures.push(`${lang}: switch navigation failed`);
   await page.emulateMedia({colorScheme:'dark'});await inspect(`${lang} alternate/dark ${viewport.width}`);
  }
 }
}finally{await writeFile(join(output,'family-utils-report.json'),JSON.stringify({baseURL,results,failures},null,2)+'\n');await browser.close();}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log(`Family Utils verified: second featured card, bilingual case, synthetic images, metadata, navigation, controls, focus, contrast and desktop/mobile screenshots. Artifacts: ${output}`);
