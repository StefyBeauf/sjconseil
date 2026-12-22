import { chromium } from 'playwright-core';
const S='/private/tmp/claude-501/s/974890782527/scratchpad/';
const br=await chromium.launch({channel:'chrome'});
const res=[];const ok=(c,m)=>{res.push((c?'OK  ':'KO  ')+m);};
const mesure=(pg)=>pg.evaluate(()=>{
  const r=[];const vis=(e)=>{const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&+cs.opacity>0.05};
  document.querySelectorAll('.n:not(.n--cache) .n__lb').forEach(e=>{if(vis(e.closest('.n'))){const b=e.getBoundingClientRect();r.push({k:'lb',t:e.textContent.slice(0,24),l:b.left,t2:b.top,r:b.right,b:b.bottom})}});
  const nz=document.querySelector('.noyau.est-visible');if(nz){const b=nz.getBoundingClientRect();r.push({k:'noyau',t:'noyau',l:b.left,t2:b.top,r:b.right,b:b.bottom})}
  const v=document.querySelector('.volet.est-choisi');if(v){const b=v.querySelector('.volet__photo').getBoundingClientRect();r.push({k:'med',t:'medaillon',l:b.left,t2:b.top,r:b.right,b:b.bottom});const n=v.querySelector('.volet__nom').getBoundingClientRect();r.push({k:'mednom',t:'mednom',l:n.left,t2:n.top,r:n.right,b:n.bottom})}
  const sc=document.querySelector('.explore__scene').getBoundingClientRect();
  return {r,w:innerWidth,sc:{l:sc.left,r:sc.right},debord:document.documentElement.scrollWidth>innerWidth};});
const chevauche=(m)=>{const bad=[];const a=m.r;for(let i=0;i<a.length;i++){if(a[i].r>m.w+1||a[i].l<-1)bad.push('hors-ecran '+a[i].t);for(let j=i+1;j<a.length;j++){const A=a[i],B=a[j];if(A.k==='mednom'&&B.k==='med')continue;if(A.l<B.r-1&&B.l<A.r-1&&A.t2<B.b-1&&B.t2<A.b-1)bad.push(A.t+' x '+B.t)}}return bad};

async function parcours(w,h,label,opts={}){
  const ctx=await br.newContext({viewport:{width:w,height:h},reducedMotion:opts.calme?'reduce':'no-preference',hasTouch:!!opts.tactile,isMobile:!!opts.tactile});
  const pg=await ctx.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>m.type()==='error'&&err.push(m.text()));
  await pg.goto('http://localhost:4176/formations/',{waitUntil:'networkidle'});await pg.waitForTimeout(500);
  const T=opts.calme?150:2100;
  const cat=JSON.parse(await pg.locator('#catalogue').textContent());
  ok(!(await mesure(pg)).debord,label+' choix sans debordement');
  let total=0;
  for(let u=0;u<3;u++){
    if(u>0){ // retour aux trois univers puis entree par l'arche
      await pg.click('.fil button >> nth=0');await pg.waitForTimeout(T);
    }
    const id='#'+['onglet-recrutement','onglet-carrieres-employabilite','onglet-formation-transformation'][u];
    if(opts.tactile){ // un tap met au centre, un second entre
      const centre=await pg.getAttribute(id,'aria-current');
      if(centre!=='true'){await pg.tap(id);await pg.waitForTimeout(1000);ok((await pg.getAttribute(id,'aria-current'))==='true',label+' tap met l\'arche au centre ('+u+')');}
      await pg.tap(id);
    } else { if(await pg.getAttribute(id,'aria-current')!=='true'){await pg.click(id);await pg.waitForTimeout(1300);} await pg.click(id); }
    await pg.waitForTimeout(T);
    const U=cat.univers[u];
    ok(pg.url().endsWith('/formations/'+U.slug+'/'),label+' carte url '+U.slug);
    ok(await pg.locator('.n--famille').count()===U.familles.length,label+' '+U.familles.length+' familles '+U.slug);
    ok(await pg.locator('.carte__traits path:not(.trait--descente)').count()===U.familles.length,label+' branches dessinees');
    let m=await mesure(pg);let bad=chevauche(m);ok(!bad.length&&!m.debord,label+' carte '+U.slug+' sans chevauchement '+bad.join(','));
    for(let f=0;f<U.familles.length;f++){
      const F=U.familles[f];total++;
      await pg.locator('.n--famille').nth(f).click();await pg.waitForTimeout(T);
      const na=await pg.locator('.n--axe').count();
      m=await mesure(pg);bad=chevauche(m);
      ok(na===F.axes.length&&!bad.length&&!m.debord,label+' focus '+F.slug+' axes '+na+'/'+F.axes.length+' '+bad.join(','));
      if(f%3===0||opts.tout){ // fiche
        await pg.locator('.noyau.est-visible').click();await pg.waitForTimeout(T+400);
        const titre=await pg.locator('#fiche-titre').textContent();
        const txt=await pg.locator('.dossier').innerText();
        ok(titre===F.titre&&F.objectifs.every(o=>txt.includes(o.slice(0,30)))&&F.axes.every(a=>txt.includes(a.slice(0,30)))&&!/€|\bprix\b|\btarif\b/i.test(txt),label+' fiche '+F.slug);
        await pg.locator('.explore__retour').click();await pg.waitForTimeout(T+400);
        ok(await pg.locator('.n--axe').count()===F.axes.length,label+' retour fiche->focus '+F.slug);
      }
      await pg.locator('.explore__retour').click();await pg.waitForTimeout(T);
      ok(await pg.locator('.n--famille').count()===U.familles.length,label+' retour focus->carte '+F.slug);
    }
  }
  ok(!err.length,label+' aucune erreur console '+err.join('|'));
  await pg.close();await ctx.close();return total;
}
try{console.log('familles parcourues bureau:',await parcours(1440,1000,'[1440]',{tout:true}));}catch(e){console.log(res.join('\n'));console.log(String(e).slice(0,300));process.exit()}
console.log('familles mobile:',await parcours(375,812,'[375]',{tactile:true}));
console.log('familles tablette:',await parcours(768,1024,'[768]',{tactile:true}));
console.log('familles reduit:',await parcours(1280,900,'[calme]',{calme:true}));
console.log(res.filter(x=>x.startsWith('KO')).join('\n')||'AUCUN KO');console.log(res.length,'verifications,',res.filter(x=>x.startsWith('OK')).length,'OK');
await br.close();
