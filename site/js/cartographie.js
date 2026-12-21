// Cartographie à trois volets : clic, flèches ou glissement ; chaque univers garde sa propre adresse.
(() => {
  const liste = document.querySelector(".volets");
  if (!liste) return;
  const volets = [...liste.querySelectorAll(".volet")];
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
    choisir(n < 0 ? (location.pathname === "/formations/" ? 1 : initial) : n, { memoriser: false });
  });
})();

// Branches : un clic distingue l'expertise et affiche son objectif ; les autres restent accessibles. Orientation par public sans masquage.
(() => {
  const carto = document.querySelector(".carto");
  if (!carto) return;
  carto.addEventListener("click", (e) => {
    const b = e.target.closest(".branche__bouton");
    if (!b) return;
    const liste = b.closest(".familles-liste");
    liste.querySelectorAll(".branche__bouton").forEach((x) => {
      const ouvert = x === b && x.getAttribute("aria-expanded") !== "true";
      x.setAttribute("aria-expanded", String(ouvert));
      document.getElementById(x.getAttribute("aria-controls")).hidden = !ouvert;
      x.closest(".branche").classList.toggle("branche--active", ouvert);
    });
    liste.classList.toggle("a-selection", !!liste.querySelector('[aria-expanded="true"]'));
  });
  const entrees = document.querySelectorAll("[data-public]");
  entrees.forEach((a) => a.addEventListener("click", () => {
    const v = a.getAttribute("aria-pressed") === "true" ? "" : a.dataset.public;
    entrees.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.public === v)));
    if (v) carto.dataset.public = v; else delete carto.dataset.public;
  }));
})();
