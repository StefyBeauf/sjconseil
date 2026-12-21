import { chromium } from 'playwright-core';
const OUT='/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/';
const B='http://localhost:4176/';const br=await chromium.launch({channel:'chrome'});
const log=(k,v)=>console.log(k.padEnd(52),v);
const th=pg=>pg.evaluate(()=>document.body.dataset.theme);
// 1 clavier + pas de déplacement
let ctx=await br.newContext({viewport:{width:1440,height:900}});let pg=await ctx.newPage();
await pg.goto(B,{waitUntil:'networkidle'});await pg.waitForTimeout(1500);
const pos=()=>pg.evaluate(()=>['.galerie__accroche','.fondatrice','.frise-chiffres','.alliances','.suite','.colophon','.porte--lab h2','.porte--rh h2'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [Math.round(r.top+scrollY),Math.round(r.height),Math.round(r.left)].join(',')}).join('|'));
const p0=await pos();
await pg.focus('.porte--lab');await pg.waitForTimeout(1300);log('focus clavier Dark Lab -> thème',await th(pg));
const p1=await pos();log('aucun déplacement (rh -> lab)',p0===p1);
await pg.keyboard.press('Tab');await pg.waitForTimeout(300);log('Tab vers porte RH -> thème',await th(pg));
await pg.keyboard.press('Tab');await pg.keyboard.press('Tab');await pg.waitForTimeout(1200);log('focus ailleurs -> thème conservé',await th(pg));
await pg.focus('.porte--rh');await pg.waitForTimeout(1300);log('focus RH -> thème, positions identiques',(await th(pg))+' '+(await pos()===p0));
// contraste texte/fond en lab
await pg.focus('.porte--lab');await pg.waitForTimeout(1300);
const ctr=await pg.evaluate(()=>{const lum=c=>{const [r,g,b]=c.match(/\d+/g).map(Number).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};const f=getComputedStyle(document.body).backgroundColor;return ['.galerie__accroche','.fondatrice__role','.chiffre__libelle','.alliances__secteurs','.suite h2','.fondatrice__nom'].map(s=>{const c=getComputedStyle(document.querySelector(s)).color;const a=lum(f),b=lum(c);return s+' '+((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(1)}).join('\n   ')});log('contrastes en thème sombre (min 4.5)','\n   '+ctr);
await ctx.close();
// 2 animations réduites
ctx=await br.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});pg=await ctx.newPage();
await pg.goto(B,{waitUntil:'networkidle'});await pg.waitForTimeout(1000);
await pg.mouse.move(450,450,{steps:3});await pg.waitForTimeout(250);
log('reduced-motion : bascule quasi instantanée',await pg.evaluate(()=>getComputedStyle(document.body).backgroundColor));
await ctx.close();
// 3 tactile
ctx=await br.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true});pg=await ctx.newPage();
await pg.goto(B,{waitUntil:'networkidle'});await pg.waitForTimeout(1500);
log('mobile : thème initial',await th(pg));
await pg.evaluate(()=>scrollBy(0,250));await pg.waitForTimeout(1500);
log('mobile : après défilement (porte Lab au centre)',await th(pg));
await pg.screenshot({path:OUT+'theme-lab-375-haut.png'});
await pg.evaluate(()=>scrollBy(0,380));await pg.waitForTimeout(1500);
log('mobile : porte RH au centre',await th(pg));
await Promise.all([pg.waitForURL('**/formations/**',{timeout:6000}).then(()=>log('mobile : 1 seul tap sur RH -> page',pg.url().replace(B,''))).catch(()=>log('mobile : 1 tap RH','PAS de navigation')),pg.tap('.porte--rh h2')]);
await ctx.close();
await br.close();
