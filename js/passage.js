// Transition signature : depuis l'accueil, l'arc choisi dans le halo se déploie jusqu'à remplir l'écran.
(() => {
  const hero = document.querySelector(".hero-accueil");
  if (!hero) return;
  // Contours des deux arcs, relevés sur le visuel d'accueil (1672 × 941).
  const ARCS = {
    lab: [[800,188],[870,192],[930,210],[880,300],[820,405],[760,540],[700,640],[660,760],[630,860],[610,941],[375,941],[390,840],[420,750],[390,680],[370,590],[390,470],[450,370],[540,270],[650,210],[730,192]],
    rh: [[1285,125],[1420,145],[1540,210],[1640,310],[1672,400],[1672,700],[1500,820],[1300,930],[1050,941],[960,850],[880,720],[800,600],[740,560],[800,450],[860,360],[940,270],[1020,210],[1110,160],[1190,132],[1240,126]],
  };
  const L = 1672, H = 941;

  // Position réelle de l'arc à l'écran, d'après le cadrage du fond.
  const placer = (points) => {
    const r = hero.getBoundingClientRect();
    const s = getComputedStyle(hero);
    // Le visuel est la dernière couche du fond ; son décalage peut être donné en pixels.
    const [px, py] = s.backgroundPosition.split(",").at(-1).trim().split(" ");
    const t = s.backgroundSize.split(",").at(-1).trim().split(" ");
    const e = t[0] === "cover" ? Math.max(r.width / L, r.height / H)
      : t[0] === "auto" ? (r.height * parseFloat(t[1])) / 100 / H
      : (r.width * parseFloat(t[0])) / 100 / L;
    const caler = (v, libre) => (v.endsWith("px") ? parseFloat(v) : libre * (v === "center" ? 0.5 : parseFloat(v) / 100));
    return points.map(([x, y]) => [r.left + caler(px, r.width - L * e) + x * e, r.top + caler(py, r.height - H * e) + y * e]);
  };
  const polygone = (p) => `polygon(${p.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;


  // Thème global : l'univers regardé donne son atmosphère à toute la page, et la garde quand le curseur s'en va.
  const corps = document.body;
  const portes = [...document.querySelectorAll("[data-passage]")];
  const regler = (u) => {
    if (u) { hero.dataset.halo = u; corps.dataset.theme = u; }
    else { delete hero.dataset.halo; corps.dataset.theme = "rh"; }
  };

  // Toute la surface de chaque arc réagit, pas seulement le texte : on reconnaît l'arc sous le curseur.
  const dedans = (x, y, p) => {
    let in_ = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) in_ = !in_;
    }
    return in_;
  };
  const centre = (p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
  const zone = (x, y) => {
    const lab = placer(ARCS.lab), rh = placer(ARCS.rh);
    if (dedans(x, y, lab)) return { u: "lab", sur: true };
    if (dedans(x, y, rh)) return { u: "rh", sur: true };
    const [lx, ly] = centre(lab), [rx, ry] = centre(rh);
    return { u: Math.hypot(x - lx, y - ly) <= Math.hypot(x - rx, y - ry) ? "lab" : "rh", sur: false };
  };
  let attente = false;
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || attente) return;
    const { clientX: x, clientY: y } = e;
    attente = true;
    requestAnimationFrame(() => {
      attente = false;
      const z = zone(x, y);
      if (corps.dataset.theme !== z.u || hero.dataset.halo !== z.u) regler(z.u);
      if (z.sur) hero.dataset.zone = z.u; else delete hero.dataset.zone;
    });
  });
  hero.addEventListener("pointerleave", () => { delete hero.dataset.zone; });
  // Un clic sur la surface d'un arc ouvre l'univers correspondant.
  hero.addEventListener("click", (e) => {
    if (e.target.closest("a, button") || e.button !== 0) return;
    const z = zone(e.clientX, e.clientY);
    if (z.sur) hero.querySelector(`[data-passage="${z.u}"]`)?.click();
  });

  portes.forEach((p) => {
    const u = p.dataset.passage;
    p.addEventListener("focus", () => regler(u));
    p.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") regler(u); });
  });
  // Au toucher, la porte la plus proche du centre de l'écran donne son thème pendant le défilement.
  if (matchMedia("(hover: none)").matches) {
    let image = false;
    addEventListener("scroll", () => {
      if (image) return;
      image = true;
      requestAnimationFrame(() => {
        image = false;
        const r = hero.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const c = innerHeight * 0.38;
        const ecart = (p) => { const q = p.getBoundingClientRect(); return c < q.top ? q.top - c : c > q.bottom ? c - q.bottom : 0; };
        const proche = portes.reduce((m, p) => (ecart(p) < ecart(m) ? p : m));
        if (corps.dataset.theme !== proche.dataset.passage) regler(proche.dataset.passage);
      });
    }, { passive: true });
  }
  window.addEventListener("pageshow", () => regler(null));

  let enCours;
  const nettoyer = () => {
    clearTimeout(enCours);
    document.querySelectorAll(".passage").forEach((v) => v.remove());
    document.body.classList.remove("passe-lab", "passe-rh");
  };
  window.addEventListener("pageshow", nettoyer);

  document.querySelectorAll("[data-passage]").forEach((porte) => porte.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate || !CSS.supports("clip-path", "polygon(0 0, 1px 0, 1px 1px)")) return;
    e.preventDefault();
    nettoyer();
    const univers = porte.dataset.passage;
    const simple = innerWidth < 700 || (navigator.deviceMemory || 8) <= 4;
    const duree = simple ? 450 : 750;
    let images;
    if (simple) {
      const c = porte.getBoundingClientRect();
      const x = c.left + c.width / 2, y = c.top + c.height / 2;
      images = [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)` }];
    } else {
      const depart = placer(ARCS[univers]);
      const cx = depart.reduce((a, p) => a + p[0], 0) / depart.length;
      const cy = depart.reduce((a, p) => a + p[1], 0) / depart.length;
      const loin = 1.4 * Math.hypot(innerWidth, innerHeight);
      const arrivee = depart.map(([x, y]) => { const d = Math.hypot(x - cx, y - cy) || 1; return [cx + ((x - cx) / d) * loin, cy + ((y - cy) / d) * loin]; });
      images = [{ clipPath: polygone(depart), opacity: 0 }, { clipPath: polygone(depart), opacity: 1, offset: 0.18 }, { clipPath: polygone(arrivee), opacity: 1 }];
    }
    const voile = document.createElement("div");
    voile.className = `passage passage--${univers}`;
    voile.setAttribute("aria-hidden", "true");
    document.body.appendChild(voile);
    voile.animate(images, { duration: duree, easing: "cubic-bezier(0.55, 0.05, 0.25, 1)", fill: "forwards" });
    document.body.classList.add(`passe-${univers}`);
    const url = new URL(porte.href);
    try { sessionStorage.setItem("passage", JSON.stringify({ univers, vers: url.pathname, t: Date.now() })); } catch {}
    enCours = setTimeout(() => location.assign(url), duree);
  }));
})();
