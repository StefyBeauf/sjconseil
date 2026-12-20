// Génère les pages du dossier site/ à partir des fichiers de site-src/data/.
// Utilisation : node site-src/build.mjs   (aucune dépendance à installer)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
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
  retour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
  coche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  equipe: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="20" cy="13" r="5"/><circle cx="9" cy="17" r="3.5"/><circle cx="31" cy="17" r="3.5"/><path d="M11 33v-3a9 9 0 0 1 18 0v3M3 30v-1.5a6 6 0 0 1 6-6M37 30v-1.5a6 6 0 0 0-6-6"/></svg>',
  cible: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="8"/><circle cx="20" cy="20" r="2"/></svg>',
  reglages: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 12h28M6 20h28M6 28h28"/><circle cx="26" cy="12" r="3" fill="var(--ivoire)"/><circle cx="14" cy="20" r="3" fill="var(--ivoire)"/><circle cx="24" cy="28" r="3" fill="var(--ivoire)"/></svg>',
  ecran: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="7" width="30" height="20" rx="2"/><path d="M14 33h12M20 27v6"/></svg>',
  horloge: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="14"/><path d="M20 11v9l6 4"/></svg>',
  onde: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="2.5"/><path d="M14 14a8.5 8.5 0 0 0 0 12M26 14a8.5 8.5 0 0 1 0 12M9 9.5a15 15 0 0 0 0 21M31 9.5a15 15 0 0 1 0 21"/></svg>',
};

const styleTuile = (e) => `background: url('/assets/visuels/tuile-${e.slug}.webp') center top / cover no-repeat, var(--fond)`;

function entete(theme, courant) {
  const lab_ = theme === "noir";
  const liens = lab_
    ? [["Accueil", "/", "accueil"], ["Expériences", "/the-dark-lab/", "lab"], ["À propos", "/a-propos/", "apropos"]]
    : [["Accueil", "/", "accueil"], ["The Dark Lab", "/the-dark-lab/", "lab"], ["Recrutement, carrières & formation", "/formations/", "rh"], ["Références", "/references/", "references"], ["À propos", "/a-propos/", "apropos"]];
  const marque = lab_
    ? `<a class="marque-lab" href="/the-dark-lab/" aria-label="The Dark Lab, par SJ Conseil">The Dark Lab</a>`
    : `<a class="logo" href="/"><img src="/assets/logo-sjconseil-noir.png" alt="SJ Conseil, accueil" width="261" height="135"></a>`;
  const bouton = lab_
    ? `<a class="btn btn--contour" href="${esc(site.accesParticipant)}" rel="noopener">Accès participant ${ICONES.fleche}</a>`
    : `<a class="btn btn--noir" href="/contact/">Me contacter ${ICONES.fleche}</a>`;
  return `<a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="entete">
  <div class="entete__in">
    ${marque}
    <nav class="nav-principale" id="menu" data-nav aria-label="Navigation principale">
      <ul>
${liens.map(([t, h, id]) => `        <li><a href="${h}"${id === courant ? ' aria-current="page"' : ""}>${esc(t)}</a></li>`).join("\n")}
      </ul>
    </nav>
    ${bouton}
    <button class="nav-bouton" type="button" data-nav-bouton aria-expanded="false" aria-controls="menu">Menu</button>
  </div>
</header>`;
}

function pied(theme) {
  return `<footer class="pied">
  <div class="pied__in">
    <p class="discret">SJ Conseil · Organisme de formation · Recrutement, carrières & formation · The Dark Lab</p>
    <nav aria-label="Liens du pied de page">
      <ul>
        <li><a href="/formats-pedagogiques/">Formats pédagogiques</a></li>
        <li><a href="/pedagogie/">Pédagogie</a></li>
        <li><a href="/experts-partenaires/">Experts partenaires</a></li>
        <li><a href="/faq/">FAQ</a></li>
        <li><a href="/contact/">Contact</a></li>
        <li><a href="mailto:${site.email}">${site.email}</a></li>
        <li><a href="${esc(site.linkedin)}" rel="noopener noreferrer" target="_blank">LinkedIn</a></li>
      </ul>
    </nav>
    <p class="discret petit"><a href="/mentions-legales/">Mentions légales</a> · <a href="/confidentialite/">Politique de confidentialité</a></p>
  </div>
</footer>`;
}

function page({ chemin, titre, description, theme, courant, corps, fichier, styles = [], scripts = [], prioritaire }) {
  const canon = `${site.domaine}${chemin}`;
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(court(description))}">
${site.apercuNonIndexe ? '<meta name="robots" content="noindex, nofollow">\n' : ""}<link rel="canonical" href="${canon}">
<meta name="theme-color" content="${theme === "noir" ? "#0a0a0a" : "#f7f3ec"}">
<link rel="preload" href="/fonts/cormorant-garamond-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans-400.woff2" as="font" type="font/woff2" crossorigin>
${prioritaire ? `<link rel="preload" href="${prioritaire}" as="image" fetchpriority="high">\n` : ""}<link rel="stylesheet" href="/css/style.css">
${styles.map((h) => `<link rel="stylesheet" href="${h}">\n`).join("")}<script>document.documentElement.classList.add("js")</script>
</head>
<body class="theme-${theme}${chemin === "/" ? " accueil" : ""}">
${entete(theme, courant)}
<main id="contenu" class="contenu">
${corps}
</main>
${chemin === "/" ? piedAccueil() : pied(theme)}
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
  console.log("page", chemin);
}

/* ---------- Accueil : sections 02 à 07 ---------- */
const typo = (t) => esc(t).replace(/ ([?!:»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) h\b/g, "$1\u00a0h");
const FLECHE = `<span class="cta__fleche">${ICONES.fleche}</span>`;
const cta = (niveau, texte, lien) => `<a class="cta cta--${niveau}" href="${lien}">${typo(texte)} ${FLECHE}</a>`;

const VIDE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
function image(nom, info, alt, tailles) {
  const jeu = (ext) => info.largeurs.map((l) => `/assets/accueil/${nom}-${l}.${ext} ${l}w`).join(", ");
  const repli = `/assets/accueil/${nom}-${info.largeurs[0]}.webp`;
  const commun = `sizes="${tailles}" width="${info.l}" height="${info.h}" alt="${esc(alt)}" decoding="async"`;
  return `<picture class="differe"><source type="image/avif" data-srcset="${jeu("avif")}" sizes="${tailles}"><img src="${VIDE}" data-src="${repli}" data-srcset="${jeu("webp")}" ${commun}></picture><noscript><span class="sans-script"><img src="${repli}" srcset="${jeu("webp")}" ${commun}></span></noscript>`;
}

function sectionsAccueil() {
  const galerie_ = lire("gallery.json");
  const stats = lire("stats.json");
  const refs = lire("references.json");
  const images = lire("images.json");
  const f = site.accueil.fondatrice;
  const c = site.accueil.contactFinal;

  const signature = `<section class="manifeste-scene" aria-label="Notre vision">
  <div class="manifeste">
    <h2 class="manifeste__titre">${typo(site.accueil.manifeste.titre)}</h2>
    <div class="manifeste__texte">
    <p class="manifeste__qui"><strong>${typo(site.accueil.manifeste.nom)}</strong> — ${typo(site.accueil.manifeste.role)}</p>
${site.accueil.manifeste.paragraphes.map((t) => `    <p>${typo(t)}</p>`).join("\n")}
    <p class="manifeste__devise">${site.accueil.manifeste.devise.split(/(?<=\.) /).map((p) => `<span>${typo(p)}</span>`).join(" ")}</p>
    <p class="manifeste__adn">${typo(site.accueil.manifeste.signature)}</p>
    <p>${cta("lien", f.bouton, "/a-propos/")}</p>
    </div>
  </div>
</section>`;

  const photos = galerie_.photos.filter((p) => images.photos[p.id]);
  const decor = images.decors.galerie;
  const jeuDecor = (ext) => decor.largeurs.map((l) => `/assets/accueil/decor-galerie-${l}.${ext} ${l}w`).join(", ");
  const position = (i) => { const d = i > photos.length / 2 ? i - photos.length : i; return Math.abs(d) > 2 ? (d < 0 ? "avant" : "apres") : String(d); };
  const action = photos.length >= 5 ? `<section class="galerie" aria-labelledby="t-galerie">
  <picture><source type="image/avif" srcset="${jeuDecor("avif")}" sizes="max(100vw, 178svh)"><img class="galerie__fond" src="/assets/accueil/decor-galerie-${decor.largeurs[0]}.webp" srcset="${jeuDecor("webp")}" sizes="max(100vw, 178svh)" width="${decor.l}" height="${decor.h}" alt="" fetchpriority="low"></picture>
  <div class="galerie__voile" aria-hidden="true"></div>
  <p class="galerie__accroche">${galerie_.accroche.map((l) => `<span>${typo(l)}</span>`).join(" ")}</p>
  <header class="galerie__intro" data-anime>
    <p class="galerie__surtitre">${typo(galerie_.surtitre)}</p>
    <h2 id="t-galerie">${typo(galerie_.titre)}</h2>
    <p class="galerie__sous">${typo(galerie_.sousTitre)}</p>
  </header>
  <div class="carrousel" data-anime role="region" aria-roledescription="carrousel" aria-label="Photographies de réalisations">
    <div class="carrousel__piste">
${photos.map((p, i) => { const info = images.photos[p.id]; return `      <a class="carte" href="/assets/accueil/${p.id}-${info.largeurs.at(-1)}.webp" data-pos="${position(i)}" data-legende="${esc(p.legende)}" style="--cadrage: ${p.cadrage}">${image(p.id, info, p.alt, "(max-width: 900px) 80vw, 45vw")}</a>`; }).join("\n")}
    </div>
    <div class="carrousel__commandes" hidden>
      <button type="button" data-recul aria-label="Photographie précédente">‹</button>
      <p class="carrousel__compte"></p>
      <button type="button" data-avance aria-label="Photographie suivante">›</button>
      <button type="button" class="carrousel__pause" data-pause>Pause</button>
    </div>
  </div>
  <p class="galerie__suite"><a class="galerie__bouton" href="${galerie_.lien}">${typo(galerie_.bouton)} ${FLECHE}</a></p>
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
</section>` : "";

  const chiffres = stats.chiffres.length ? `<section class="chiffres" aria-labelledby="t-chiffres">
  <svg class="chiffres__bande chiffres__bande--large" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="chiffres__surface" d="M0 66C230 6 450 108 770 70C1080 33 1250 6 1440 42V204C1210 168 1010 196 720 222C420 248 190 190 0 214Z"/><path class="chiffres__filet" d="M0 66C230 6 450 108 770 70C1080 33 1250 6 1440 42" vector-effect="non-scaling-stroke"/></svg>
  <svg class="chiffres__bande chiffres__bande--etroit" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="chiffres__surface" d="M0 22C230 2 450 36 770 24C1080 12 1250 2 1440 14V226C1210 214 1010 222 720 230C420 238 190 228 0 234Z"/><path class="chiffres__filet" d="M0 22C230 2 450 36 770 24C1080 12 1250 2 1440 14" vector-effect="non-scaling-stroke"/></svg>
  <div class="large chiffres__contenu">
    <h2 id="t-chiffres" class="sr-only">SJ Conseil en chiffres</h2>
    <ul class="chiffres__liste">
${stats.chiffres.map((x) => {
    const signe = x.prefixe.trim() === "≈";
    return `      <li>
        <p class="chiffres__valeur"><span class="chiffres__avant">${signe ? "" : esc(x.prefixe.trim())}</span>${signe ? `<span class="chiffres__signe">≈\u00a0</span>` : ""}${x.valeur}${x.suffixe ? `<span class="chiffres__apres">\u00a0${esc(x.suffixe.trim())}</span>` : ""}</p>
        <p class="chiffres__libelle">${typo(x.libelle)}</p>
      </li>`;
  }).join("\n")}
    </ul>
    <p class="chiffres__note">${typo(stats.note)}</p>
  </div>
</section>` : "";

  // Même surface optique pour chaque logo, sans déformation.
  const taille = (i) => {
    const r = i.l / i.h;
    const l = Math.round(Math.min(150, Math.sqrt((r < 1.2 ? 3600 : 4600) * r)));
    return `width="${l}" height="${Math.round(l / r)}"`;
  };
  const logos = refs.logos.filter((l) => images.logos[l.source]);
  const references = logos.length ? `<section class="alliances" aria-labelledby="t-alliances">
  <div class="large">
    <h2 id="t-alliances">${typo(refs.titre)}</h2>
    <ul class="logos">
${logos.map((l) => `      <li><img src="/assets/accueil/${images.logos[l.source].fichier}" ${taille(images.logos[l.source])} alt="${esc(l.nom)}" loading="lazy"></li>`).join("\n")}
    </ul>
  </div>
</section>` : "";

  const final = images.decors.final;
  const jeuFinal = (ext) => final.largeurs.map((l) => `/assets/accueil/decor-final-${l}.${ext} ${l}w`).join(", ");
  const contact = `<section class="suite" aria-labelledby="t-suite">
  <picture><source type="image/avif" srcset="${jeuFinal("avif")}" sizes="max(100vw, 1100px)"><img class="suite__decor" src="/assets/accueil/decor-final-${final.largeurs[0]}.webp" srcset="${jeuFinal("webp")}" sizes="max(100vw, 1100px)" width="${final.l}" height="${final.h}" alt="" loading="lazy"></picture>
  <div class="suite__contenu">
    <p class="suite__question">${typo(c.question)}</p>
    <h2 id="t-suite">${typo(c.titre)}</h2>
    <p class="suite__texte">${typo(c.texte)}</p>
    <p><a class="galerie__bouton" href="/contact/">${typo(c.bouton)} ${FLECHE}</a></p>
  </div>
  <svg class="suite__nuit" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="suite__fond" d="M0 70C250 20 520 142 860 112C1140 88 1270 30 1440 52V160H0Z"/><path class="suite__trait" d="M0 70C250 20 520 142 860 112C1140 88 1270 30 1440 52" vector-effect="non-scaling-stroke"/></svg>
</section>`;

  return [action, signature, chiffres, references, contact].filter(Boolean).join("\n\n");
}

function piedAccueil() {
  const lien = (t, h, ext) => `<li><a href="${esc(h)}"${ext ? ' rel="noopener noreferrer" target="_blank"' : ""}>${esc(t)}</a></li>`;
  return `<footer class="colophon">
  <div class="large colophon__grille">
    <div class="colophon__marque">
      <img src="/assets/logo-sjconseil-blanc.png" alt="SJ Conseil" width="261" height="135" loading="lazy">
      <p>Organisme de formation · Recrutement, carrières & formation · The Dark Lab</p>
    </div>
    <nav aria-labelledby="p-liens">
      <h2 id="p-liens">Liens utiles</h2>
      <ul>${lien("Formats pédagogiques", "/formats-pedagogiques/")}${lien("Pédagogie", "/pedagogie/")}${lien("Experts partenaires", "/experts-partenaires/")}${lien("FAQ", "/faq/")}</ul>
    </nav>
    <div>
      <h2>Coordonnées</h2>
      <ul>${lien("Contact", "/contact/")}${lien(site.email, `mailto:${site.email}`)}${lien("LinkedIn", site.linkedin, true)}</ul>
    </div>
    <nav aria-labelledby="p-legal">
      <h2 id="p-legal">Informations légales</h2>
      <ul>${lien("Mentions légales", "/mentions-legales/")}${lien("Politique de confidentialité", "/confidentialite/")}</ul>
    </nav>
  </div>
</footer>`;
}

/* ---------- 1. Accueil ---------- */
function accueil() {
  const a = site.accueil;
  const corps = `<h1 class="sr-only">${esc(a.titreCache)}</h1>
<section class="hero-accueil" aria-label="Choisir un univers">
  <div class="hero-accueil__in">
    <p class="mention">${esc(a.mention)}</p>
    <div class="portes">
      <a class="porte porte--lab" href="${a.porteDarkLab.lien}">
        <h2>${esc(a.porteDarkLab.titre)}</h2>
        <span class="porte__trait" aria-hidden="true"></span>
        <p>${esc(a.porteDarkLab.texte)}</p>
        <span class="porte__fleche" aria-hidden="true">${ICONES.fleche}</span>
      </a>
      <a class="porte porte--rh" href="${a.porteRh.lien}">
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
    description: "SJ Conseil, organisme de formation : The Dark Lab, expériences immersives sur l'IA, et formations en recrutement, carrières et développement des compétences.",
    theme: "ivoire", courant: "accueil", corps,
    styles: ["/css/accueil.css"], scripts: ["/js/accueil.js"], prioritaire: "/assets/fond-accueil.webp",
  });
}

/* ---------- 2. Galerie The Dark Lab ---------- */
function galerie() {
  const p = lab.presentation;
  const tuiles = lab.experiences.map((e) => {
    const contenu = `<h3>${esc(e.titre)}</h3><span class="tuile__barre" aria-hidden="true"></span>`;
    return `      <a class="tuile fond-${e.fond}" style="${styleTuile(e)}" href="/the-dark-lab/${e.slug}/">${contenu}</a>`;
  }).join("\n");
  const corps = `<section class="hero-lab" aria-labelledby="t-lab">
  <div class="hero-lab__in">
    <div>
      <p class="eyebrow">Les 6 expériences</p>
      <h1 id="t-lab">The Dark Lab</h1>
      <span class="trait" aria-hidden="true"></span>
    </div>
    <div class="cercle">
      <p class="eyebrow">${esc(p.signature)}</p>
      <p class="accroche">${esc(p.sousTitre)}</p>
    </div>
  </div>
</section>

<section aria-labelledby="t-six">
  <h2 id="t-six" class="sr-only">Les six expériences</h2>
  <div class="tuiles">
${tuiles}
  </div>
</section>

<section class="section">
  <div class="wrap bloc-texte">
    <div>${p.texte.map((t, i) => `<p${i === 0 ? ' class="sous-titre"' : ""}>${esc(t)}</p>`).join("\n")}</div>
    <div>
      <p class="signature">Comprendre. Maîtriser. Réinventer.</p>
      <p class="discret" style="margin-top:1.5rem">Les six expériences se répartissent en trois portes, comme sur la plateforme The Dark Lab : Comprendre, Maîtriser, Réinventer.</p>
      <p style="margin-top:1.75rem"><a class="btn btn--contour" href="${mail("Organiser une expérience The Dark Lab")}">Organiser une expérience ${ICONES.fleche}</a></p>
    </div>
  </div>
</section>`;
  page({
    chemin: "/the-dark-lab/",
    titre: "The Dark Lab : six expériences immersives sur l'IA | SJ Conseil",
    description: "Six expériences immersives pour comprendre les transformations en cours, expérimenter de nouvelles pratiques et développer les compétences de demain.",
    theme: "noir", courant: "lab", corps,
  });
}

/* ---------- 3. Page expérience ---------- */
function experience(e) {
  const corps = `<section class="fiche" aria-labelledby="t-exp">
  <div class="fiche__visuel fond-${e.fond}" style="--fond-visuel:var(--fond)">
    ${e.slug === "le-monde-a-change"
      ? `<img src="/assets/visuels/exp-${e.slug}.webp" alt="" width="760" height="726" style="object-position:35% 50%">`
      : `<img src="/assets/visuels/tuile-${e.slug}.webp" alt="" width="260" height="220">`}
  </div>
  <div class="fiche__contenu">
    <a class="retour" href="/the-dark-lab/" aria-label="Retour à toutes les expériences">${ICONES.retour}</a>
    <p class="eyebrow">Expérience</p>
    <h1 id="t-exp">${esc(e.titre)}</h1>
    <p class="sous-titre">${esc(e.accroche)}</p>
    ${e.resume ? `<p>${esc(e.resume)}</p>` : ""}
    <ul class="reperes" aria-label="En pratique">
      <li class="repere">${ICONES.onde}<span class="l1">${esc(e.format)}</span></li>
      <li class="repere">${ICONES.horloge}<span class="l1">${esc(e.duree)}</span></li>
${e.modalite ? `      <li class="repere">${ICONES.ecran}<span class="l1">${esc(e.modalite)}</span></li>\n` : ""}    </ul>
    <div class="actions">
      <a class="btn btn--contour" href="${mail("Organiser l'expérience " + e.titre)}">Organiser cette expérience ${ICONES.fleche}</a>
      <a class="lien-souligne" href="/the-dark-lab/">Voir les autres expériences</a>
    </div>
  </div>
</section>

<section class="section section--filet">
  <div class="wrap bloc-texte">
    <div>
      <h2>L'enjeu</h2>
      <p>${esc(e.enjeu)}</p>
      <h2 style="margin-top:2.5rem">L'expérience</h2>
${e.experience.map((t) => `      <p>${esc(t)}</p>`).join("\n")}
    </div>
    <div>
      <h2>Les compétences développées</h2>
      <ul class="liste-coches">
${e.competences.map((c) => `        <li>${ICONES.coche}<span>${esc(c)}</span></li>`).join("\n")}
      </ul>
      <p class="signature" style="margin-top:2.5rem">${esc(e.signature)}</p>
    </div>
  </div>
</section>`;
  page({
    chemin: `/the-dark-lab/${e.slug}/`,
    titre: `${e.titre} | The Dark Lab, SJ Conseil`,
    description: e.intro || `${e.accroche} ${e.resume}`,
    theme: "noir", courant: "lab", corps,
  });
}

/* ---------- 4. Les 3 familles RH ---------- */
function familles() {
  const p = rh.presentation;
  const blocs = rh.familles.map((f, i) => {
    const id = `liste-${f.slug}`;
    const lignes = f.thematiques.map((t) => `          <li><a href="/formations/${f.slug}/${t.slug}/"><strong>${esc(t.titre)}</strong><span>${esc(t.accroche)}</span></a></li>`).join("\n");
    const nb = f.thematiques.length;
    const ouvrir = `Voir les ${nb} thématiques`;
    const fermer = "Masquer les thématiques";
    return `      <section class="famille famille--${i + 1}" aria-labelledby="t-${f.slug}">
        <p class="famille__nom">${esc(f.nom)}</p>
        <h2 id="t-${f.slug}">${esc(f.titre)}</h2>
        <p>${esc(f.texte)}</p>
        <p><a class="lien-souligne" href="/formations/${f.slug}/">Voir toute la famille</a></p>
        <button class="btn btn--contour" type="button" data-famille-bouton aria-expanded="false" aria-controls="${id}" data-texte-ouvrir="${ouvrir}" data-texte-fermer="${fermer}">${ouvrir}</button>
        <ul class="liste-thematiques" id="${id}">
${lignes}
        </ul>
      </section>`;
  }).join("\n");
  const corps = `<section class="intro-rh">
  <div class="wrap">
    <p class="eyebrow">Recrutement, carrières & formation</p>
    <h1>${esc(p.titre)}</h1>
    <div class="corps">${p.texte.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
  </div>
</section>

<section class="section" style="padding-top:clamp(24px,4vw,48px)" aria-label="Les trois familles">
  <div class="wrap">
    <div class="familles">
${blocs}
    </div>
  </div>
</section>`;
  page({
    chemin: "/formations/",
    titre: "Recrutement, carrières & formation | SJ Conseil",
    description: "Trois familles de formations : recrutement, carrières et employabilité, formation et développement des compétences. Un seul catalogue, modulable selon vos besoins.",
    theme: "ivoire", courant: "rh", corps,
  });
}

/* ---------- 5. Page formation ---------- */
function formation(famille, thematique) {
  const fiche = rh.fiches[thematique.slug];
  const corps = `<section class="fiche" aria-labelledby="t-form">
  <div class="fiche__visuel">
    ${fiche.visuel === undefined
      ? `<img src="/assets/visuels/formation-${thematique.slug}.webp" alt="${esc(fiche.altVisuel)}" width="390" height="641" style="object-position:50% 80%">`
      : `<img src="/assets/fond-accueil.webp" alt="" width="1672" height="941" style="object-position:${fiche.visuel}">`}
  </div>
  <div class="fiche__contenu">
    <nav class="fil" aria-label="Fil d'Ariane">
      <ol>
        <li><a href="/formations/">Recrutement, carrières & formation</a></li>
        <li><a href="/formations/${famille.slug}/">${esc(famille.nom)}</a></li>
        <li><span aria-current="page">${esc(thematique.titre)}</span></li>
      </ol>
    </nav>
    <p class="eyebrow">${esc(famille.nom)}</p>
    <h1 id="t-form">${esc(thematique.titre)}</h1>
    <p class="sous-titre">${esc(fiche.sousTitre)}</p>
    ${fiche.paragraphe ? `<p>${esc(fiche.paragraphe)}</p>` : ""}
    <ul class="reperes" aria-label="En pratique">
${fiche.reperes.map((r) => `      <li class="repere">${ICONES[r.icone]}<span class="l1">${esc(r.ligne1)}</span><span class="l2">${esc(r.ligne2)}</span></li>`).join("\n")}
    </ul>
    <div class="deux-listes${fiche.competences ? "" : " deux-listes--seule"}">
      <div>
        <h2>Sujets abordés</h2>
        <ul class="liste-coches">
${fiche.sujets.map((s) => `          <li>${ICONES.coche}<span>${esc(s)}</span></li>`).join("\n")}
        </ul>
      </div>
${fiche.competences ? `      <div>
        <h2>Compétences développées</h2>
        <ul class="liste-coches">
${fiche.competences.map((s) => `          <li>${ICONES.coche}<span>${esc(s)}</span></li>`).join("\n")}
        </ul>
      </div>
` : ""}    </div>
    <div class="actions">
      <a class="btn btn--or" href="${mail("Demande de programme : " + thematique.titre)}">Demander un programme ${ICONES.fleche}</a>
      <a class="btn btn--contour" href="${mail("Échanger sur mon projet de formation")}">Échanger sur votre projet</a>
      <a class="lien-souligne" href="/formations/">Voir les autres formations</a>
    </div>
  </div>
</section>`;
  page({
    chemin: `/formations/${famille.slug}/${thematique.slug}/`,
    titre: `${thematique.titre} | SJ Conseil`,
    description: `${thematique.titre} : ${fiche.sousTitre} Formation modulable, en présentiel ou à distance.`,
    theme: "ivoire", courant: "rh", corps,
  });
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

function familleDetail(f, i) {
  const items = f.thematiques.map((t, n) => `      <li><a href="/formations/${f.slug}/${t.slug}/"><span class="num">${String(n + 1).padStart(2, "0")}</span><strong>${esc(t.titre)}</strong><span class="acc">${esc(t.accroche)}</span></a></li>`).join("\n");
  const corps = `<section class="intro-rh">
  <div class="wrap">
    <nav class="fil" aria-label="Fil d'Ariane"><ol><li><a href="/formations/">Recrutement, carrières & formation</a></li><li><span aria-current="page">${esc(f.nom)}</span></li></ol></nav>
    <p class="eyebrow" style="margin-top:1.5rem">${esc(f.nom)}</p>
    <h1>${esc(f.titre)}</h1>
    <div class="corps"><p>${esc(f.texte)}</p></div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <ul class="grille-thematiques">
${items}
    </ul>
  </div>
</section>
${ctaContact("Demander un programme")}`;
  page({
    chemin: `/formations/${f.slug}/`,
    titre: `${f.nom} | SJ Conseil`,
    description: `${f.titre} ${f.texte}`,
    theme: "ivoire", courant: "rh", corps,
  });
}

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

function aPropos() {
  const p = pg.aPropos;
  const corps = `<section class="section" style="padding-top:clamp(56px,8vw,104px)">
  <div class="wrap deux-colonnes">
    <div class="portrait-reserve"><span class="note-reserve">Emplacement réservé : photo authentique à fournir</span></div>
    <div>
      <p class="eyebrow">À propos</p>
      <h1 style="margin-top:1.25rem">${esc(p.titre)}</h1>
${p.textes.map((t) => `      <p style="margin-top:1.25rem">${esc(t)}</p>`).join("\n")}
      <p class="signature" style="margin-top:2rem">${esc(p.signature)}</p>
      <p style="margin-top:2rem"><a class="lien-souligne" href="${esc(site.linkedin)}" rel="noopener noreferrer" target="_blank">Retrouver Stéphanie sur LinkedIn</a></p>
      <p class="references-reserve" style="margin-top:2.5rem">À fournir par Stéphanie : ${p.afournir.map(esc).join(", ")}.</p>
    </div>
  </div>
</section>
${ctaContact()}`;
  page({ chemin: "/a-propos/", titre: "À propos de Stéphanie Beaufumé | SJ Conseil", description: p.textes[0], theme: "ivoire", courant: "apropos", corps });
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
  const p = pg.references;
  const corps = `${enteteGenerique("Références", p.titre, [p.intro])}
<section class="section" style="padding-top:0">
  <div class="wrap"><p class="references-reserve">${esc(p.note)}</p></div>
</section>
${ctaContact()}`;
  page({ chemin: "/references/", titre: "Références | SJ Conseil", description: p.intro, theme: "ivoire", courant: "references", corps });
}

function contact() {
  const p = pg.contact;
  const corps = `<section class="section" style="padding-top:clamp(56px,8vw,104px)">
  <div class="wrap">
    <p class="eyebrow">Contact</p>
    <h1 style="margin-top:1.25rem;max-width:14em">${esc(p.titre)}</h1>
    <div class="corps" style="margin-top:2rem;max-width:40em;display:grid;gap:1rem">${p.texte.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
    <div class="actions" style="margin-top:2.5rem;display:flex;flex-wrap:wrap;gap:1rem;align-items:center">
      <a class="btn btn--or" href="${mail("Contact depuis le site SJ Conseil")}">Envoyer un e-mail ${ICONES.fleche}</a>
      <a class="btn btn--contour" href="${esc(site.linkedin)}" rel="noopener noreferrer" target="_blank">LinkedIn</a>
    </div>
    <p class="discret petit" style="margin-top:2rem">${esc(site.email)} · ${esc(p.note)}</p>
  </div>
</section>`;
  page({ chemin: "/contact/", titre: "Contact | SJ Conseil", description: p.texte[0], theme: "ivoire", courant: "contact", corps });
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

accueil();
galerie();
lab.experiences.forEach(experience);
familles();
rh.familles.forEach((f, i) => { familleDetail(f, i); f.thematiques.forEach((t) => formation(f, t)); });
formats();
pedagogie();
aPropos();
experts();
references();
contact();
faq();
mentions();
confidentialite();
erreur();
technique();
