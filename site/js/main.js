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

document.querySelectorAll("[data-famille-bouton]").forEach((b) => {
  const liste = document.getElementById(b.getAttribute("aria-controls"));
  if (!liste) return;
  liste.hidden = true;
  b.addEventListener("click", () => {
    const ouvert = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", String(!ouvert));
    liste.hidden = ouvert;
    b.textContent = ouvert ? b.dataset.texteOuvrir : b.dataset.texteFermer;
  });
});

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
