import { chromium } from 'playwright-core';
const B='http://localhost:4176'; const br=await chromium.launch({channel:'chrome'});
const log=(k,v)=>console.log(k.padEnd(48),v);
// 1 survol accueil
let ctx=await br.newContext({viewport:{width:1440,height:900}}); let pg=await ctx.newPage();
await pg.goto(B+'/',{waitUntil:'networkidle'}); await pg.waitForTimeout(1500);
await pg.hover('.porte--lab'); await pg.waitForTimeout(1000); log('survol Dark Lab -> data-halo',await pg.getAttribute('.hero-accueil','data-halo'));
await pg.hover('.porte--rh'); await pg.waitForTimeout(1000); log('survol RH -> data-halo',await pg.getAttribute('.hero-accueil','data-halo'));
// 2 clavier accueil
await pg.mouse.move(5,5); await pg.goto(B+'/'); const foc=[];
for(let i=0;i<14;i++){await pg.keyboard.press('Tab');foc.push(await pg.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return (e.textContent||e.ariaLabel||e.tagName).trim().slice(0,22)+(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0?' [focus ok]':' [PAS DE FOCUS VISIBLE]')}))}
log('ordre de tabulation accueil',''); foc.forEach(f=>console.log('   ',f));
// 3 frise logos : pause au clavier
const pause=pg.locator('[data-defile] [data-pause]'); await pause.scrollIntoViewIfNeeded(); 
const x1=await pg.evaluate(()=>document.querySelector('.defile__fenetre').scrollLeft); await pg.waitForTimeout(2500);
const x2=await pg.evaluate(()=>document.querySelector('.defile__fenetre').scrollLeft); log('frise avance seule',x2!==x1);
await pause.focus(); await pg.keyboard.press('Enter'); const y1=await pg.evaluate(()=>document.querySelector('.defile__fenetre').scrollLeft); await pg.waitForTimeout(2000);
const y2=await pg.evaluate(()=>document.querySelector('.defile__fenetre').scrollLeft); log('Pause (Entrée) arrête la frise',y1===y2);
// 4 reduced motion
await ctx.close(); ctx=await br.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}); pg=await ctx.newPage();
await pg.goto(B+'/',{waitUntil:'networkidle'}); await pg.waitForTimeout(1500);
await pg.evaluate(()=>document.querySelector(".defile__fenetre").scrollIntoView()); const r1=await pg.evaluate(()=>document.querySelector('.defile__fenetre').scrollLeft); await pg.waitForTimeout(2500);
const r2=await pg.evaluate(()=>document.querySelector('.defile__fenetre').scrollLeft); log('reduced-motion : frise immobile',r1===r2);
const anims=await pg.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getComputedTiming().iterations===Infinity).length); log('reduced-motion : animations infinies',anims);
// 5 RH
await pg.goto(B+'/formations/',{waitUntil:'networkidle'}); await pg.waitForTimeout(1500);
log('RH : branches / noms', (await pg.locator('.branche').count())+' / '+(await pg.locator('.branches__nom').allTextContents()).join(' | '));
const b=pg.locator('.branche__bouton').first(); await b.scrollIntoViewIfNeeded(); await b.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);
log('RH : aria-expanded après Entrée',await b.getAttribute('aria-expanded')); log('RH : détail visible',await pg.locator('.branche__detail').first().isVisible());
// 6 Dark Map
await pg.goto(B+'/the-dark-lab/',{waitUntil:'networkidle'}); await pg.waitForTimeout(3500);
log('Dark Lab : contenu H1',(await pg.locator('h1').first().textContent()).trim().slice(0,70));
const dm=await pg.locator('.dm__intentions button, .dm__intentions a').count(); log('Dark Map : intentions',dm);
if(dm){const bt=pg.locator('.dm__intentions button').first(); await bt.scrollIntoViewIfNeeded(); await bt.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(800); log('Dark Map : état après choix',await bt.getAttribute('aria-pressed')+' / '+await bt.getAttribute('aria-expanded'));}
// 7 mobile tactile accueil
await ctx.close(); ctx=await br.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true}); pg=await ctx.newPage();
await pg.goto(B+'/',{waitUntil:'networkidle'}); await pg.waitForTimeout(1500);
const p0=await pg.getAttribute('.hero-accueil','data-halo'); await pg.tap('.porte--lab h2').catch(()=>{}); await pg.waitForTimeout(800);
log('tactile : tap sur Dark Lab -> URL',pg.url().replace(B,'')+' halo avant='+p0);
await br.close();
