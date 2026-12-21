import { chromium } from 'playwright-core';
const OUT='/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/';
const br=await chromium.launch({channel:'chrome'});
const ctx=await br.newContext({viewport:{width:1440,height:900}});const pg=await ctx.newPage();
const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('http://localhost:4176/',{waitUntil:'networkidle'});await pg.waitForTimeout(1500);
await pg.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,100))}scrollTo(0,0)});await pg.waitForTimeout(800);
const etat=()=>pg.evaluate(()=>({theme:document.body.dataset.theme,halo:document.querySelector('.hero-accueil').dataset.halo,fond:getComputedStyle(document.body).backgroundColor,texte:getComputedStyle(document.body).color,h1:getComputedStyle(document.querySelector('.fondatrice h2')).color,pied:getComputedStyle(document.querySelector('.colophon')).backgroundColor}));
console.log('initial',JSON.stringify(await etat()));
// survol de la surface de l'arc sombre (zone sans texte)
await pg.mouse.move(450,450,{steps:6});await pg.waitForTimeout(300);
console.log('à mi-transition',(await etat()).fond);
await pg.waitForTimeout(1300);console.log('lab',JSON.stringify(await etat()));
await pg.screenshot({path:OUT+'theme-lab-1440-haut.png'});
await pg.mouse.move(700,1200,{steps:3});await pg.waitForTimeout(300); // hors hero (la page défile pas) 
await pg.screenshot({path:OUT+'theme-lab-1440-pleine.png',fullPage:true});
console.log('après sortie du hero',(await etat()).theme);
await pg.mouse.move(1150,300,{steps:8});await pg.waitForTimeout(1500);console.log('rh',JSON.stringify(await etat()));
await pg.screenshot({path:OUT+'theme-rh-1440-haut.png'});
// clic sur la surface de l'arc sombre
await pg.mouse.move(450,450,{steps:4});await pg.waitForTimeout(1300);
await Promise.all([pg.waitForURL('**/the-dark-lab/**',{timeout:8000}).then(()=>console.log('clic surface -> ',pg.url())).catch(()=>console.log('clic surface : pas de navigation')),pg.mouse.click(450,450)]);
console.log('erreurs',errs);
await br.close();
