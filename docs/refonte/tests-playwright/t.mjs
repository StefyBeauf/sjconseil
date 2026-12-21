import { chromium } from 'playwright-core';
const B='http://localhost:4176', OUT='/Users/stephaniebeaufume/Documents/Claude Code/sjconseil/screenshots';
const pages=['/','/the-dark-lab/','/formations/','/references/','/a-propos/','/the-dark-lab/zone-rouge/','/contact/'];
const br=await chromium.launch({channel:'chrome'});
const res=[];
for(const [W,H] of [[1440,900],[768,1024],[375,812]]){
  const ctx=await br.newContext({viewport:{width:W,height:H}});
  for(const p of pages){
    const pg=await ctx.newPage(); const errs=[];
    pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); pg.on('pageerror',e=>errs.push(String(e)));
    pg.on('requestfailed',r=>errs.push('fail '+r.url()));
    await pg.goto(B+p,{waitUntil:'networkidle'}); await pg.waitForTimeout(2500);
    const over=await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const small=await pg.evaluate(()=>[...document.querySelectorAll('a,button')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<24||r.width<24)&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[hidden]')}).map(e=>(e.textContent||e.ariaLabel||'').trim().slice(0,25)).slice(0,5));
    const n=(p==='/'?'accueil':p.replace(/\//g,'')||'x')+'-complet-'+W;
    if(p!=='/the-dark-lab/zone-rouge/'&&p!=='/contact/') await pg.screenshot({path:`${OUT}/${n}.png`,fullPage:true});
    res.push({W,p,over,errs:errs.slice(0,3),small});
    await pg.close();
  }
  await ctx.close();
}
for(const r of res) console.log(r.W,r.p,'débord',r.over,r.errs.length?JSON.stringify(r.errs):'',r.small.length?'petits:'+r.small:'');
await br.close();
