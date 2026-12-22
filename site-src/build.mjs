// Génère les pages du dossier site/ à partir des fichiers de site-src/data/.
// Utilisation : node site-src/build.mjs   (aucune dépendance à installer)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const lire = (f) => JSON.parse(readFileSync(join(racine, "site-src", "data", f), "utf8"));
const site = lire("site.json");
const lab = lire("experiences.json");
const rh = lire("formations.json");
const pg = lire("pages.json");
const CHEMINS = [];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const court = (t, max = 158) => {
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const phrase = cut.lastIndexOf(". ");
  if (phrase > 70) return cut.slice(0, phrase + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
};
const mail = (sujet) => `mailto:${site.email}?subject=${encodeURIComponent(sujet)}`;

const ICONES = {
  fleche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
};
const FLECHE = `<span class="fleche">${ICONES.fleche}</span>`;
// Typographie française : espaces insécables, et **texte** devient un accent.
const typo = (t) => esc(t)
  .replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (h\b|heures\b)/g, "$1\u00a0$2")
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const exterieur = ' target="_blank" rel="noopener"';
const bouton = (texte, lien, classe = "", attrs = "") => `<a class="bouton${classe}" href="${esc(lien)}"${attrs}>${typo(texte)} ${FLECHE}</a>`;
const lien = (texte, url, attrs = "") => `<a class="lien" href="${esc(url)}"${attrs}><span>${typo(texte)}</span> ${FLECHE}</a>`;
const contact = (sujet) => `/contact/?sujet=${encodeURIComponent(sujet)}`;
const images = lire("images.json");

const VIDE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const jeu = (nom, info, ext) => info.largeurs.map((l) => `/assets/accueil/${nom}-${l}.${ext} ${l}w`).join(", ");
function visuel(nom, info, alt, tailles, { prioritaire = false, classe = "" } = {}) {
  const repli = `/assets/accueil/${nom}-${info.largeurs.at(-1)}.webp`;
  return `<picture><source type="image/avif" srcset="${jeu(nom, info, "avif")}" sizes="${tailles}"><img${classe ? ` class="${classe}"` : ""} src="${repli}" srcset="${jeu(nom, info, "webp")}" sizes="${tailles}" width="${info.l}" height="${info.h}" alt="${esc(alt)}" decoding="async"${prioritaire ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>`;
}
// Image chargée par script quand elle approche de l'écran (carrousel de l'accueil).
function differee(nom, info, alt, tailles) {
  const repli = `/assets/accueil/${nom}-${info.largeurs[0]}.webp`;
  const commun = `sizes="${tailles}" width="${info.l}" height="${info.h}" alt="${esc(alt)}" decoding="async"`;
  return `<picture class="differe"><source type="image/avif" data-srcset="${jeu(nom, info, "avif")}" sizes="${tailles}"><img src="${VIDE}" data-src="${repli}" data-srcset="${jeu(nom, info, "webp")}" ${commun}></picture><noscript><span class="sans-script"><img src="${repli}" srcset="${jeu(nom, info, "webp")}" ${commun}></span></noscript>`;
}

const ORGANISATION = {
  "@context": "https://schema.org", "@type": "Organization", name: site.nom, url: `${site.domaine}/`,
  email: site.email, foundingDate: "2019", founder: { "@type": "Person", name: site.nomFondatrice }, sameAs: [site.linkedin],
};
const cours = (nom, description, chemin) => ({
  "@context": "https://schema.org", "@type": "Course", name: nom, description, url: `${site.domaine}${chemin}`,
  provider: { "@type": "Organization", name: site.nom, sameAs: `${site.domaine}/` },
});

/* ---------- Composants partagés ---------- */
const NAV = [["Accueil", "/", "accueil"], ["The Dark Lab", "/the-dark-lab/", "lab"], ["Recrutement, carrières & formation", "/formations/", "rh"], ["Références", "/references/", "references"], ["À propos", "/a-propos/", "apropos"]];

function entete(theme, courant) {
  const logo = theme === "noir" ? "logo-sjconseil-blanc.png" : "logo-sjconseil-noir.png";
  const li = ([t, h, id], classe = "") => `        <li${classe}><a href="${h}"${id === courant ? ' aria-current="page"' : ""}>${esc(t)}</a></li>`;
  return `<a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="entete">
  <div class="entete__in">
    <a class="logo" href="/"><img src="/assets/${logo}" alt="SJ Conseil, accueil" width="261" height="135">${courant === "accueil" && theme !== "noir" ? `<img class="logo__clair" src="/assets/logo-sjconseil-blanc.png" alt="" width="261" height="135">` : ""}</a>
    <nav class="nav-principale" id="menu" data-nav aria-label="Navigation principale">
      <ul>
${NAV.map((x) => li(x)).join("\n")}
${li(["Me contacter", "/contact/", "contact"], ' class="nav-contact"')}
      </ul>
    </nav>
    <a class="btn btn--noir" href="/contact/">Me contacter ${ICONES.fleche}</a>
    <button class="nav-bouton" type="button" data-nav-bouton aria-expanded="false" aria-controls="menu">Menu</button>
  </div>
</header>`;
}

function pied(theme) {
  const a = (t, h, attrs = "") => `<li><a href="${esc(h)}"${attrs}>${esc(t)}</a></li>`;
  return `<footer class="colophon">
  <div class="large colophon__grille">
    <div class="colophon__marque">
      <img src="/assets/logo-sjconseil-blanc.png" alt="SJ Conseil" width="261" height="135" loading="lazy">
      <p>Organisme de formation · Recrutement, carrières & formation · The Dark Lab</p>
    </div>
    <nav aria-labelledby="p-plan">
      <h2 id="p-plan">Parcourir</h2>
      <ul class="colophon__plan">${NAV.map(([n, h]) => a(n, h)).join("")}${a("Contact", "/contact/")}${a("LinkedIn", site.linkedin, exterieur)}${theme === "noir" ? a("Accès participant", site.accesParticipant, exterieur) : ""}</ul>
    </nav>
    <nav aria-labelledby="p-legal">
      <h2 id="p-legal">Informations légales</h2>
      <ul>${a("Mentions légales", "/mentions-legales/")}${a("Politique de confidentialité", "/confidentialite/")}</ul>
    </nav>
  </div>
</footer>`;
}

// Sur l'accueil, les styles sont intégrés à la page pour ne pas retarder le premier écran.
function feuilles(chemin, liste) {
  if (chemin !== "/") return liste.map((h) => `<link rel="stylesheet" href="${h}">\n`).join("");
  return `<style>\n${liste.map((h) => readFileSync(join(racine, "site", h), "utf8")).join("\n")}</style>\n`;
}

function page({ chemin, titre, description, theme, courant, corps, fichier, styles = [], scripts = [], prioritaire, donnees }) {
  const canon = `${site.domaine}${chemin}`;
  // L'arrivée depuis l'accueil est signalée avant le premier rendu, pour prolonger la transition.
  const arrivee = `document.documentElement.classList.add("js");try{var p=sessionStorage.getItem("passage");if(p){p=JSON.parse(p);if(p.vers===location.pathname){sessionStorage.removeItem("passage");if(Date.now()-p.t<6000&&p.univers!=="lab")document.documentElement.classList.add("arrivee","arrivee--"+p.univers)}}}catch(e){}
  if(location.pathname==="/the-dark-lab/"&&document.referrer.indexOf("/the-dark-lab/")<0&&typeof CSSPropertyRule!=="undefined"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("ouverture");`;
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(court(description))}">
${site.apercuNonIndexe ? '<meta name="robots" content="noindex, nofollow">\n' : ""}<link rel="canonical" href="${canon}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icone-32.png">
<link rel="apple-touch-icon" href="/assets/icone-apple.png">
<meta name="theme-color" content="${theme === "noir" ? "#0a0a0a" : "#f7f3ec"}">
<link rel="preload" href="/fonts/cormorant-garamond-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans-400.woff2" as="font" type="font/woff2" crossorigin>
${prioritaire ? `<link rel="preload" ${prioritaire} as="image" fetchpriority="high">\n` : ""}${feuilles(chemin, ["/css/style.css", "/css/systeme.css", ...styles])}<script>${arrivee}</script>
${donnees ? `<script type="application/ld+json">${JSON.stringify(donnees).replace(/</g, "\\u003c")}</script>\n` : ""}</head>
<body class="theme-${theme}${chemin === "/" ? " accueil" : ""}"${chemin === "/" ? ' data-theme="rh"' : ""}>
${entete(theme, courant)}
<main id="contenu" class="contenu">
${corps}
</main>
${pied(theme)}
<script src="/js/main.js" defer></script>
${scripts.map((h) => `<script src="${h}" defer></script>\n`).join("")}</body>
</html>
`;
  if (fichier) {
    writeFileSync(join(racine, "site", fichier), html);
  } else {
    const dossier = join(racine, "site", chemin);
    mkdirSync(dossier, { recursive: true });
    writeFileSync(join(dossier, "index.html"), html);
    CHEMINS.push(chemin);
  }
}

/* ---------- 1. Accueil ---------- */
function sectionsAccueil() {
  const g = lire("gallery.json");
  const stats = lire("stats.json");
  const refs = lire("references.json");
  const f = site.accueil.fondatrice;
  const c = site.accueil.contactFinal;

  const photos = g.photos.filter((p) => images.photos[p.id]);
  const decor = images.decors.galerie;
  const position = (i) => { const d = i > photos.length / 2 ? i - photos.length : i; return Math.abs(d) > 2 ? (d < 0 ? "avant" : "apres") : String(d); };
  const action = `<section class="galerie" aria-labelledby="t-galerie">
  <p class="galerie__accroche">${site.accueil.signature.map((l) => `<span>${typo(l)}</span>`).join(" ")}</p>
  <header class="galerie__intro" data-anime>
    <h2 id="t-galerie">${typo(g.titre)}</h2>
  </header>
  <div class="carrousel" data-anime role="region" aria-roledescription="carrousel" aria-label="Photographies de réalisations">
    <div class="carrousel__piste">
${photos.map((p, i) => { const info = images.photos[p.id]; return `      <a class="carte" href="/assets/accueil/${p.id}-${info.largeurs.at(-1)}.webp" data-pos="${position(i)}" data-legende="${esc(p.legende)}" style="--cadrage: ${p.cadrage}">${differee(p.id, info, p.alt, "(max-width: 900px) 80vw, 45vw")}</a>`; }).join("\n")}
    </div>
    <div class="carrousel__commandes" hidden>
      <button type="button" data-recul aria-label="Photographie précédente">‹</button>
      <p class="carrousel__compte"></p>
      <button type="button" data-avance aria-label="Photographie suivante">›</button>
      <button type="button" class="carrousel__pause" data-pause>Pause</button>
    </div>
  </div>
  <p class="galerie__suite">${lien(g.bouton, g.lien)}</p>
  <dialog class="visionneuse" aria-modal="true" aria-label="Photographie agrandie">
    <img alt="">
    <p class="visionneuse__legende"></p>
    <div class="visionneuse__barre">
      <button type="button" data-precedent>Précédente</button>
      <p class="visionneuse__compte" aria-live="polite"></p>
      <button type="button" data-suivant>Suivante</button>
      <button type="button" data-fermer>Fermer</button>
    </div>
  </dialog>
</section>`;

  const fondatrice = `<section class="fondatrice" aria-labelledby="t-fondatrice">
  <h2 id="t-fondatrice">${f.devise.map((l) => `<span>${typo(l)}</span>`).join(" ")}</h2>
  <div class="fondatrice__portrait">${visuel("portrait", images.portrait, "Portrait de Stéphanie Beaufumé", "160px")}</div>
  <div class="fondatrice__texte">
    <p class="fondatrice__nom">${typo(f.nom)}</p>
    <p class="fondatrice__role">${typo(f.role)}</p>
    <p>${lien(f.bouton, "/a-propos/")}</p>
  </div>
</section>`;

  const chiffres = `<section class="frise-chiffres" aria-labelledby="t-chiffres">
  <div class="large">
    <h2 id="t-chiffres" class="sr-only">SJ Conseil en chiffres</h2>
    <ul>
${stats.chiffres.map((x) => `      <li class="chiffre"><p class="chiffre__valeur">${x.valeur}</p><p class="chiffre__libelle">${typo(x.libelle)}</p></li>`).join("\n")}
    </ul>
  </div>
</section>`;

  // Même surface optique pour chaque logo, sans déformation.
  const taille = (i) => {
    const r = i.l / i.h;
    const l = Math.round(Math.min(150, Math.sqrt((r < 1.2 ? 3600 : 4600) * r)));
    return `width="${l}" height="${Math.round(l / r)}"`;
  };
  const references = `<section class="alliances" aria-labelledby="t-alliances">
  <div class="large">
    <h2 id="t-alliances">${typo(refs.titre)}</h2>
    <p class="alliances__secteurs">${typo(refs.secteurs)}</p>
  </div>
  <div class="defile" data-defile>
    <div class="defile__fenetre" tabindex="0" role="group" aria-label="Logos de références, liste défilante">
      <ul class="defile__piste">
${refs.logos.filter((l) => images.logos[l.source]).map((l) => `        <li><img src="/assets/accueil/${images.logos[l.source].fichier}" ${taille(images.logos[l.source])} alt="${esc(l.nom)}" loading="lazy">${images.logos[l.source].fichier.endsWith(".webp") ? `<img class="logo-clair" src="/assets/accueil/${images.logos[l.source].fichier.replace(".webp", "-clair.webp")}" ${taille(images.logos[l.source])} alt="" loading="lazy">` : ""}</li>`).join("\n")}
      </ul>
    </div>
    <p><button type="button" class="defile__pause" data-pause hidden>Pause</button></p>
    <p class="alliances__tout">${lien("Toutes les références", "/references/")}</p>
  </div>
</section>`;

  const final = images.decors.final;
  const suite = `<section class="suite" aria-labelledby="t-suite">
  <div class="suite__contenu">
    <h2 id="t-suite">${typo(c.titre)}</h2>
    <p>${lien(c.bouton, "/contact/")}</p>
  </div>
</section>`;

  return [action, fondatrice, chiffres, references, suite].join("\n\n");
}

function accueil() {
  const a = site.accueil;
  const corps = `<h1 class="sr-only">${esc(a.titreCache)}</h1>
<section class="hero-accueil" aria-label="Choisir un univers">
  <div class="hero-accueil__in">
    <p class="mention">${esc(a.mention)}</p>
    <div class="portes">
      <a class="porte porte--lab" data-passage="lab" href="${a.porteDarkLab.lien}">
        <h2>${esc(a.porteDarkLab.titre)}</h2>
        <span class="porte__trait" aria-hidden="true"></span>
        <p>${esc(a.porteDarkLab.texte)}</p>
        <span class="porte__fleche" aria-hidden="true">${ICONES.fleche}</span>
      </a>
      <a class="porte porte--rh" data-passage="rh" href="${a.porteRh.lien}">
        <h2>${esc(a.porteRh.titre)}</h2>
        <span class="porte__trait" aria-hidden="true"></span>
        <p>${esc(a.porteRh.texte)}</p>
        <span class="porte__fleche" aria-hidden="true">${ICONES.fleche}</span>
      </a>
    </div>
  </div>
</section>

${sectionsAccueil()}`;
  page({
    chemin: "/",
    titre: "SJ Conseil : formation, RH et transformation des métiers",
    description: "SJ Conseil, organisme de formation : formation RH, recrutement, employabilité et expériences immersives sur l'intelligence artificielle avec The Dark Lab.",
    theme: "ivoire", courant: "accueil", corps,
    styles: ["/css/accueil.css"], scripts: ["/js/accueil.js", "/js/passage.js"], prioritaire: 'href="/assets/fond-accueil.avif" type="image/avif"', donnees: ORGANISATION,
  });
}

/* ---------- 2. The Dark Lab ---------- */
const info = (e, cle) => (e.infos.find(([k]) => k.startsWith(cle)) || [])[1];
const sansPoint = (t = "") => t.replace(/\.$/, "");
// Paragraphes et listes : les lignes qui commencent par « - » forment une liste.
function prose(lignes) {
  const sortie = [];
  let liste = [];
  const vider = () => { if (liste.length) { sortie.push(`<ul class="puces-fines">${liste.map((x) => `<li>${typo(x)}</li>`).join("")}</ul>`); liste = []; } };
  lignes.forEach((l) => { if (l.startsWith("- ")) liste.push(l.slice(2)); else { vider(); sortie.push(`<p>${typo(l)}</p>`); } });
  vider();
  return sortie.join("\n");
}

function theDarkLab() {
  const i = lab.intro, dm = lab.darkmap;
  const exp = (slug) => lab.experiences.find((x) => x.slug === slug);
  const ordre = dm.intentions.flatMap((g) => g.experiences);
  const repere = (slug) => lab.catalogue[slug].map(typo).join(" · ");
  const oeuvre = (slug, n) => {
    const e = exp(slug), img = images.experiences[slug];
    return `    <li class="lg lg--${n + 1}"><a class="lg__lien" href="/the-dark-lab/${slug}/">
      <span class="lg__image" style="view-transition-name:xp-${slug}">${visuel(`exp-${slug}`, img, "", "(max-width: 900px) 92vw, 52vw")}</span>
      <span class="lg__legende">
        <span class="lg__titre">${typo(e.titre)}</span>
        <span class="lg__promesse">${typo(e.promesse)}</span>
        <span class="lg__reperes">${repere(slug)}</span>
      </span>
    </a></li>`;
  };
  // Constellation : six nœuds, fragments photographiques, trajectoires fines entre expériences complémentaires.
  const noeuds = { "le-monde-a-change": [120, 330], "destination-2040": [300, 140], "alliance-des-intelligences": [470, 360], "zone-rouge": [640, 150], "code-dark": [800, 370], "protocole-404": [900, 150] };
  const R = 46;
  const trajet = (a, b, creux = 0) => { const [x1, y1] = noeuds[a], [x2, y2] = noeuds[b]; const mx = (x1 + x2) / 2 + creux, my = (y1 + y2) / 2 - creux * 0.6; return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`; };
  const groupe = (slug) => dm.intentions.find((g) => g.experiences.includes(slug)).id;
  const liens = [
    ["le-monde-a-change", "destination-2040", "comprendre", 30], ["alliance-des-intelligences", "zone-rouge", "decider", -30], ["code-dark", "protocole-404", "pratiquer", 30],
    ["destination-2040", "alliance-des-intelligences", "pont", -40], ["zone-rouge", "code-dark", "pont", 40],
  ];
  const carte = `<svg class="dm__svg" viewBox="0 0 1020 500" role="img" aria-labelledby="dm-titre-svg dm-desc-svg" focusable="false">
    <title id="dm-titre-svg">Carte des six expériences</title>
    <desc id="dm-desc-svg">Les six expériences reliées par des trajectoires selon leurs complémentarités, en trois intentions : comprendre et anticiper, décider et responsabiliser, pratiquer et créer. La liste structurée ci-dessous donne le même contenu.</desc>
    <defs>${ordre.map((s) => `<clipPath id="cp-${s}"><circle cx="${noeuds[s][0]}" cy="${noeuds[s][1]}" r="${R}"/></clipPath>`).join("")}
    <radialGradient id="dm-halo"><stop offset="55%" stop-color="#050505" stop-opacity="0"/><stop offset="100%" stop-color="#050505" stop-opacity="0.85"/></radialGradient></defs>
${liens.map(([a, b, g, c]) => `    <path class="dm__trajet dm__trajet--${g}" d="${trajet(a, b, c)}" pathLength="1" fill="none"/>`).join("\n")}
${ordre.map((s) => { const [x, y] = noeuds[s], e = exp(s), img = images.experiences[s], bas = y > 250; return `    <a class="dm__noeud dm__noeud--${groupe(s)}" href="/the-dark-lab/${s}/" aria-label="${esc(e.titre)} : voir la fiche">
      <g clip-path="url(#cp-${s})"><image href="/assets/accueil/exp-${s}-640.webp" x="${x - R * 1.8}" y="${y - R}" width="${R * 3.6}" height="${R * 2}" preserveAspectRatio="xMidYMid slice"/></g>
      <circle cx="${x}" cy="${y}" r="${R}" fill="url(#dm-halo)"/><circle class="dm__anneau" cx="${x}" cy="${y}" r="${R}" fill="none"/>
      <text x="${x}" y="${bas ? y + R + 30 : y - R - 18}" text-anchor="middle">${esc(e.titre)}</text>
    </a>`; }).join("\n")}
  </svg>`;
  const liste = `<div class="dm__liste">${dm.intentions.map((g) => `<section class="dm__groupe" data-groupe="${g.id}"><h3>${typo(g.nom)}</h3><ul>${g.experiences.map((s) => `<li><a href="/the-dark-lab/${s}/">${typo(exp(s).titre)}</a><span>${typo(exp(s).promesse)}</span></li>`).join("")}</ul></section>`).join("")}</div>`;
  const corps = `<section class="lab-seuil" aria-labelledby="t-lab">
  <div class="large">
    <h1 id="t-lab">${typo(i.titre)}</h1>
    <p class="lab-seuil__question">${typo(i.question)}</p>
    <p class="lab-seuil__intro">${typo(i.introduction)}</p>
  </div>
</section>

<section class="lg-galerie" aria-labelledby="t-six">
  <h2 id="t-six" class="sr-only">Les six expériences</h2>
  <ul class="lg-grille">
${ordre.map(oeuvre).join("\n")}
  </ul>
  <p class="lg-immersif">${lien(i.lien, i.url, exterieur + ' aria-describedby="lg-note"')}<span id="lg-note">${typo(i.note)}</span></p>
</section>

<section class="dm" aria-labelledby="t-map" data-darkmap>
  <header class="dm__tete">
    <h2 id="t-map">${typo(dm.titre)}</h2>
    <p class="dm__accroche">${typo(dm.accroche)}</p>
  </header>
  <div class="dm__intentions" role="group" aria-label="Choisir une intention">
${dm.intentions.map((g) => `    <button type="button" data-intention="${g.id}" data-texte="${esc(g.experiences.map((s) => `${exp(s).titre} : ${exp(s).promesse}`).join(" "))}" aria-pressed="false">${typo(g.nom)}</button>`).join("\n")}
  </div>
  <p class="dm__texte" data-explication data-aide="${esc(dm.aide)}" aria-live="polite">${typo(dm.aide)}</p>
  <div class="dm__carte" data-carte>${carte}</div>
  ${liste}
</section>

<section class="lab-fin" aria-labelledby="t-fin-lab">
  <h2 id="t-fin-lab">${typo(dm.fin.titre)}</h2>
  <p>${bouton(dm.fin.bouton, contact("Construire un parcours The Dark Lab"))}</p>
</section>`;
  page({
    chemin: "/the-dark-lab/",
    titre: "The Dark Lab : expériences immersives sur l'IA | SJ Conseil",
    description: "Six expériences pédagogiques immersives : formation intelligence artificielle, conférences sur l'intelligence artificielle et transformation des métiers.",
    theme: "noir", courant: "lab", corps, styles: ["/css/univers.css", "/css/darklab.css"], scripts: ["/js/darkmap.js"],
  });
}

function experience(e) {
  const img = images.experiences[e.slug];
  const chemin = `/the-dark-lab/${e.slug}/`;
  const essentiel = [["Durée", info(e, "Durée")], ["Modalités", info(e, "Modalité")], ["Participants", info(e, "Participants")]].filter(([, v]) => v);
  const pratiques = e.infos.filter(([k]) => !["Public", "Prérequis"].includes(k));
  const prerequis = info(e, "Prérequis") || e.prerequis;
  const approches = [["Approche intra-entreprise", e.intra], ["Approche inter-entreprises", e.inter]].filter(([, v]) => v);
  let n = 0;
  const rang = (titre, contenu) => { const id = `r${++n}`; return `  <section class="rangee" aria-labelledby="${id}"><h2 id="${id}">${typo(titre)}</h2><div>${contenu}</div></section>`; };
  const corps = `<article class="xp xp2" style="--teinte:${img.teinte}">
<div class="xp2__grille">
  <figure class="xp2__image" style="view-transition-name:xp-${e.slug}">${visuel(`exp-${e.slug}`, img, "", "(max-width: 900px) 100vw, 52vw", { prioritaire: true })}</figure>
  <div class="xp2__contenu">
    <p><a class="retour-lien" href="/the-dark-lab/">← Toutes les expériences</a></p>
    <p class="surtitre">${typo(e.positionnement)}</p>
    <h1>${typo(e.titre)}</h1>
    <p class="xp__accroche">${typo(e.accroche)}</p>
    <dl class="xp__essentiel">
${essentiel.map(([k, v]) => `      <div><dt>${k}</dt><dd>${typo(v)}</dd></div>`).join("\n")}
    </dl>
${[
  rang("Présentation", prose(e.presentation)),
  rang("Public concerné", `<p>${typo(info(e, "Public"))}</p>`),
  rang("Informations pratiques", `<dl class="pratique">${pratiques.map(([k, v]) => k ? `<div><dt>${typo(k)}</dt><dd>${typo(v)}</dd></div>` : `<div><dt>À noter</dt><dd>${typo(v)}</dd></div>`).join("")}</dl>${approches.map(([t, x]) => `<h3>${t}</h3><p>${typo(x)}</p>`).join("")}`),
  rang("Bénéfices pour l'organisation", `<p>${typo(e.benefices)}</p>`),
  rang("Objectifs pédagogiques", `<ul class="puces-fines">${e.objectifs.map((o) => `<li>${typo(o.replace(/^- /, ""))}</li>`).join("")}</ul>`),
  rang("Ce que les participants vont vivre", prose(e.vivre)),
  prerequis ? rang("Prérequis", `<p>${typo(prerequis)}</p>`) : "",
  e.complementarite ? rang("Complémentarité", `<p>${typo(e.complementarite)}</p>`) : "",
].filter(Boolean).join("\n")}
    <div class="xp__fin">
    <p class="signature">${typo(e.signature)}</p>
    <p>${bouton("Organiser cette expérience", contact(`Organiser l'expérience ${e.titre}`))}</p>
${e.programmePdf ? `    <p>${lien("Télécharger le programme", e.programmePdf)}</p>\n` : ""}  </div>
  </div>
</div>
</article>`;
  page({
    chemin, titre: `${e.titre} | The Dark Lab, SJ Conseil`, description: `${e.titre} : ${e.positionnement} ${e.promesse}`,
    theme: "noir", courant: "lab", corps, styles: ["/css/univers.css", "/css/darklab.css"],
    donnees: cours(e.titre, e.promesse, chemin),
    prioritaire: `href="/assets/accueil/exp-${e.slug}-1100.webp" imagesrcset="${jeu(`exp-${e.slug}`, img, "avif")}" imagesizes="(max-width: 900px) 100vw, min(100vw, 1100px)" type="image/avif"`,
  });
}

/* ---------- 3. Recrutement, carrières & formation ---------- */
const conclusionRh = (sujet) => `<section class="rh-fin" aria-labelledby="t-fin">
  <div class="large">
    <h2 id="t-fin">${typo(rh.conclusion.titre)}</h2>
    <p>${typo(rh.conclusion.texte)}</p>
    <p>${bouton(rh.conclusion.bouton, contact(sujet))}</p>
  </div>
</section>`;

// Visuels des arches : entretien de recrutement, professionnelle dans un escalier, atelier collectif.
const PICTOS = ["sj-recrutement", "sj-carrieres-employabilite", "sj-formation-transformation"].map((n) => {
  const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "pictos", `${n}.svg`), "utf8");
  const interieur = src.replace(/<title[\s\S]*?<\/title>/, "").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>[\s\S]*$/, "");
  const trace = interieur.replace(/<path /g, '<path pathLength="1" ').replace(/<circle /g, '<circle class="picto__pt" ').replace(/\s*\n\s*/g, "");
  return `<svg class="picto" viewBox="0 0 400 400" aria-hidden="true" focusable="false">${trace}</svg>`;
});
const PUBLICS = { entreprises: /manager|RH|recrut|salari|dirigeant|entreprise|professionnels|responsables/i, etablissements: /étudiant|apprenant|formateur|enseignant|établissement|pédagog|alternan|jeunes/i };

// Cartographie interactive : les arches, la carte et la fiche sont construites par js/cartographie.js à partir du catalogue embarqué.
function cartographie(choisi, chemin) {
  const pg = rh.page;
  const vue = chemin === "/formations/" ? "choix" : "carte";
  const catalogue = {
    univers: rh.univers.map((u) => ({
      slug: u.slug, nom: u.nom, accroche: u.accroche, textes: u.textes,
      familles: u.familles.map((f) => ({
        slug: f.slug, numero: f.numero, titre: f.titre, presentation: f.presentation, publicsTexte: f.publics,
        publics: Object.keys(PUBLICS).filter((k) => PUBLICS[k].test(f.publics)), objectifs: f.objectifs, axes: f.axes,
      })),
    })),
    noteAxes: rh.noteAxes, mention: rh.mentionCommune, bouton: rh.conclusion.bouton,
  };
  const corps = `<section class="rh-tete">
  <div class="large">
    <h1>${typo(pg.titre)}</h1>
    <p class="rh-tete__intro"><span>${typo(pg.intro)}</span></p>
  </div>
</section>

<section class="explore" id="cartographie" aria-labelledby="t-carto" data-vue="${vue}" data-u="${choisi}">
  <h2 id="t-carto" class="sr-only">Cartographie des formations</h2>
  <nav class="explore__barre" aria-label="Position dans la cartographie" hidden>
    <ol class="fil"></ol>
    <div class="explore__outils"><div class="commut" role="group" aria-label="Changer d'univers"></div><button type="button" class="explore__retour"></button></div>
  </nav>
  <div class="explore__scene">
    <div class="arches" role="group" aria-label="Les trois univers">
${rh.univers.map((u, i) => `      <a class="volet" id="onglet-${u.slug}" href="/formations/${u.slug}/" data-rang="${i}"><span class="volet__photo">${PICTOS[i]}</span><span class="volet__nom">${typo(u.nom)}</span></a>`).join("\n")}
    </div>
    <svg class="carte__traits" aria-hidden="true" focusable="false"></svg>
    <div class="carte__noeuds"><button type="button" class="noyau" tabindex="-1" aria-hidden="true"></button></div>
  </div>
  <div class="explore__legende">
    <p class="explore__accroche" aria-live="polite"></p>
    <p class="explore__geste"><span class="geste--souris">Survolez un univers pour le faire pivoter, cliquez pour y entrer.</span><span class="geste--tactile">Glissez ou touchez un univers, touchez-le de nouveau pour y entrer.</span></p>
  </div>
  <div class="explore__texte">
${rh.univers.map((u, i) => `    <div data-u="${i}" hidden>${u.textes.map((t) => `<p>${typo(t)}</p>`).join("")}</div>`).join("\n")}
  </div>
  <div class="dossier" hidden></div>
  <p class="sr-only explore__annonce" role="status" aria-live="polite"></p>
  <noscript><div class="explore__sans-js">${rh.univers.map((u) => `<h3>${typo(u.nom)}</h3><ul>${u.familles.map((f) => `<li>${lien(f.titre, `/formations/${u.slug}/${f.slug}/`)}</li>`).join("")}</ul>`).join("")}</div></noscript>
  <script type="application/json" id="catalogue">${JSON.stringify(catalogue).replace(/</g, "\\u003c")}</script>
</section>

<section class="large rh-publics" aria-label="Votre situation">
${pg.publics.map((p, n) => `  <button type="button" class="rh-public" data-public="${n ? "etablissements" : "entreprises"}" aria-pressed="false"><span class="rh-public__titre">${typo(p.question)}</span><span class="rh-public__texte">${typo(p.court)}</span><span class="rh-public__fleche" aria-hidden="true">${ICONES.fleche}</span></button>`).join("\n")}
</section>

<section class="rh-fin" aria-labelledby="t-fin">
  <div class="large">
    <h2 id="t-fin"><span>${typo(pg.conclusion.titre)}</span></h2>
    <p>${lien(pg.conclusion.bouton, contact("Construire une formation"))}</p>
  </div>
</section>`;
  const u = rh.univers[choisi];
  page({
    chemin,
    titre: chemin === "/formations/" ? "Formation RH, recrutement et employabilité | SJ Conseil" : `${u.nom} : formations sur mesure | SJ Conseil`,
    description: chemin === "/formations/" ? "Formation RH, formation recrutement, employabilité et ingénierie de formation : des formations modulables et sur mesure pour entreprises et établissements." : `${u.accroche} ${u.textes[0]}`,
    theme: "ivoire", courant: "rh", corps, styles: ["/css/univers.css", "/css/rh.css"], scripts: ["/js/cartographie.js"],
  });
}

function fiche(u, f) {
  const chemin = `/formations/${u.slug}/${f.slug}/`;
  const bloc = (id, titre, contenu) => `  <section class="rangee" aria-labelledby="${id}"><h2 id="${id}">${typo(titre)}</h2><div>${contenu}</div></section>`;
  const corps = `<article class="fiche-rh">
<header class="large fiche-rh__tete">
  <p><a class="retour-lien" href="/formations/${u.slug}/#cartographie">← Toute la cartographie</a></p>
  <p class="surtitre">${typo(u.nom)}</p>
  <h1>${typo(f.titre)}</h1>
  <div class="fiche-rh__intro">${f.presentation.map((t) => `<p>${typo(t)}</p>`).join("")}</div>
</header>
<div class="large">
${bloc("publics", "À qui s'adresse cette formation ?", `<p>${typo(f.publics)}</p>`)}
${bloc("objectifs", "Objectifs pédagogiques", `<ul class="puces-fines">${f.objectifs.map((o) => `<li>${typo(o)}</li>`).join("")}</ul>`)}
${bloc("axes", "Axes de formation modulables", `<p class="fiche-rh__note">${typo(rh.noteAxes)}</p><ul class="axes">${f.axes.map((o) => `<li>${typo(o)}</li>`).join("")}</ul>`)}
${f.mentions ? `  <div class="fiche-rh__mentions">${f.mentions.map((m) => `<p>${typo(m.texte)}${m.lien ? ` ${lien(rh.univers.flatMap((x) => x.familles.map((y) => [`/formations/${x.slug}/${y.slug}/`, y.titre])).find(([h]) => h === m.lien)[1], m.lien)}` : ""}</p>`).join("")}</div>\n` : ""}  <div class="fiche-rh__fin">
    <p class="fiche-rh__mesure"><strong>${typo(rh.mentionCommune.titre)}</strong> ${typo(rh.mentionCommune.texte)}</p>
    <p>${bouton(rh.conclusion.bouton, contact(`Formation : ${f.titre}`))}</p>
  </div>
</div>
</article>`;
  page({
    chemin, titre: `${f.titre} | Formation SJ Conseil`, description: `${f.titre}. ${f.presentation.join(" ")}`,
    theme: "ivoire", courant: "rh", corps, styles: ["/css/univers.css"], donnees: cours(f.titre, f.presentation.join(" "), chemin),
  });
}

/* ---------- 4. À propos ---------- */
function aPropos() {
  const p = pg.aPropos;
  const o = p.ouverture, pa = p.parcours, q = p.questions, pe = p.personnalite, f = p.fin;
  const par = (t) => `<p>${typo(t)}</p>`;
  const corps = `<section class="ap-ouverture" aria-labelledby="t-apropos">
  <div class="ap-ouverture__texte">
    <div class="ap-ouverture__titre">
      <h1 id="t-apropos">${typo(o.titre)}</h1>
      <p class="ap-ouverture__devise">${o.devise.map((l) => `<span>${typo(l)}</span>`).join(" ")}</p>
    </div>
    <div class="ap-ouverture__qui">
      <p class="ap-ouverture__nom">${typo(o.nom)}</p>
      <p class="ap-ouverture__roles">${o.roles.map((r) => `<span>${typo(r)}</span>`).join(" ")}</p>
    </div>
  </div>
  <div class="ap-ouverture__portrait">${visuel("portrait", images.portrait, "Portrait de Stéphanie Beaufumé", "(max-width: 860px) 80vw, 460px", { prioritaire: true })}</div>
</section>

<section class="ap-parcours" aria-labelledby="t-parcours">
  <div class="ap-parcours__texte">
    <h2 id="t-parcours">${typo(pa.titre)}</h2>
    ${pa.textes.map(par).join("\n    ")}
    <p class="ap-particularite">${typo(pa.particularite)}</p>
  </div>
  <p class="ap-citation">${typo(pa.citation)}</p>
</section>

<section class="ap-questions" aria-labelledby="t-questions">
  <h2 id="t-questions">${typo(q.titre)}</h2>
  <div class="ap-questions__liste">
${q.liste.map((x) => `    <div><h3>${typo(x.q)}</h3>${par(x.r)}</div>`).join("\n")}
  </div>
  <p class="ap-questions__suite">${typo(q.suite)}</p>
</section>

<section class="ap-personnalite" aria-labelledby="t-personnalite">
  <h2 id="t-personnalite">${typo(pe.titre)}</h2>
  <div>${pe.textes.map(par).join("")}</div>
</section>

<section class="ap-fin" aria-labelledby="t-fin">
  <h2 id="t-fin">${typo(f.titre)}</h2>
  <p>${lien(f.linkedin, site.linkedin, exterieur)}<span class="ap-fin__filet" aria-hidden="true"></span>${lien(f.contact, "/contact/")}</p>
</section>`;
  page({ chemin: "/a-propos/", titre: "À propos de Stéphanie Beaufumé, formatrice RH et IA | SJ Conseil", description: "Stéphanie Beaufumé, formatrice RH, IA et transformation des métiers : parcours, conviction, pédagogie active et naissance de The Dark Lab.", theme: "ivoire", courant: "apropos", corps, styles: ["/css/editorial.css"], donnees: ORGANISATION });
}

/* ---------- 6. Pages communes ---------- */
const enteteGenerique = (eyebrow, titre, textes = []) => `<section class="intro-rh">
  <div class="wrap">
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1>${esc(titre)}</h1>
${textes.length ? `    <div class="corps">${textes.map((t) => `<p>${esc(t)}</p>`).join("")}</div>\n` : ""}  </div>
</section>`;
const ctaContact = (texte = "Parler de votre projet") => `<section class="section section--filet">
  <div class="wrap contact-bloc">
    <div><h2>${esc(site.accueil.contact.titre)}</h2></div>
    <div class="actions"><a class="btn btn--or" href="/contact/">${esc(texte)} ${ICONES.fleche}</a></div>
  </div>
</section>`;

function formats() {
  const f = pg.formats;
  const corps = `${enteteGenerique("Formats pédagogiques", f.titre, [f.intro])}
<section class="section" style="padding-top:0">
  <div class="wrap">
    <ol class="formats formats--detail">
${f.liste.map((x, i) => `      <li class="format"><span class="num">${String(i + 1).padStart(2, "0")}</span><strong>${esc(x.nom)}</strong><span>${esc(x.verbe)}</span><p>${esc(x.texte)}</p>${x.lien ? `<p><a class="lien-souligne" href="${x.lien}">Découvrir The Dark Lab</a></p>` : ""}</li>`).join("\n")}
    </ol>
    <div class="corps" style="margin-top:3rem;max-width:40em">${f.conclusion.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
  </div>
</section>
${ctaContact()}`;
  page({ chemin: "/formats-pedagogiques/", titre: "Formats pédagogiques | SJ Conseil", description: f.intro, theme: "ivoire", courant: "rh", corps });
}

function pedagogie() {
  const p = pg.pedagogie;
  const corps = `${enteteGenerique("La pédagogie SJ Conseil", p.titre, [p.intro])}
<section class="section" style="padding-top:0">
  <div class="wrap">
    <p class="sous-titre">${esc(p.chapo)}</p>
    <ul class="puces">
${p.liste.map((x) => `      <li>${esc(x)}</li>`).join("\n")}
    </ul>
    <p style="margin-top:2.5rem;max-width:40em">${esc(p.fin)}</p>
    <p class="signature" style="margin-top:2rem">${esc(p.signature)}</p>
  </div>
</section>
${ctaContact()}`;
  page({ chemin: "/pedagogie/", titre: "Pédagogie : des compétences vécues | SJ Conseil", description: p.intro, theme: "ivoire", courant: "rh", corps });
}

function experts() {
  const p = pg.experts;
  const cartes = Array.from({ length: p.nombre }, (_, i) => `      <li class="expert"><div class="portrait-reserve"><span class="note-reserve">Photo à fournir</span></div><h2>Expert ${i + 1}</h2><p class="discret">Nom, domaine d'expertise et présentation courte : à fournir.</p></li>`).join("\n");
  const corps = `${enteteGenerique("Experts partenaires", p.titre, p.intro)}
<section class="section" style="padding-top:0">
  <div class="wrap">
    <ul class="experts">
${cartes}
    </ul>
  </div>
</section>
${ctaContact()}`;
  page({ chemin: "/experts-partenaires/", titre: "Experts partenaires | SJ Conseil", description: p.intro.join(" "), theme: "ivoire", courant: "apropos", corps });
}

function references() {
  const p = pg.references, r = lire("references.json"), cp = p.complement;
  const taille = (i) => `width="${i.l}" height="${i.h}" style="width:${Math.round(Math.min(190, Math.max(84, Math.sqrt(11000 * i.l / i.h))))}px"`;
  const logos = r.logos.filter((l) => images.logos[l.source]);
  const rs = p.reseau;
  const expert = (m, i) => {
    const [titreCroise, question] = m.croise.question.split(" — ");
    return `<button type="button" class="expert" id="expert-${i}" data-i="${i}" aria-expanded="false" aria-controls="fiche-${i}">
      <span class="expert__arche">${visuel(m.portrait, images.photos[m.portrait], `Portrait de ${m.nom}`, "(max-width: 700px) 40vw, 200px")}</span>
      <span class="expert__nom">${typo(m.nom)}</span>
    </button>`;
  };
  const fiche = (m, i) => {
    const [titreCroise, question] = m.croise.question.split(" — ");
    return `<article class="fiche-expert" id="fiche-${i}" data-i="${i}" aria-labelledby="fe-${i}">
      <div class="fiche-expert__in">
        <h3 id="fe-${i}">${typo(m.nom)}</h3>
        <p class="fiche-expert__fonction">${typo(m.fonction)}</p>
        <p class="rf-signature">${typo(m.signature)}</p>
        ${m.textes.map((t) => `<p>${typo(t)}</p>`).join("\n        ")}
        <p class="fiche-expert__domaines"><span>${typo(rs.domaines)}</span>${m.mots.map((x) => `<b>${typo(x)}</b>`).join("")}</p>
        <div class="rf-croise fiche-expert__croise"><p class="rf-croise__titre">${typo(titreCroise)}</p><p class="rf-croise__question">${typo(question)}</p><p>${typo(m.croise.texte)}</p></div>
        ${m.linkedin ? `<p class="fiche-expert__lien"><a class="lien" href="${esc(m.linkedin)}" rel="noopener noreferrer" target="_blank"><span>${typo(rs.lien)}</span></a></p>` : ""}
        <button type="button" class="fiche-expert__fermer">${typo(rs.fermer)}</button>
      </div>
    </article>`;
  };
  const corps = `<section class="rf-ouverture" aria-labelledby="t-refs">
  <h1 id="t-refs">${typo(p.titre)}</h1>
  <p class="rf-ouverture__intro">${typo(p.intro)}</p>
</section>

<section class="rf-marques" aria-label="Établissements et organisations qui me font confiance">
  <ul>
${logos.map((l) => `    <li><img src="/assets/accueil/${images.logos[l.source].fichier}" ${taille(images.logos[l.source])} alt="${esc(l.nom)}" loading="lazy"></li>`).join("\n")}
  </ul>
  <p class="rf-secteurs">${r.secteurs.split(" · ").map((x) => `<span>${typo(x)}</span>`).join("")}</p>
</section>

<section class="reseau" aria-labelledby="t-reseau" data-n="${r.partenaires.length}">
  <h2 id="t-reseau">${typo(rs.titre)}</h2>
  <p class="reseau__intro">${typo(rs.intro)}</p>
  <div class="reseau__scene">
    <svg class="reseau__traits" aria-hidden="true" focusable="false"></svg>
    <div class="reseau__centre"><img src="/assets/logo-sjconseil-noir.png" width="261" height="135" alt="SJ Conseil"></div>
    ${r.partenaires.map(expert).join("\n    ")}
  </div>
  <p class="reseau__geste">${typo(rs.geste)}</p>
  <div class="reseau__fiches">
    ${r.partenaires.map(fiche).join("\n    ")}
  </div>
  <p class="reseau__note">${typo(rs.note)}</p>
</section>

<section class="rf-fin" aria-labelledby="t-fin">
  <h2 id="t-fin">${typo(p.fin.titre)}</h2>
  <p>${bouton(p.fin.bouton, contact("Références"))}</p>
</section>`;
  page({ chemin: "/references/", titre: "Références | SJ Conseil", description: p.intro, theme: "ivoire", courant: "references", corps, styles: ["/css/editorial.css", "/css/reseau.css"], scripts: ["/js/reseau.js"] });
}

function contact_() {
  const champ = (id, label, extra = "") => `<div class="ct-champ"${extra}><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${id === "email" ? "email" : "text"}" autocomplete="${{ nom: "family-name", prenom: "given-name", entreprise: "organization", email: "email" }[id]}"${id === "entreprise" ? "" : " required"}><span class="ct-ligne" aria-hidden="true"></span><span class="ct-erreur" id="${id}-err" role="alert"></span></div>`;
  const corps = `<section class="ct">
  <div class="ct__in">
    <h1>Parlons de votre projet.</h1>
    <p class="ct__sous">Une idée, un besoin, une envie de collaborer ?</p>
    <form class="ct-form" id="contact-form" novalidate data-mail="${esc(site.email)}" data-envoi="${esc(site.formulaire || "")}">
      <div class="ct-duo">${champ("nom", "Nom")}${champ("prenom", "Prénom")}</div>
      ${champ("entreprise", "Entreprise ou établissement")}
      ${champ("email", "Adresse e-mail")}
      <div class="ct-champ"><label for="projet">Parlez-moi de votre projet</label><textarea id="projet" name="projet" rows="3" required></textarea><span class="ct-ligne" aria-hidden="true"></span><span class="ct-erreur" id="projet-err" role="alert"></span></div>
      <input type="hidden" name="sujet" value="Contact depuis le site SJ Conseil">
      <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
      <button class="ct-envoi" type="submit"><span>Envoyer ma demande</span>${ICONES.fleche}</button>
      <p class="ct-merci" id="contact-merci" role="status" hidden>Merci. Votre messagerie s'ouvre avec votre message prêt à partir. S'il ne s'ouvre pas, écrivez-moi à <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p>
    </form>
    <p class="ct__lien"><a class="lien" href="${esc(site.linkedin)}" rel="noopener noreferrer" target="_blank"><span>Me retrouver sur LinkedIn</span></a></p>
  </div>
</section>`;
  page({ chemin: "/contact/", titre: "Contact | SJ Conseil", description: "Parlons de votre projet : une idée, un besoin, une envie de collaborer ?", theme: "ivoire", courant: "contact", corps, styles: ["/css/contact.css"], scripts: ["/js/contact.js"] });
}

function faq() {
  const p = pg.faq;
  const corps = `${enteteGenerique("FAQ", p.titre)}
<section class="section" style="padding-top:0">
  <div class="wrap">
    <p class="references-reserve" style="margin-bottom:2rem">${esc(p.note)}</p>
    <div class="faq">
${p.questions.map(([q, r]) => `      <details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join("\n")}
    </div>
  </div>
</section>
${ctaContact()}`;
  page({ chemin: "/faq/", titre: "Questions fréquentes | SJ Conseil", description: "Les réponses aux questions des décideurs : publics, formats, personnalisation, distanciel, programme et devis.", theme: "ivoire", courant: "faq", corps });
}

function mentions() {
  const p = pg.mentions;
  const corps = `${enteteGenerique("Légal", p.titre)}
<section class="section" style="padding-top:0">
  <div class="wrap">
    <p class="references-reserve" style="margin-bottom:2rem">${esc(p.note)}</p>
    <dl class="champs">
${p.champs.map(([k, v]) => `      <div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("\n")}
    </dl>
  </div>
</section>`;
  page({ chemin: "/mentions-legales/", titre: "Mentions légales | SJ Conseil", description: "Mentions légales de SJ Conseil : éditeur du site, hébergeur et informations légales de l'organisme de formation.", theme: "ivoire", courant: "legal", corps });
}

function confidentialite() {
  const p = pg.confidentialite;
  const corps = `${enteteGenerique("Légal", p.titre)}
<section class="section" style="padding-top:0">
  <div class="wrap" style="max-width:48em">
    <p class="references-reserve" style="margin-bottom:2rem">${esc(p.note)}</p>
${p.blocs.map(([t, x]) => `    <h2 style="margin-top:2rem">${esc(t)}</h2>\n    <p style="margin-top:0.75rem">${esc(x)}</p>`).join("\n")}
  </div>
</section>`;
  page({ chemin: "/confidentialite/", titre: "Politique de confidentialité | SJ Conseil", description: "Politique de confidentialité de SJ Conseil : données collectées, polices de caractères, cookies et droits des personnes.", theme: "ivoire", courant: "legal", corps });
}

function erreur() {
  const p = pg.erreur;
  const corps = `<section class="section" style="padding-top:clamp(72px,10vw,140px)">
  <div class="wrap">
    <p class="eyebrow">Erreur 404</p>
    <h1 style="margin-top:1.25rem">${esc(p.titre)}</h1>
    <p style="margin-top:1.5rem;max-width:34em">${esc(p.texte)}</p>
    <p style="margin-top:2rem;display:flex;flex-wrap:wrap;gap:1rem"><a class="btn btn--contour" href="/">Retour à l'accueil</a><a class="btn btn--contour" href="/formations/">Recrutement, carrières & formation</a><a class="btn btn--contour" href="/the-dark-lab/">The Dark Lab</a></p>
  </div>
</section>`;
  page({ chemin: "/404", fichier: "404.html", titre: "Page introuvable | SJ Conseil", description: p.texte, theme: "ivoire", courant: "", corps });
}

function technique() {
  const urls = ["/", ...CHEMINS.filter((c) => c !== "/")];
  const plan = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.domaine}${u}</loc></url>`).join("\n")}\n</urlset>\n`;
  writeFileSync(join(racine, "site", "sitemap.xml"), plan);
  const robots = site.apercuNonIndexe
    ? `User-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.domaine}/sitemap.xml\n`;
  writeFileSync(join(racine, "site", "robots.txt"), robots);
  console.log("sitemap.xml et robots.txt :", urls.length, "adresses");
}

// Les deux dossiers d'univers sont entièrement générés : on repart d'une base propre.
for (const d of ["formations", "the-dark-lab"]) rmSync(join(racine, "site", d), { recursive: true, force: true });
accueil();
theDarkLab();
lab.experiences.forEach(experience);
cartographie(0, "/formations/");
rh.univers.forEach((u, i) => { cartographie(i, `/formations/${u.slug}/`); u.familles.forEach((f) => fiche(u, f)); });
formats();
pedagogie();
aPropos();
experts();
references();
contact_();
faq();
mentions();
confidentialite();
erreur();
technique();
