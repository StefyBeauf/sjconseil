const bouton = document.querySelector("[data-nav-bouton]");
const menu = document.querySelector("[data-nav]");

function fermerMenu() {
  if (!bouton || !menu) return;
  menu.classList.remove("est-ouvert");
  bouton.setAttribute("aria-expanded", "false");
}

if (bouton && menu) {
  bouton.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("est-ouvert");
    bouton.setAttribute("aria-expanded", String(ouvert));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("est-ouvert")) {
      fermerMenu();
      bouton.focus();
    }
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fermerMenu));
}

// La page Contact reprend la demande venue d'une fiche dans l'objet du message.
const sujet = new URLSearchParams(location.search).get("sujet");
const courriel = document.querySelector("a[data-mail]");
if (sujet && courriel) courriel.href = `mailto:${courriel.dataset.mail}?subject=${encodeURIComponent(sujet.slice(0, 150))}`;

const anciennesAncres = {
  "#formation-rh": "/formations/",
  "#cooperation-ia": "/formations/",
  "#the-dark-lab": "/the-dark-lab/",
  "#terrain": "/references/",
  "#apropos": "/a-propos/",
};
if (location.pathname === "/" && anciennesAncres[location.hash]) {
  location.replace(anciennesAncres[location.hash]);
}

// Retour navigateur : une page restaurée depuis la mémoire rejoue l'ouverture de The Dark Lab.
window.addEventListener("pageshow", (e) => {
  const h = document.documentElement;
  if (!e.persisted || location.pathname !== "/the-dark-lab/" || typeof CSSPropertyRule === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  h.classList.remove("ouverture");
  void h.offsetWidth;
  h.classList.add("ouverture");
});
