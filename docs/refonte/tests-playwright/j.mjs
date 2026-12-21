import { chromium } from 'playwright-core';
const B='http://localhost:4176'; const br=await chromium.launch({channel:'chrome'});
const log=(k,v)=>console.log(k.padEnd(50),v); process.on('unhandledRejection',e=>{console.log('ERREUR',String(e).slice(0,300));process.exit(1)});
let ctx=await br.newContext({viewport:{width:1440,height:900}}); let pg=await ctx.newPage();
await pg.goto(B+'/formations/',{waitUntil:'networkidle'}); await pg.waitForTimeout(1500);
const ong=pg.locator('[role=tab]'); log('arches visibles ensemble',(await ong.evaluateAll(e=>e.map(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth})).then(a=>a.join(','))));
const sel=async()=>ong.evaluateAll(e=>e.map(x=>x.getAttribute('aria-selected')).join(','));
log('sélection initiale',await sel());
await ong.nth(0).click(); await pg.waitForTimeout(1200); log('clic arche Recrutement -> sélection / URL',(await sel())+' '+pg.url().replace(B,''));
await ong.nth(0).focus(); await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(1200); log('flèche droite -> sélection',await sel());
let tot=0; const noms=[];
for(const i of [0,1,2]){await ong.nth(i).click(); await pg.waitForTimeout(1000); const v=await pg.locator('.branche:visible').count(); tot+=v; noms.push(v);}
log('familles visibles par univers (6/9/4 attendu)',noms.join('/')+' = '+tot);
await ong.nth(0).click(); await pg.waitForTimeout(1000);
const b=pg.locator('.branche__bouton:visible').first(); await b.scrollIntoViewIfNeeded(); await b.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(800);
log('branche : aria-expanded après Entrée',await b.getAttribute('aria-expanded'));
const d=await pg.locator('.branche__detail:visible').first().innerText().catch(()=> 'aucun'); log('détail visible (début)',d.replace(/\s+/g,' ').slice(0,110));
log('mots durée/tarif dans le détail',/\b(€|euros?|tarif|prix|durée|jours?)\b/i.test(d));
await pg.screenshot({path:'/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/rh-branche-ouverte-1440.png'});
// mobile RH
await ctx.close(); ctx=await br.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true}); pg=await ctx.newPage();
await pg.goto(B+'/formations/recrutement/',{waitUntil:'networkidle'}); await pg.waitForTimeout(1500);
log('mobile RH : branches visibles',await pg.locator('.branche:visible').count());
await pg.screenshot({path:'/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/rh-mobile-375.png',fullPage:true});
// Dark map
await ctx.close(); ctx=await br.newContext({viewport:{width:1440,height:900}}); pg=await ctx.newPage();
await pg.goto(B+'/the-dark-lab/',{waitUntil:'networkidle'}); await pg.waitForTimeout(4000);
log('Dark Lab H1',(await pg.locator('h1:visible').first().textContent().catch(()=>'?')).trim().slice(0,80));
const bt=pg.locator('.dm__intentions button'); log('Dark Map : intentions',await bt.count());
await bt.first().scrollIntoViewIfNeeded(); await bt.first().focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(900);
log('Dark Map : aria après choix',await bt.first().getAttribute('aria-pressed')+'/'+await bt.first().getAttribute('aria-expanded'));
log('Dark Map : noeuds actifs',await pg.locator('.dm__noeud[class*=actif],.dm__noeud[aria-current],.dm__noeud.est-actif').count());
// fiche : durée/modalités
await pg.goto(B+'/the-dark-lab/zone-rouge/',{waitUntil:'networkidle'}); await pg.waitForTimeout(2500);
await pg.screenshot({path:'/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/fiche-zone-rouge-1440.png'});
log('fiche : prix',/€|euro|tarif/i.test(await pg.locator('main').innerText()));
await br.close();
