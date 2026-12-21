import { chromium } from 'playwright-core';
const S='/private/tmp/claude-501/s/974890782527/scratchpad/';
const br=await chromium.launch({channel:'chrome'});
for(const [w,h] of [[1440,900],[768,1024],[375,812]]){
 const pg=await (await br.newContext({viewport:{width:w,height:h}})).newPage();
 await pg.goto('http://localhost:4176/formations/',{waitUntil:'networkidle'});await pg.waitForTimeout(500);
 const r={w};
 r.deb=await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 r.noeuds=await pg.locator('.cm__noeud').count();
 // arche carrières
 await pg.click('#onglet-carrieres-employabilite');await pg.waitForTimeout(900);
 r.url=pg.url().replace(/.*:4176/,'');r.visibles=await pg.locator('.panneau:not([hidden]) .cm__noeud').count();
 await pg.keyboard.press('ArrowRight');await pg.waitForTimeout(600);r.url2=pg.url().replace(/.*:4176/,'');
 await pg.click('#onglet-recrutement');await pg.waitForTimeout(800);
 const b=pg.locator('.panneau:not([hidden]) .cm__bouton').nth(1);
 await b.focus();await pg.keyboard.press('Enter');await pg.waitForTimeout(500);
 r.exp=await b.getAttribute('aria-expanded');r.fiche=await pg.locator('.panneau:not([hidden]) .cm__fiche:not([hidden]) h3').innerText();
 r.prix=/€|\d+\s?h\b/.test(await pg.locator('.cm__fiche:not([hidden])').innerText());
 await pg.keyboard.press('Escape');r.apresEsc=await b.getAttribute('aria-expanded');
 await b.click();await pg.waitForTimeout(500);
 if(w===375)await pg.screenshot({path:S+'rec-m.png'});
 r.deb2=await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 await pg.click('[data-public=entreprises]');r.pub=await pg.evaluate(()=>document.querySelector('.carto').dataset.public);
 console.log(JSON.stringify(r));
}
await br.close();
