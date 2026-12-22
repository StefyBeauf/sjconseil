// Page Recrutement, carrières & formation : trois arches en orbite, carte mentale à trois niveaux, fiche éditoriale.
// Une seule page, sans rechargement : états « choix » (arches), « carte » (familles), « focus » (axes), « fiche ».
(() => {
  const racine = document.querySelector(".explore");
  const jsonCat = document.getElementById("catalogue");
  if (!racine || !jsonCat) return;
  const cat = JSON.parse(jsonCat.textContent);
  const U = cat.univers;
  const $ = (s, r = racine) => r.querySelector(s);
  const scene = $(".explore__scene"), arches = $(".arches"), traits = $(".carte__traits"), couche = $(".carte__noeuds");
  const noyau = $(".noyau"), volets = [...arches.querySelectorAll(".volet")];
  const barre = $(".explore__barre"), fil = $(".fil"), commut = $(".commut"), retour = $(".explore__retour");
  const accroche = $(".explore__accroche"), textes = [...racine.querySelectorAll(".explore__texte [data-u]")];
  const fiche = $(".dossier"), annonce = $(".explore__annonce");
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  const etroitMQ = matchMedia("(max-width: 900px)");
  const dur = (ms) => (calme.matches ? 0 : ms);
  const COURBE = "cubic-bezier(0.45, 0, 0.2, 1)";
  const NS = "http://www.w3.org/2000/svg";
  const PI = Math.PI;
  const alea = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  const ease = (t) => t * t * (3 - 2 * t);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const largeur = () => scene.clientWidth;
  let clavier = false;
  addEventListener("keydown", () => { clavier = true; }, true);
  addEventListener("pointerdown", () => { clavier = false; }, true);

  const initial = +racine.dataset.u;
  let etat = { vue: racine.dataset.vue, u: initial, f: null, centre: initial };

  /* ---------- Géométrie des arches : orbite à trois positions (0°, +120°, −120°) ---------- */
  const dimChoix = () => {
    const w = largeur();
    const wc = etroitMQ.matches ? Math.min(w * 0.56, 250) : Math.min(w * 0.34, 430);
    const ph = (wc * 7) / 6;
    return { w, wc, ph, H: Math.round(ph + (etroitMQ.matches ? 110 : 150)), cy: ph / 2 + 4 };
  };
  const theta = (i, centre) => { const rel = (i - centre + 3) % 3; return rel === 0 ? 0 : rel === 1 ? 120 : -120; };
  const poseOrbite = (th, d) => {
    const r = (th * PI) / 180;
    return { x: d.w / 2 + 1.45 * d.wc * Math.sin(r), y: d.cy, z: -337 * (1 - Math.cos(r)), yaw: -th * 0.2 };
  };
  const chaine = (p) => `translate3d(${p.x}px, ${p.y}px, ${p.z}px) translate(-50%, -50%) rotateY(${p.yaw}deg)`;
  const poser = (el, p, { orbite = null, ms = 0 } = {}) => {
    const avant = el._pose;
    el._pose = p;
    el.style.transform = chaine(p);
    if (!ms || !avant) return;
    let kf;
    if (orbite) {
      kf = [];
      for (let s = 0; s <= 28; s++) kf.push({ transform: chaine(poseOrbite(orbite.de + (orbite.vers - orbite.de) * ease(s / 28), orbite.d)) });
    } else kf = [{ transform: chaine(avant) }, { transform: chaine(p) }];
    el.animate(kf, { duration: ms, easing: orbite ? "linear" : COURBE });
  };

  /* ---------- Textes de contexte, barre de position, annonces ---------- */
  const annoncer = (t) => { annonce.textContent = ""; setTimeout(() => { annonce.textContent = t; }, 50); };
  const majAccroche = () => {
    const t = U[etat.centre].accroche;
    if (accroche.textContent === t) return;
    if (!accroche.textContent) { accroche.textContent = t; return; }
    accroche.classList.add("est-change");
    setTimeout(() => { accroche.textContent = t; accroche.classList.remove("est-change"); }, dur(180));
  };
  const majTextes = () => textes.forEach((d) => { d.hidden = !(etat.vue === "carte" && +d.dataset.u === etat.u); });
  const bouton = (txt, cible) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = txt;
    b.addEventListener("click", () => aller(cible));
    return b;
  };
  const majBarre = () => {
    barre.hidden = etat.vue === "choix";
    if (etat.vue === "choix") return;
    const u = U[etat.u], f = etat.f !== null ? u.familles[etat.f] : null;
    const items = [["Les trois univers", { vue: "choix", u: etat.u }]];
    items.push([u.nom, etat.vue === "carte" ? null : { vue: "carte", u: etat.u }]);
    if (f) items.push([f.titre, etat.vue === "fiche" ? { vue: "focus", u: etat.u, f: etat.f } : null]);
    if (etat.vue === "fiche") items.push(["Fiche", null]);
    fil.replaceChildren(...items.map(([txt, cible]) => {
      const li = document.createElement("li");
      if (cible) li.append(bouton(txt, cible));
      else { const s = document.createElement("span"); s.textContent = txt; s.setAttribute("aria-current", "page"); li.append(s); }
      return li;
    }));
    const r = { carte: ["← Les trois univers", { vue: "choix", u: etat.u }], focus: [`← Les ${u.familles.length} familles`, { vue: "carte", u: etat.u }], fiche: ["← Retour à la carte", { vue: "focus", u: etat.u, f: etat.f }] }[etat.vue];
    retour.textContent = r[0];
    retour.onclick = () => aller(r[1]);
    commut.hidden = etat.vue === "fiche";
    commut.replaceChildren(...U.map((x, i) => {
      const b = bouton("", { vue: "carte", u: i });
      const pic = volets[i] && $(".picto", volets[i]);
      if (pic) { const c = pic.cloneNode(true); c.setAttribute("class", "picto commut__pic"); b.append(c); }
      const t = document.createElement("span"); t.textContent = x.nom; b.append(t);
      b.setAttribute("aria-pressed", String(i === etat.u));
      return b;
    }));
  };

  /* ---------- État « choix » ---------- */
  let verrou = false, zoneCourante = "c", zoneConsommee = "c", intention = 0;
  const placerChoix = (ms, depuis = null) => {
    const d = dimChoix();
    scene.style.height = `${d.H}px`;
    traits.style.opacity = 0;
    volets.forEach((v, i) => {
      v.classList.remove("est-cache", "est-mini", "est-choisi");
      v.tabIndex = 0;
      v.style.width = `${d.wc}px`;
      $(".volet__photo", v).style.height = `${d.ph}px`;
      const th = theta(i, etat.centre), p = poseOrbite(th, d);
      if (depuis !== null) {
        const th0 = theta(i, depuis);
        let dth = th - th0; if (dth > 180) dth -= 360; if (dth < -180) dth += 360;
        poser(v, p, { ms, orbite: { de: th0, vers: th0 + dth, d } });
      } else poser(v, p, { ms: i === etat.u ? ms : 0 });
      v.setAttribute("aria-current", String(i === etat.centre));
    });
    majAccroche();
  };
  const tourner = (i) => {
    if (i === etat.centre || verrou) return;
    clearTimeout(intention);
    const depuis = etat.centre;
    etat.centre = i; etat.u = i;
    verrou = true;
    placerChoix(dur(800), depuis);
    annoncer(`Univers ${U[i].nom}`);
    setTimeout(() => { verrou = false; evaluer(); }, dur(820));
  };
  const zoneDe = (e) => {
    const r = arches.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return null;
    const d = dimChoix();
    const x = e.clientX - r.left - d.w / 2;
    return Math.abs(x) < d.wc * 0.52 ? "c" : x < 0 ? "g" : "d";
  };
  const evaluer = () => {
    if (etat.vue !== "choix" || verrou || zoneCourante === "c" || zoneCourante === zoneConsommee) return;
    clearTimeout(intention);
    const z = zoneCourante;
    intention = setTimeout(() => {
      if (zoneCourante !== z || z === zoneConsommee || verrou || etat.vue !== "choix") return;
      zoneConsommee = z;
      tourner(volets.findIndex((_, i) => ((i - etat.centre + 3) % 3) === (z === "d" ? 1 : 2)));
    }, 140);
  };
  scene.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || etat.vue !== "choix") return;
    const z = zoneDe(e);
    if (z === null) return;
    if (z === "c") { zoneConsommee = "c"; clearTimeout(intention); }
    if (z !== zoneCourante) { zoneCourante = z; evaluer(); }
  });
  scene.addEventListener("pointerleave", () => { zoneCourante = "c"; clearTimeout(intention); });

  let glisse = false, depart = null;
  arches.addEventListener("dragstart", (e) => e.preventDefault());
  scene.addEventListener("pointerdown", (e) => { if (etat.vue === "choix") { depart = e.clientX; glisse = false; } });
  addEventListener("pointerup", (e) => {
    if (depart === null) return;
    const delta = e.clientX - depart;
    depart = null;
    if (Math.abs(delta) < 40 || etat.vue !== "choix") return;
    glisse = true;
    tourner((etat.centre + (delta < 0 ? 1 : 2)) % 3);
    setTimeout(() => { glisse = false; }, 60);
  });
  volets.forEach((v, i) => v.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (glisse) return;
    if (etat.vue === "choix") {
      const auClavier = e.detail === 0 && !e.pointerType;
      if (i !== etat.centre && !auClavier) { zoneConsommee = zoneCourante; tourner(i); return; }
      aller({ vue: "carte", u: i });
    } else if (etat.vue === "focus" && i === etat.u) aller({ vue: "carte", u: i });
  }));
  arches.addEventListener("keydown", (e) => {
    if (etat.vue !== "choix") return;
    const n = { ArrowRight: 1, ArrowLeft: 2 }[e.key];
    if (!n) return;
    e.preventDefault();
    const cible = (etat.centre + n) % 3;
    tourner(cible);
    volets[cible].focus({ preventScroll: true });
  });

  /* ---------- États « carte » et « focus » : dispositions ---------- */
  const bord = (cx, cy, r, x, y) => { const a = Math.atan2(y - cy, x - cx); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const disposition = () => {
    const w = largeur(), e = etroitMQ.matches, u = U[etat.u], fam = u.familles;
    const L = { noeuds: [], traits: [], noyau: null, med: null, H: 0 };
    if (etat.vue === "carte") {
      const N = fam.length;
      if (!e) {
        const H = Math.round(Math.min(720, Math.max(640, w * 0.54))), cx = w / 2, cy = H / 2, R = 88;
        L.H = H; L.med = { x: cx, y: 56, w: 76, h: 100, mode: "porte" }; L.coeur = { x: cx, y: cy, s: 150 }; L.descente = { de: [cx, 108], a: [cx, cy - 78] };
        const nd = Math.ceil(N / 2), ng = N - nd, rx = Math.min(w * 0.31, 400), ry = H * 0.4;
        fam.forEach((f, i) => {
          const droite = i < nd, k = droite ? i : i - nd, m = droite ? nd : ng, sgn = droite ? 1 : -1;
          const a = (m > 1 ? -54 + (108 * (droite ? k : m - 1 - k)) / (m - 1) : 0) * (PI / 180);
          const x = cx + sgn * rx * Math.cos(a) + (alea(i, 1) - 0.5) * 30, y = cy + ry * Math.sin(a) + (alea(i, 2) - 0.5) * 14;
          const lw = Math.min(250, droite ? w - x - 44 : x - 44);
          L.noeuds.push({ id: `f${i}`, kind: "famille", x, y, cote: droite ? "d" : "g", lw, texte: f.titre, i, publics: f.publics, delai: i * 70 });
          L.traits.push({ de: bord(cx, cy, R + 4, x, y), a: [x, y], delai: i * 70, mode: "h", i });
        });
      } else {
        const cx = w / 2, pas = 82, y0 = 278;
        L.H = y0 + (N - 1) * pas + 64; L.med = { x: cx, y: 36, w: 46, h: 62, mode: "porte" }; L.coeur = { x: cx, y: 140, s: 100 }; L.descente = { de: [cx, 69], a: [cx, 96] };
        fam.forEach((f, i) => {
          const x = 30, y = y0 + i * pas;
          L.noeuds.push({ id: `f${i}`, kind: "famille", x, y, cote: "d", lw: w - x - 14 - 18, texte: f.titre, i, publics: f.publics, delai: i * 60 });
          L.traits.push({ de: [cx, 232], a: [x, y], delai: i * 60, mode: "v", i });
        });
      }
    } else {
      const f = fam[etat.f], n = f.axes.length;
      if (!e) {
        const Hc = Math.round(Math.min(720, Math.max(640, w * 0.54))), H = Math.max(Hc, n * 78 + 120);
        const cx = Math.max(w * 0.33, 330), cy = H / 2, R = 95;
        L.H = H; L.med = { x: 46, y: 60, s: 60, mode: "coin" }; L.noyau = { x: cx, y: cy, s: 190, texte: f.titre };
        L.traits.push({ de: [46 + 34, 60 + 6], a: [cx, cy - R - 4], delai: 0, mode: "t", cls: "trait--parent", i: 99 });
        const autres = fam.map((x, i) => i).filter((i) => i !== etat.f), esp = Math.min(70, (H - 230) / Math.max(autres.length - 1, 1));
        autres.forEach((i, k) => L.noeuds.push({ id: `f${i}`, kind: "rail", x: 34, y: 170 + k * esp, cote: "d", lw: 150, texte: fam[i].titre, i, publics: fam[i].publics, delai: 0 }));
        L.noeuds.push({ id: `f${etat.f}`, kind: "cache", x: cx, y: cy, cote: "d", lw: 10, texte: f.titre, i: etat.f, publics: [], delai: 0 });
        const x0 = Math.max(cx + R + 80, w * 0.6), pas = (H - 130) / Math.max(n - 1, 1);
        f.axes.forEach((a, j) => {
          const x = x0 + w * 0.045 * Math.sin(j * 1.35 + 0.6), y = 65 + j * pas;
          L.noeuds.push({ id: `a${j}`, kind: "axe", x, y, cote: "d", lw: Math.min(380, w - x - 44), texte: a, i: j, publics: [], delai: 120 + j * 70 });
          L.traits.push({ de: bord(cx, cy, R + 4, x, y), a: [x, y], delai: 120 + j * 70, mode: "h", i: j });
        });
      } else {
        const cx = w / 2, cy = 190, pas = 92, y0 = 332;
        L.H = y0 + (n - 1) * pas + 70; L.med = { x: 40, y: 44, s: 54, mode: "coin" }; L.noyau = { x: cx, y: cy, s: 150, texte: f.titre };
        L.traits.push({ de: [40 + 30, 44 + 14], a: [cx, cy - 79], delai: 0, mode: "t", cls: "trait--parent", i: 99 });
        L.noeuds.push({ id: `f${etat.f}`, kind: "cache", x: cx, y: cy, cote: "d", lw: 10, texte: f.titre, i: etat.f, publics: [], delai: 0 });
        f.axes.forEach((a, j) => {
          const x = 30, y = y0 + j * pas;
          L.noeuds.push({ id: `a${j}`, kind: "axe", x, y, cote: "d", lw: w - x - 14 - 18, texte: a, i: j, publics: [], delai: 120 + j * 60 });
          L.traits.push({ de: [cx, cy + 75 + 2], a: [x, y], delai: 120 + j * 60, mode: "v", i: j });
        });
      }
    }
    return L;
  };
  const courbe = (t) => {
    const [sx, sy] = t.de, [ex, ey] = t.a, dx = ex - sx, dy = ey - sy, w = (alea(t.i, 3) - 0.5) * 26;
    if (t.mode === "t") return `M${sx.toFixed(1)} ${sy.toFixed(1)} C${(sx + dx * 0.75).toFixed(1)} ${sy.toFixed(1)} ${ex.toFixed(1)} ${(ey - dy * 0.6).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    if (t.mode === "v") return `M${sx.toFixed(1)} ${sy.toFixed(1)} C${(sx + dx * 0.1).toFixed(1)} ${(sy + dy * 0.55).toFixed(1)} ${ex} ${(ey - dy * 0.35 + w).toFixed(1)} ${ex} ${ey}`;
    return `M${sx.toFixed(1)} ${sy.toFixed(1)} C${(sx + dx * 0.55).toFixed(1)} ${(sy + dy * 0.08 + w).toFixed(1)} ${(ex - dx * 0.45).toFixed(1)} ${(ey - w * 0.4).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  /* ---------- Rendu des nœuds et des branches ---------- */
  const noeuds = new Map();
  const creer = () => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = '<span class="n__pt"></span><span class="n__lb"></span>';
    b.addEventListener("click", () => {
      if (b.dataset.kind === "axe") aller({ vue: "fiche", u: etat.u, f: etat.f, axe: +b.dataset.i });
      else if (b.dataset.kind === "famille" || b.dataset.kind === "rail") aller({ vue: "focus", u: etat.u, f: +b.dataset.i });
    });
    return b;
  };
  const rendre = (L, ms) => {
    const id = new Set(L.noeuds.map((n) => n.id));
    noeuds.forEach((el, k) => {
      if (id.has(k)) return;
      el.style.opacity = 0; el.style.pointerEvents = "none"; el.tabIndex = -1;
      noeuds.delete(k);
      if (ms) setTimeout(() => el.remove(), ms + 500); else el.remove();
    });
    const origine = L.noyau ? [L.noyau.x, L.noyau.y] : L.coeur ? [L.coeur.x, L.coeur.y] : [L.med.x, L.med.y];
    L.noeuds.forEach((n) => {
      let el = noeuds.get(n.id), neuf = false;
      if (!el) {
        el = creer(); noeuds.set(n.id, el); couche.append(el); neuf = true;
        el.style.transition = "none"; el.style.opacity = 0;
        el.style.transform = `translate(${origine[0]}px, ${origine[1]}px)`;
        void el.offsetWidth;
        el.style.transition = "";
      }
      el.className = `n n--${n.kind} n--${n.cote}`;
      el.dataset.kind = n.kind; el.dataset.i = n.i;
      el.dataset.publics = n.publics.join(" ");
      el.style.setProperty("--lw", `${Math.max(60, n.lw)}px`);
      $(".n__lb", el).textContent = n.texte;
      const cache = n.kind === "cache";
      el.tabIndex = cache ? -1 : 0;
      el.setAttribute("aria-hidden", cache ? "true" : "false");
      el.setAttribute("aria-label", n.kind === "axe" ? `Axe : ${n.texte}. Ouvrir la fiche.` : cache ? "" : `${n.texte}. Explorer cette famille.`);
      el.style.pointerEvents = "";
      el.style.transitionDelay = `${ms ? n.delai + (neuf ? (L.decal ? L.decal + 120 : 300) : 0) : 0}ms`;
      el.style.transform = `translate(${n.x}px, ${n.y}px)`;
      el.style.opacity = "";
    });
    if (L.noyau) {
      noyau.style.setProperty("--ns", `${L.noyau.s}px`);
      noyau.style.transform = `translate(${L.noyau.x}px, ${L.noyau.y}px) translate(-50%, -50%)`;
      noyau.innerHTML = `<span class="noyau__titre">${esc(L.noyau.texte)}</span><span class="noyau__fiche">Voir la fiche</span>`;
      noyau.tabIndex = 0; noyau.removeAttribute("aria-hidden");
      noyau.setAttribute("aria-label", `${L.noyau.texte}. Ouvrir la fiche détaillée.`);
      noyau.classList.add("est-visible");
    } else { noyau.classList.remove("est-visible"); noyau.tabIndex = -1; noyau.setAttribute("aria-hidden", "true"); }
    [...traits.children].forEach((p) => { if (!ms) { p.remove(); return; } p.style.transition = "opacity .25s"; p.style.opacity = 0; setTimeout(() => p.remove(), 260); });
    const w = largeur();
    traits.style.opacity = 1;
    traits.setAttribute("viewBox", `0 0 ${w} ${L.H}`); traits.setAttribute("width", w); traits.setAttribute("height", L.H);
    L.traits.forEach((t) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", courbe(t)); p.setAttribute("class", `trait ${t.cls || ""}`);
      traits.append(p);
      if (ms) {
        const len = p.getTotalLength();
        p.style.strokeDasharray = len;
        p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: ms * 0.9, delay: (L.decal ? L.decal + 120 : 300) + (t.delai || 0), fill: "backwards", easing: COURBE });
      }
    });
    if (L.descente) {
      const d = L.descente, p = document.createElementNS(NS, "path");
      p.setAttribute("d", `M${d.de[0]} ${d.de[1]} L${d.a[0]} ${d.a[1]}`); p.setAttribute("class", "trait trait--descente");
      traits.append(p);
      if (ms && L.decal) { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: ms * 0.55, delay: 120, fill: "backwards", easing: COURBE }); }
    }
    let c = couche.querySelector(".coeur");
    if (!L.coeur) { if (c) c.remove(); } else {
      if (!c || c.dataset.u !== String(etat.u) || (ms && L.decal)) {
        if (c) c.remove();
        c = document.createElement("div"); c.className = "coeur"; c.dataset.u = etat.u;
        const src = volets[etat.u].querySelector(".picto");
        c.append(src.cloneNode(true));
        const nom = document.createElement("span"); nom.className = "coeur__nom"; nom.textContent = U[etat.u].nom; c.append(nom);
        if (ms) { c.classList.add("anime"); c.style.setProperty("--delai", `${L.decal ? Math.round(L.decal * 0.78) : 0}ms`); }
        couche.prepend(c);
      }
      c.style.width = `${L.coeur.s}px`;
      c.style.transform = `translate(${L.coeur.x}px, ${L.coeur.y}px) translate(-50%, -50%)`;
    }
  };
  const placerMedaillon = (L, ms) => {
    scene.style.height = `${L.H}px`;
    volets.forEach((v, i) => {
      const choisi = i === etat.u;
      v.classList.toggle("est-cache", !choisi);
      v.classList.toggle("est-choisi", choisi);
      v.classList.toggle("est-mini", choisi && L.med.mode === "coin");
      v.classList.toggle("est-porte", choisi && L.med.mode === "porte");
      v.tabIndex = choisi && L.med.mode === "coin" ? 0 : -1;
      if (!choisi) return;
      v.style.width = `${L.med.w || L.med.s}px`;
      $(".volet__photo", v).style.height = `${L.med.h || L.med.s}px`;
      poser(v, { x: L.med.x, y: L.med.y, z: 0, yaw: 0 }, { ms });
      v.setAttribute("aria-current", "true");
    });
  };

  /* ---------- Fiche éditoriale ---------- */
  const liste = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const construireFiche = (axe = null) => {
    const u = U[etat.u], f = u.familles[etat.f];
    fiche.innerHTML = `<article class="dossier__in" aria-labelledby="fiche-titre">
  <p class="dossier__kicker">${esc(u.nom)}</p>
  <h3 id="fiche-titre" tabindex="-1">${esc(f.titre)}</h3>
  <div class="dossier__colonnes">
    <div class="dossier__gauche">
      ${f.presentation.map((t) => `<p>${esc(t)}</p>`).join("")}
      <p class="dossier__mesure"><strong>${esc(cat.mention.titre)}</strong> ${esc(cat.mention.texte)}</p>
      <p class="dossier__liens"><a class="lien" href="/contact/?sujet=${encodeURIComponent(`Formation : ${f.titre}`)}"><span>${esc(cat.bouton)}</span></a><a class="lien lien--discret" href="/formations/${u.slug}/${f.slug}/"><span>Page dédiée</span></a></p>
    </div>
    <div class="dossier__droite">
      <h4>Public</h4><p>${esc(f.publicsTexte)}</p>
      <h4>Objectifs pédagogiques</h4>${liste(f.objectifs)}
      <h4>Axes de formation modulables</h4><p class="dossier__note">${esc(cat.noteAxes)}</p>
      <ul class="dossier__axes">${f.axes.map((x, j) => `<li${axe === j ? ' class="est-axe"' : ""}>${esc(x)}</li>`).join("")}</ul>
    </div>
  </div>
</article>`;
  };
  const defiler = () => {
    const r = racine.getBoundingClientRect(), h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--h-entete")) || 84;
    if (r.top < h || r.top > innerHeight * 0.45) scrollTo({ top: scrollY + r.top - h - 12, behavior: calme.matches ? "auto" : "smooth" });
  };
  const montrerFiche = (axe) => {
    construireFiche(axe);
    scene.classList.add("est-masque");
    setTimeout(() => {
      if (etat.vue !== "fiche") return;
      scene.hidden = true; fiche.hidden = false;
      fiche.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: dur(500), easing: COURBE });
      defiler();
      if (clavier) $("#fiche-titre").focus({ preventScroll: true });
    }, dur(320));
  };

  /* ---------- Orchestration ---------- */
  const url = (s) => {
    const u = U[s.u];
    if (s.vue === "choix") return "/formations/";
    if (s.vue === "carte") return `/formations/${u.slug}/`;
    if (s.vue === "focus") return `/formations/${u.slug}/?famille=${u.familles[s.f].slug}`;
    return `/formations/${u.slug}/${u.familles[s.f].slug}/`;
  };
  const lire = (loc) => {
    const m = loc.pathname.match(/^\/formations\/([^/]+)\/(?:([^/]+)\/)?$/);
    if (!m) return { vue: "choix", u: etat.centre };
    const u = U.findIndex((x) => x.slug === m[1]);
    if (u < 0) return { vue: "choix", u: 0 };
    const slug = m[2] || new URLSearchParams(loc.search).get("famille");
    const f = slug ? U[u].familles.findIndex((x) => x.slug === slug) : -1;
    if (f < 0) return { vue: "carte", u };
    return { vue: m[2] ? "fiche" : "focus", u, f };
  };
  const phrase = () => {
    const u = U[etat.u];
    if (etat.vue === "choix") return `Les trois univers. ${u.nom} au centre.`;
    if (etat.vue === "carte") return `Univers ${u.nom} : ${u.familles.length} familles de formations.`;
    if (etat.vue === "focus") return `${u.familles[etat.f].titre} : ${u.familles[etat.f].axes.length} axes de formation.`;
    return `Fiche : ${u.familles[etat.f].titre}.`;
  };
  const aller = (c, { pousser = true, anime = true } = {}) => {
    const avant = etat;
    if (c.vue === etat.vue && c.u === etat.u && (c.f ?? null) === etat.f && c.vue !== "fiche") return;
    etat = { vue: c.vue, u: c.u, f: c.vue === "focus" || c.vue === "fiche" ? c.f : null, centre: c.u };
    if (pousser) history.pushState({ vue: etat.vue, u: etat.u, f: etat.f }, "", url(etat));
    appliquer(avant, anime, c.axe ?? null);
    annoncer(phrase());
  };
  const appliquer = (avant, anime, axe) => {
    const ms = anime ? dur(760) : 0;
    racine.dataset.vue = etat.vue; racine.dataset.u = etat.u;
    majBarre(); majTextes();
    if (etat.vue === "fiche") { montrerFiche(axe); return; }
    if (avant.vue === "fiche") { fiche.hidden = true; scene.hidden = false; void scene.offsetWidth; scene.classList.remove("est-masque"); defiler(); }
    if (etat.vue === "choix") {
      placerChoix(ms, avant.vue === "choix" && avant.centre !== etat.centre ? avant.centre : null);
      noeuds.forEach((el) => { el.style.opacity = 0; el.style.pointerEvents = "none"; el.tabIndex = -1; if (ms) setTimeout(() => el.remove(), ms + 300); else el.remove(); });
      noeuds.clear();
      noyau.classList.remove("est-visible"); noyau.tabIndex = -1;
      couche.querySelector(".coeur")?.remove();
      [...traits.children].forEach((p) => p.remove());
      if (clavier) volets[etat.centre].focus({ preventScroll: true });
    } else {
      if (avant.u !== etat.u && avant.vue !== "choix") { noeuds.forEach((el) => el.remove()); noeuds.clear(); }
      const L = disposition();
      L.decal = avant.vue === "choix" && ms ? ms * 0.8 : 0;
      placerMedaillon(L, ms);
      rendre(L, ms);
      if (clavier) setTimeout(() => { const cible = etat.vue === "carte" ? $(".n--famille") : $(".noyau.est-visible") || $(".n--axe"); cible?.focus({ preventScroll: true }); }, ms + 400);
    }
    if (avant.vue === "choix" && etat.vue !== "choix") defiler();
  };

  noyau.addEventListener("click", () => { if (etat.vue === "focus") aller({ vue: "fiche", u: etat.u, f: etat.f }); });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || etat.vue === "choix") return;
    aller({ carte: { vue: "choix", u: etat.u }, focus: { vue: "carte", u: etat.u }, fiche: { vue: "focus", u: etat.u, f: etat.f } }[etat.vue]);
  });
  addEventListener("popstate", (e) => aller(e.state && e.state.vue ? e.state : lire(location), { pousser: false }));

  // Orientation par public : met en avant les familles concernées sans rien masquer
  const entrees = document.querySelectorAll("[data-public]");
  entrees.forEach((a) => a.addEventListener("click", () => {
    const v = a.getAttribute("aria-pressed") === "true" ? "" : a.dataset.public;
    entrees.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.public === v)));
    if (v) racine.dataset.public = v; else delete racine.dataset.public;
    if (v) { if (etat.vue !== "carte") aller({ vue: "carte", u: etat.u }); else defiler(); }
  }));

  /* ---------- Démarrage et redimensionnement ---------- */
  const demarrer = () => {
    racine.classList.add("est-pret");
    const dep = lire(location);
    const cible = dep.vue === "choix" || dep.vue === "fiche" ? { vue: racine.dataset.vue, u: initial } : dep;
    history.replaceState({ vue: cible.vue, u: cible.u, f: cible.f ?? null }, "");
    etat = { vue: cible.vue, u: cible.u, f: cible.f ?? null, centre: cible.u };
    appliquer({ vue: "choix", u: etat.u, f: null, centre: etat.u }, false, null);
    annoncer(phrase());
  };
  let largeurPrec = largeur(), minuterie = 0;
  const relayer = () => { if (etat.vue !== "fiche") appliquer({ ...etat }, false, null); };
  new ResizeObserver(() => {
    clearTimeout(minuterie);
    minuterie = setTimeout(() => { const w = largeur(); if (w !== largeurPrec) { largeurPrec = w; relayer(); } }, 120);
  }).observe(scene);
  etroitMQ.addEventListener?.("change", relayer);
  demarrer();
})();
