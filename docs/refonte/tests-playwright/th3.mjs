import { chromium } from 'playwright-core';
const br=await chromium.launch({channel:'chrome'});
const ctx=await br.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true});const pg=await ctx.newPage();
await pg.goto('http://localhost:4176/',{waitUntil:'networkidle'});await pg.waitForTimeout(1500);
console.log('hover:none',await pg.evaluate(()=>matchMedia('(hover: none)').matches));
await pg.evaluate(()=>scrollTo(0,500));await pg.waitForTimeout(1200);console.log('bas ->',await pg.evaluate(()=>document.body.dataset.theme));await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(1500);
for(const s of ['.porte--lab','.porte--rh']){
 await pg.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();scrollTo(0,r.top+scrollY+r.height/2-innerHeight/2+5)},s);await pg.waitForTimeout(1500);
 console.log(s,'->',await pg.evaluate(()=>document.body.dataset.theme),await pg.evaluate(()=>scrollY));
 await pg.screenshot({path:`/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots/theme-${s.includes('lab')?'lab':'rh'}-375-haut.png`});
}
await br.close();
