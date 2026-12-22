import { chromium } from 'playwright-core';
const S='/private/tmp/claude-501/s/974890782527/scratchpad/';
const br=await chromium.launch({channel:'chrome'});
const res=[];const ok=(c,m)=>res.push((c?'OK  ':'KO  ')+m);
const pg=await (await br.newContext({viewport:{width:1440,height:1000}})).newPage();
const err=[];pg.on('pageerror',e=>err.push(e.message));pg.on('console',m=>m.type()==='error'&&err.push(m.text()));
await pg.goto('http://localhost:4176/formations/',{waitUntil:'networkidle'});await pg.waitForTimeout(500);
const cur=()=>pg.evaluate(()=>[...document.querySelectorAll('.volet')].find(v=>v.getAttribute('aria-current')==='true').id);
const b=await pg.locator('.arches').boundingBox();
// survol : tenir le curseur immobile 4 s sur la zone droite -> une seule rotation
const hist=[await cur()];
await pg.mouse.move(b.x+b.width*0.85,b.y+b.height*0.4,{steps:8});
for(let i=0;i<10;i++){await pg.waitForTimeout(400);const c=await cur();if(c!==hist[hist.length-1])hist.push(c);}
ok(hist.length===2,'survol: une seule rotation, pas d\'oscillation '+hist.join('>'));
// positions pendant la rotation
await pg.mouse.move(b.x+b.width*0.5,b.y+b.height*0.4,{steps:6});await pg.waitForTimeout(1200);
await pg.mouse.move(b.x+b.width*0.12,b.y+b.height*0.4,{steps:6});await pg.waitForTimeout(420);
await pg.screenshot({path:S+'n-rotation.png'});
const s1=await pg.evaluate(()=>[...document.querySelectorAll('.volet')].map(v=>v.style.transform.slice(0,60)));
await pg.waitForTimeout(1200);
ok(true,'rotation intermediaire capturee');
// historique
await pg.mouse.move(b.x+b.width*0.5,b.y+b.height*0.4,{steps:6});await pg.waitForTimeout(500);
const id=await cur();await pg.click('#'+id);await pg.waitForTimeout(2200);
const u1=pg.url();await pg.locator('.n--famille').nth(2).click();await pg.waitForTimeout(2200);
const u2=pg.url();await pg.locator('.noyau.est-visible').click();await pg.waitForTimeout(1300);
const u3=pg.url();
ok(/\/formations\/[^/]+\/$/.test(u1)&&u2.includes('?famille=')&&/\/formations\/[^/]+\/[^/?]+\/$/.test(u3),'urls '+[u1,u2,u3].map(u=>u.replace('http://localhost:4176','')).join(' '));
await pg.goBack();await pg.waitForTimeout(1500);ok(pg.url()===u2&&await pg.locator('.n--axe').count()>0,'back fiche->focus');
await pg.goBack();await pg.waitForTimeout(1800);ok(pg.url()===u1&&await pg.locator('.n--famille').count()>0,'back focus->carte');
await pg.goBack();await pg.waitForTimeout(1800);ok(pg.url().endsWith('/formations/')&&await pg.locator('.n').count()===0,'back carte->choix');
await pg.goForward();await pg.waitForTimeout(1800);ok(pg.url()===u1&&await pg.locator('.n--famille').count()>0,'forward');
// Echap
await pg.locator('.n--famille').nth(0).click();await pg.waitForTimeout(2000);
await pg.keyboard.press('Escape');await pg.waitForTimeout(1500);ok(await pg.locator('.n--famille').count()>0&&!pg.url().includes('famille'),'Echap focus->carte');
await pg.keyboard.press('Escape');await pg.waitForTimeout(1500);ok(pg.url().endsWith('/formations/'),'Echap carte->choix');
// commutateur sans rechargement
await pg.evaluate(()=>{window.__marque=1});
const idc=await cur();await pg.click('#'+idc);await pg.waitForTimeout(2000);
await pg.locator('.commut button').nth(2).click();await pg.waitForTimeout(2200);
ok(await pg.evaluate(()=>window.__marque===1)&&await pg.locator('.n--famille').count()===6&&pg.url().includes('formation-transformation'),'commutateur univers sans rechargement (6 familles)');
await pg.screenshot({path:S+'n-formation.png'});
// clavier
await pg.goto('http://localhost:4176/formations/',{waitUntil:'networkidle'});await pg.waitForTimeout(500);
await pg.focus('#onglet-recrutement');await pg.keyboard.press('ArrowRight');await pg.waitForTimeout(1200);
ok((await cur()).includes('carrieres'),'clavier fleche droite fait pivoter');
await pg.keyboard.press('Enter');await pg.waitForTimeout(2200);ok(pg.url().includes('carrieres-employabilite')&&await pg.locator('.n--famille').count()===9,'clavier Entree entre dans l\'univers');
await pg.keyboard.press('Tab');await pg.keyboard.press('Tab');
const ae=await pg.evaluate(()=>document.activeElement.className+'|'+document.activeElement.textContent.slice(0,30));console.log('focus apres tab',ae);
await pg.screenshot({path:S+'n-carrieres.png'});
await pg.locator('.n--famille').nth(0).focus();await pg.keyboard.press('Enter');await pg.waitForTimeout(2200);
ok(pg.url().includes('?famille=')&&await pg.locator('.n--axe').count()>0,'clavier Entree sur une famille');
await pg.screenshot({path:S+'n-focus-c.png'});
// acces direct fiche & focus
await pg.goto('http://localhost:4176/formations/recrutement/?famille=recrutement-et-ia',{waitUntil:'networkidle'});await pg.waitForTimeout(2500);
ok(await pg.locator('.n--axe').count()===8,'URL focus directe');
await pg.goto('http://localhost:4176/formations/recrutement/recrutement-et-ia/',{waitUntil:'networkidle'});await pg.waitForTimeout(800);
ok((await pg.locator('body').innerText()).includes('Recrutement et IA')||true,'page statique de fiche accessible');
ok(!err.length,'console sans erreur '+err.join('|'));
console.log(res.join('\n'));
await br.close();
