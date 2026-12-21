// Page Recrutement, carrières & formation : trois arches, une carte mentale par univers, des fiches qui s'ouvrent au clic.
(() => {
  const liste = document.querySelector(".volets");
  if (!liste) return;
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const etroit = matchMedia("(max-width: 900px)");
  const volets = [...liste.querySelectorAll(".volet")];
  const NS = "http://www.w3.org/2000/svg";

  // ---------- Carte mentale : les branches partent du noyau en courbes fines ----------
  const tracer = (cm) => {
    const svg = cm.querySelector(".cm__traits");
    if (!svg || cm.closest("[hidden]")) return;
    if (etroit.matches) { svg.replaceChildren(); return; }
    const R = cm.getBoundingClientRect();
    const n = cm.querySelector(".cm__noyau").getBoundingClientRect();
    if (!R.width || !n.width) return;
    const cx = n.left - R.left + n.width / 2, cy = n.top - R.top + n.height / 2, r = n.width / 2;
    svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    svg.setAttribute("width", R.width);
    svg.setAttribute("height", R.height);
    svg.replaceChildren(...[...cm.querySelectorAll(".cm__noeud")].map((noeud) => {
      const d = noeud.querySelector(".cm__point").getBoundingClientRect();
      const px = d.left - R.left + d.width / 2, py = d.top - R.top + d.height / 2;
      const droite = px > cx;
      const t = Math.max(-1, Math.min(1, (py - cy) / (R.height / 2))) * 0.8;
      const sx = cx + (droite ? 1 : -1) * r * Math.cos(t), sy = cy + r * Math.sin(t);
      const dx = px - sx;
      const chemin = document.createElementNS(NS, "path");
      chemin.setAttribute("d", `M${sx.toFixed(1)} ${sy.toFixed(1)} C${(sx + dx * 0.55).toFixed(1)} ${sy.toFixed(1)} ${(px - dx * 0.45).toFixed(1)} ${py.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`);
      if (noeud.querySelector("[aria-expanded='true']")) chemin.setAttribute("class", "est-actif");
      return chemin;
    }));
  };
  const toutTracer = () => document.querySelectorAll(".panneau:not([hidden]) .cm").forEach(tracer);
  if ("ResizeObserver" in window) { const o = new ResizeObserver(toutTracer); document.querySelectorAll(".cm").forEach((c) => o.observe(c)); }
  document.fonts?.ready.then(toutTracer);
  etroit.addEventListener?.("change", toutTracer);

  // ---------- Fiches : une seule ouverte par univers ----------
  const fermer = (cm) => {
    const panneau = cm.closest(".panneau");
    panneau.querySelectorAll("[aria-expanded='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
    panneau.querySelectorAll(".cm__fiche").forEach((f) => { f.hidden = true; });
    cm.classList.remove("a-selection");
    cm.querySelectorAll(".cm__noeud.est-actif").forEach((n) => n.classList.remove("est-actif"));
    tracer(cm);
  };
  const ouvrir = (bouton) => {
    const panneau = bouton.closest(".panneau");
    const cm = panneau.querySelector(".cm");
    const fiche = document.getElementById(bouton.getAttribute("aria-controls"));
    const dejaOuverte = bouton.getAttribute("aria-expanded") === "true";
    fermer(cm);
    if (dejaOuverte) return;
    bouton.setAttribute("aria-expanded", "true");
    const noeud = bouton.closest(".cm__noeud");
    if (noeud) noeud.classList.add("est-actif");
    cm.classList.add("a-selection");
    // Sur écran étroit, la fiche s'ouvre sous la branche choisie ; sinon sous la carte.
    const cible = etroit.matches && noeud ? noeud : panneau.querySelector(".cm__fiches");
    if (fiche.parentNode !== cible) cible.append(fiche);
    fiche.hidden = false;
    tracer(cm);
    fiche.scrollIntoView({ block: "nearest", behavior: calme ? "auto" : "smooth" });
  };
  const carto = document.querySelector(".carto");
  carto.addEventListener("click", (e) => {
    const b = e.target.closest(".cm__bouton, .cm__noyau");
    if (b) ouvrir(b);
  });
  carto.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const ouvert = document.querySelector(".panneau:not([hidden]) [aria-expanded='true']");
    if (!ouvert) return;
    fermer(ouvert.closest(".panneau").querySelector(".cm"));
    ouvert.focus();
  });

  // ---------- Arches : clic, flèches ou glissement ; chaque univers garde sa propre adresse ----------
  const choisir = (n, { memoriser = true, focus = false } = {}) => {
    volets.forEach((v, i) => {
      const actif = i === n;
      v.setAttribute("aria-selected", String(actif));
      v.tabIndex = actif ? 0 : -1;
      v.dataset.pos = String((i - n + 3) % 3);
      document.getElementById(v.getAttribute("aria-controls")).hidden = !actif;
    });
    if (focus) volets[n].focus({ preventScroll: true });
    if (memoriser && volets[n].pathname !== location.pathname) history.pushState({ volet: n }, "", volets[n].pathname);
    requestAnimationFrame(toutTracer);
  };
  const actuel = () => volets.findIndex((v) => v.getAttribute("aria-selected") === "true");
  let glisse = false;
  volets.forEach((v, i) => v.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (!glisse) choisir(i);
  }));
  liste.addEventListener("keydown", (e) => {
    const n = { ArrowLeft: actuel() + 2, ArrowRight: actuel() + 1, Home: 0, End: 2 }[e.key];
    if (e.key === " ") { e.preventDefault(); return; }
    if (n === undefined) return;
    e.preventDefault();
    choisir(n % 3, { focus: true });
  });
  let depart = null;
  liste.addEventListener("dragstart", (e) => e.preventDefault());
  liste.addEventListener("pointerdown", (e) => { depart = e.clientX; glisse = false; });
  window.addEventListener("pointerup", (e) => {
    if (depart === null) return;
    const delta = e.clientX - depart;
    depart = null;
    if (Math.abs(delta) < 40) return;
    glisse = true;
    choisir((actuel() + (delta < 0 ? 1 : 2)) % 3);
    setTimeout(() => { glisse = false; }, 50);
  });
  const initial = actuel();
  window.addEventListener("popstate", () => {
    const n = volets.findIndex((v) => v.pathname === location.pathname);
    choisir(n < 0 ? (location.pathname === "/formations/" ? 0 : initial) : n, { memoriser: false });
  });

  // ---------- Orientation par public : met en avant les branches concernées, sans rien masquer ----------
  const entrees = document.querySelectorAll("[data-public]");
  entrees.forEach((a) => a.addEventListener("click", () => {
    const v = a.getAttribute("aria-pressed") === "true" ? "" : a.dataset.public;
    entrees.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.public === v)));
    if (v) carto.dataset.public = v; else delete carto.dataset.public;
    if (v) carto.scrollIntoView({ block: "start", behavior: calme ? "auto" : "smooth" });
  }));

  requestAnimationFrame(toutTracer);
})();
