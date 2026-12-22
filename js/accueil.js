(() => {
  // Raccord : le décor de la galerie prolonge la bannière, à la même échelle et au même alignement.
  const hero = document.querySelector(".hero-accueil");
  const scene = document.querySelector(".galerie");
  if (hero && scene) {
    const caler = () => {
      const { width: l, height: h, bottom } = hero.getBoundingClientRect();
      const style = getComputedStyle(hero);
      const [px, py] = style.backgroundPosition.split(",")[0].split(" ").map((v) => (v === "center" ? 0.5 : parseFloat(v) / 100));
      const taille = style.backgroundSize.split(",")[0].split(" ");
      const echelle = taille[0] === "cover" ? Math.max(l / 1672, h / 941)
        : taille[0] === "auto" ? (h * parseFloat(taille[1])) / 100 / 941
        : (l * parseFloat(taille[0])) / 100 / 1672;
      // Les deux images se superposent en fondu sur le bas de la bannière, là où il n'y a ni texte ni bouton.
      const contenu = Math.max(...[...hero.querySelectorAll("a, p, h1, button")].map((e) => e.getBoundingClientRect().bottom));
      const fondu = Math.max(0, Math.min(bottom - contenu - 8, 170 * echelle));
      scene.style.setProperty("--fondu", `${fondu}px`);
      scene.style.setProperty("--g-l", `${1672 * echelle}px`);
      scene.style.setProperty("--g-x", `${(l - 1672 * echelle) * px}px`);
      scene.style.setProperty("--g-y", `${684 * echelle + (h - 941 * echelle) * py - h}px`);
    };
    caler();
    document.fonts?.ready.then(caler);
    if ("ResizeObserver" in window) new ResizeObserver(caler).observe(hero);
  }

  const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const charger = (cadre) => {
    cadre.querySelectorAll("[data-srcset]").forEach((e) => { e.srcset = e.dataset.srcset; });
    cadre.querySelectorAll("[data-src]").forEach((e) => { e.src = e.dataset.src; });
  };
  const differees = document.querySelectorAll("picture.differe:not(.carte picture)");
  if ("IntersectionObserver" in window) {
    const proches = new IntersectionObserver((entrees) => {
      entrees.filter((e) => e.isIntersecting).forEach((e) => {
        proches.unobserve(e.target);
        charger(e.target.querySelector("picture.differe"));
      });
    }, { rootMargin: "400px 0px" });
    differees.forEach((p) => {
      proches.observe(p.parentElement);
    });
  } else {
    differees.forEach(charger);
  }

  if (!calme && "IntersectionObserver" in window) {
    const contenu = document.getElementById("contenu");

    const voir = new IntersectionObserver((entrees) => {
      entrees.filter((e) => e.isIntersecting).forEach((e) => {
        e.target.classList.add("est-vu");
        voir.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });

    contenu.classList.add("pret");

    contenu.querySelectorAll("[data-anime]").forEach((el) => voir.observe(el));
  }

  const carrousel = document.querySelector(".carrousel");
  const boite = document.querySelector(".visionneuse");
  if (!carrousel || !boite) return;
  const cartes = [...carrousel.querySelectorAll(".carte")];
  const total = cartes.length;
  const commandes = carrousel.querySelector(".carrousel__commandes");
  const compte = commandes.querySelector(".carrousel__compte");
  const pause = commandes.querySelector("[data-pause]");
  const modale = typeof boite.showModal === "function";
  let actif = 0;
  let proche = false;
  let visible = false;
  let survol = false;
  let enPause = calme;
  let minuterie;
  let portee = window.matchMedia("(max-width: 900px)").matches ? 1 : 2;

  const ecart = (i) => ((i - actif + total + total / 2) % total) - total / 2;
  const placer = () => {
    cartes.forEach((carte, i) => {
      const d = Math.trunc(ecart(i));
      carte.dataset.pos = Math.abs(d) > 2 ? (d < 0 ? "avant" : "apres") : String(d);
      carte.tabIndex = d === 0 ? 0 : -1;
      carte.setAttribute("aria-hidden", Math.abs(d) > 2 ? "true" : "false");
      const image = carte.querySelector("picture.differe");
      if (proche && image && Math.abs(d) <= portee) charger(image);
    });
    compte.textContent = `${actif + 1} / ${total}`;
  };

  const programmer = () => {
    clearTimeout(minuterie);
    if (enPause || !visible || survol || boite.open || document.hidden) return;
    minuterie = setTimeout(() => { actif = (actif + 1) % total; portee = 3; placer(); programmer(); }, 6500);
  };
  const arreter = (etat) => {
    enPause = etat;
    pause.textContent = etat ? "Lecture" : "Pause";
    programmer();
  };
  const aller = (n) => {
    const avaitFocus = cartes.includes(document.activeElement);
    actif = (n + total) % total;
    portee = 3;
    arreter(true);
    placer();
    if (avaitFocus) cartes[actif].focus({ preventScroll: true });
  };

  commandes.hidden = false;
  if (calme) pause.style.display = "none";
  placer();
  commandes.querySelector("[data-recul]").addEventListener("click", () => aller(actif - 1));
  commandes.querySelector("[data-avance]").addEventListener("click", () => aller(actif + 1));
  pause.addEventListener("click", () => arreter(!enPause));
  carrousel.addEventListener("keydown", (e) => {
    const cible = { ArrowLeft: actif - 1, ArrowRight: actif + 1, Home: 0, End: total - 1 }[e.key];
    if (cible === undefined) return;
    e.preventDefault();
    aller(cible);
  });
  const piste = carrousel.querySelector(".carrousel__piste");
  piste.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { survol = true; programmer(); } });
  piste.addEventListener("pointerleave", () => { survol = false; programmer(); });
  carrousel.addEventListener("focusin", () => { survol = true; programmer(); });
  carrousel.addEventListener("focusout", () => { survol = false; programmer(); });
  document.addEventListener("visibilitychange", programmer);

  // Glissement à la souris ou au doigt, sans gêner le défilement vertical.
  let depart = null;
  let glisse = false;
  piste.addEventListener("dragstart", (e) => e.preventDefault());
  piste.addEventListener("pointerdown", (e) => { depart = e.clientX; glisse = false; });
  window.addEventListener("pointerup", (e) => {
    if (depart === null) return;
    const delta = e.clientX - depart;
    depart = null;
    if (Math.abs(delta) < 40) return;
    glisse = true;
    aller(actif + (delta < 0 ? 1 : -1));
    setTimeout(() => { glisse = false; }, 50);
  });
  piste.addEventListener("pointercancel", () => { depart = null; });

  let rang = 0;
  const img = boite.querySelector("img");
  const montrer = (n) => {
    rang = (n + total) % total;
    img.src = cartes[rang].href;
    img.alt = cartes[rang].querySelector("img").alt;
    boite.querySelector(".visionneuse__legende").textContent = cartes[rang].dataset.legende;
    boite.querySelector(".visionneuse__compte").textContent = `${rang + 1} sur ${total}`;
  };

  cartes.forEach((carte, i) => carte.addEventListener("click", (e) => {
    if (glisse) { e.preventDefault(); return; }
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (i !== actif) { e.preventDefault(); aller(i); return; }
    if (!modale) return;
    e.preventDefault();
    montrer(i);
    boite.showModal();
    boite.querySelector("[data-fermer]").focus();
    programmer();
  }));

  boite.querySelector("[data-precedent]").addEventListener("click", () => montrer(rang - 1));
  boite.querySelector("[data-suivant]").addEventListener("click", () => montrer(rang + 1));
  boite.querySelector("[data-fermer]").addEventListener("click", () => boite.close());
  boite.addEventListener("click", (e) => { if (e.target === boite) boite.close(); });
  boite.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") montrer(rang - 1);
    if (e.key === "ArrowRight") montrer(rang + 1);
    if (e.key !== "Tab") return;
    const boutons = [...boite.querySelectorAll("button")];
    const premier = boutons[0];
    const dernier = boutons.at(-1);
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  });
  boite.addEventListener("close", () => {
    actif = rang;
    placer();
    cartes[actif].focus({ preventScroll: true });
    programmer();
  });

  if ("IntersectionObserver" in window) {
    const approche = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      approche.disconnect();
      proche = true;
      placer();
    }, { rootMargin: "100px 0px" });
    approche.observe(carrousel);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; programmer(); }, { threshold: 0.45 }).observe(carrousel);
  } else {
    proche = true;
    placer();
  }
})();

// Frise de logos : défilement très lent, arrêté au survol, au focus, au toucher ou par le bouton.
(() => {
  const cadre = document.querySelector("[data-defile]");
  if (!cadre || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fenetre = cadre.querySelector(".defile__fenetre");
  const piste = cadre.querySelector(".defile__piste");
  const pause = cadre.querySelector("[data-pause]");
  const largeur = piste.scrollWidth;
  [...piste.children].forEach((li) => {
    const copie = li.cloneNode(true);
    copie.setAttribute("aria-hidden", "true");
    piste.appendChild(copie);
  });
  let arret = false, retenu = false, position = 0, avant = null, reprise;
  const avancer = (t) => {
    const ecoule = avant === null ? 0 : Math.min(t - avant, 100);
    avant = t;
    if (!arret && !retenu) {
      if (Math.abs(fenetre.scrollLeft - position) > 2) position = fenetre.scrollLeft;
      position = (position + ecoule * 0.022) % largeur;
      fenetre.scrollLeft = position;
    }
    requestAnimationFrame(avancer);
  };
  pause.hidden = false;
  pause.addEventListener("click", () => { arret = !arret; pause.textContent = arret ? "Lecture" : "Pause"; });
  fenetre.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") retenu = true; });
  fenetre.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") retenu = false; });
  fenetre.addEventListener("focusin", () => { retenu = true; });
  fenetre.addEventListener("focusout", () => { retenu = false; });
  fenetre.addEventListener("touchstart", () => { clearTimeout(reprise); retenu = true; }, { passive: true });
  fenetre.addEventListener("touchend", () => { reprise = setTimeout(() => { retenu = false; }, 4000); }, { passive: true });
  requestAnimationFrame(avancer);
})();

// Chiffres clés : apparition décalée, les volumes annuels se comptent.
(() => {
  const bloc = document.querySelector(".frise-chiffres");
  if (!bloc || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  bloc.classList.add("a-venir");
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    bloc.classList.remove("a-venir");
    bloc.querySelectorAll(".chiffre__valeur").forEach((v) => {
      const texte = v.textContent;
      const m = texte.match(/^(≈ )(\d+)(.*)$/);
      if (!m) return;
      const depart = performance.now();
      const pas = (t) => {
        const k = Math.min((t - depart) / 1400, 1);
        v.textContent = k < 1 ? m[1] + Math.round(m[2] * (1 - (1 - k) ** 3)) + m[3] : texte;
        if (k < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    });
  }, { threshold: 0.4 }).observe(bloc);
})();
