import { chromium } from 'playwright-core';
const br=await chromium.launch({channel:'chrome'});
for(const W of [1024,1440,375]){
const pg=await (await br.newContext({viewport:{width:W,height:900}})).newPage();
await pg.goto('http://localhost:4176/',{waitUntil:'networkidle'});await pg.waitForTimeout(1500);
await pg.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)});await pg.waitForTimeout(1200);
console.log(W,'débord',await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
await pg.screenshot({path:`/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/accueil-planche-${W}.png`,fullPage:true});}
await br.close();
