(() => {
  const sec = document.querySelector(".reseau");
  if (!sec) return;
  const scene = sec.querySelector(".reseau__scene"), svg = scene.querySelector(".reseau__traits"), centre = scene.querySelector(".reseau__centre");
  const experts = [...scene.querySelectorAll(".expert")], fiches = [...sec.querySelectorAll(".fiche-expert")];
  const NS = "http://www.w3.org/2000/svg", n = experts.length;
  const etroitMQ = matchMedia("(max-width: 700px)"), calmeMQ = matchMedia("(prefers-reduced-motion: reduce)");
  sec.classList.add("js");

  const MISES = {
    large: {
      1: { h: 420, c: [38, 48], e: [[66, 48]] },
      2: { h: 480, c: [50, 50], e: [[22, 50], [78, 50]] },
      3: { h: 580, c: [50, 46], e: [[20, 30], [80, 30], [50, 82]] },
      4: { h: 620, c: [50, 50], e: [[20, 26], [80, 26], [20, 76], [80, 76]] },
    },
    etroit: {
      1: { h: 470, c: [50, 19], e: [[50, 68]] },
      2: { h: 470, c: [50, 19], e: [[27, 68], [73, 68]] },
      3: { h: 720, c: [50, 12], e: [[27, 42], [73, 42], [50, 79]] },
      4: { h: 720, c: [50, 12], e: [[27, 42], [73, 42], [27, 79], [73, 79]] },
    },
  };
  const placer = () => {
    const m = MISES[etroitMQ.matches ? "etroit" : "large"][Math.min(n, 4)];
    scene.style.height = `${m.h}px`;
    centre.style.left = `${m.c[0]}%`; centre.style.top = `${m.c[1]}%`;
    experts.forEach((el, i) => { const p = m.e[i] || m.e[m.e.length - 1]; el.style.left = `${p[0]}%`; el.style.top = `${p[1]}%`; });
  };

  const bases = [], vifs = [];
  experts.forEach((_, i) => {
    ["base", "vif"].forEach((cl) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("class", cl); p.setAttribute("pathLength", "1");
      if (cl === "base") { p.style.setProperty("--d", `${0.35 + i * 0.18}s`); bases.push(p); } else vifs.push(p);
      svg.append(p);
    });
  });
  const tracer = () => {
    const sr = scene.getBoundingClientRect(), cr = centre.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
    const cx = cr.left + cr.width / 2 - sr.left, cy = cr.top + cr.height / 2 - sr.top, rc = cr.width / 2 + 6;
    experts.forEach((el, i) => {
      const a = el.querySelector(".expert__arche").getBoundingClientRect();
      const ex = a.left + a.width / 2 - sr.left, ey = a.top + a.height / 2 - sr.top, dx = ex - cx, dy = ey - cy, d = Math.hypot(dx, dy) || 1;
      const ux = dx / d, uy = dy / d, k = Math.min(a.width / 2 / (Math.abs(dx) || 1e-6), a.height / 2 / (Math.abs(dy) || 1e-6), 1);
      const sx = cx + ux * rc, sy = cy + uy * rc, tx = ex - dx * k - ux * 9, ty = ey - dy * k - uy * 9;
      const mx = (sx + tx) / 2 - uy * d * 0.08 * (i % 2 ? 1 : -1), my = (sy + ty) / 2 + ux * d * 0.08 * (i % 2 ? 1 : -1);
      const dd = `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      bases[i].setAttribute("d", dd); vifs[i].setAttribute("d", dd);
    });
  };
  const suivre = (ms) => {
    if (calmeMQ.matches) { tracer(); return; }
    const t0 = performance.now();
    const pas = () => { tracer(); if (performance.now() - t0 < ms) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  };

  let choisi = -1, survol = -1;
  const majVifs = () => vifs.forEach((p, i) => p.classList.toggle("actif", i === choisi || i === survol));
  const choisir = (i, { focus = false } = {}) => {
    choisi = i;
    if (i >= 0) sec.dataset.choix = i; else delete sec.dataset.choix;
    experts.forEach((el, j) => {
      el.classList.toggle("est-choisi", j === i);
      el.setAttribute("aria-expanded", String(j === i));
      let dx = 0, dy = 0;
      if (i >= 0 && j !== i) {
        const a = experts[i].getBoundingClientRect(), b = el.getBoundingClientRect(), vx = b.left - a.left, vy = b.top - a.top, d = Math.hypot(vx, vy) || 1;
        dx = (vx / d) * 16; dy = (vy / d) * 16;
      }
      el.style.setProperty("--dx", `${dx}px`); el.style.setProperty("--dy", `${dy}px`);
    });
    fiches.forEach((f, j) => f.classList.toggle("ouverte", j === i));
    majVifs(); suivre(900);
    if (i >= 0) setTimeout(() => {
      const r = fiches[i].getBoundingClientRect();
      if (r.top > innerHeight * 0.55) scrollBy({ top: r.top - innerHeight * 0.3, behavior: calmeMQ.matches ? "auto" : "smooth" });
    }, 160);
    if (focus && i < 0) experts[0]?.focus({ preventScroll: true });
  };
  experts.forEach((el, i) => {
    el.addEventListener("click", () => choisir(choisi === i ? -1 : i));
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { survol = i; majVifs(); suivre(700); } });
    el.addEventListener("pointerleave", () => { survol = -1; majVifs(); suivre(700); });
    el.addEventListener("focus", () => { survol = i; majVifs(); suivre(700); });
    el.addEventListener("blur", () => { survol = -1; majVifs(); suivre(700); });
  });
  sec.querySelectorAll(".fiche-expert__fermer").forEach((b, i) => b.addEventListener("click", () => { choisir(-1); experts[i].focus({ preventScroll: true }); }));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && choisi >= 0 && sec.contains(document.activeElement)) { const i = choisi; choisir(-1); experts[i].focus({ preventScroll: true }); } });

  placer(); tracer();
  new ResizeObserver(() => { placer(); tracer(); }).observe(scene);
  const montrer = () => { sec.classList.add("est-visible"); suivre(1200); };
  if (calmeMQ.matches || !("IntersectionObserver" in window)) montrer();
  else new IntersectionObserver((es, o) => { if (es.some((x) => x.isIntersecting)) { montrer(); o.disconnect(); } }, { threshold: 0.25 }).observe(scene);
})();
