(() => {
  const f = document.getElementById("contact-form");
  if (!f) return;
  const merci = document.getElementById("contact-merci");
  const merciOrigine = merci.innerHTML;
  const sujetUrl = new URLSearchParams(location.search).get("sujet");
  const projet = f.elements.projet;
  if (sujetUrl && !projet.value) projet.value = `Sujet : ${sujetUrl.slice(0, 150)}\n\n`;
  const champs = [...f.querySelectorAll("input:not([type=hidden]):not([name=_gotcha]), textarea")];
  const msg = {
    nom: "Indiquez votre nom.", prenom: "Indiquez votre prénom.",
    email: "Indiquez une adresse e-mail valide.", projet: "Dites-moi quelques mots sur votre projet.",
  };
  const valide = (c) => {
    const v = c.value.trim();
    if (!c.required && !v) return "";
    if (!v) return msg[c.id];
    if (c.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return msg.email;
    return "";
  };
  const maj = (c, avecErreur) => {
    const bloc = c.closest(".ct-champ");
    bloc.classList.toggle("est-rempli", !!c.value.trim());
    const e = avecErreur ? valide(c) : "";
    bloc.classList.toggle("a-erreur", !!e);
    document.getElementById(`${c.id}-err`).textContent = e;
    c.setAttribute("aria-invalid", e ? "true" : "false");
  };
  const ajuster = () => { projet.style.height = "auto"; projet.style.height = `${projet.scrollHeight}px`; };
  champs.forEach((c) => {
    c.addEventListener("input", () => { maj(c, c.closest(".ct-champ").classList.contains("a-erreur")); if (c === projet) ajuster(); });
    c.addEventListener("blur", () => maj(c, true));
    maj(c, false);
  });
  ajuster();
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    champs.forEach((c) => maj(c, true));
    const premier = champs.find((c) => valide(c));
    if (premier) { premier.focus(); return; }
    const v = (n) => f.elements[n].value.trim();
    const corps = `Nom : ${v("nom")}\nPrénom : ${v("prenom")}\nEntreprise ou établissement : ${v("entreprise") || "—"}\nE-mail : ${v("email")}\n\n${v("projet")}`;
    const montrer = (texte) => {
      if (texte) merci.textContent = texte; else merci.innerHTML = merciOrigine;
      merci.hidden = false;
      merci.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const parMessagerie = () => {
      montrer();
      location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent(f.elements.sujet.value)}&body=${encodeURIComponent(corps)}`;
    };
    const envoi = f.dataset.envoi;
    if (!envoi) return parMessagerie();
    if (v("_gotcha")) return montrer("Merci, votre message est bien parti.");
    const bouton = f.querySelector(".ct-envoi");
    bouton.disabled = true;
    fetch(envoi, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ nom: v("nom"), prenom: v("prenom"), entreprise: v("entreprise"), email: v("email"), message: v("projet"), _subject: f.elements.sujet.value }),
    })
      .then((r) => { if (!r.ok) throw new Error(r.status); f.reset(); champs.forEach((c) => maj(c, false)); ajuster(); montrer("Merci, votre message est bien parti. Je vous réponds très vite."); })
      .catch(() => { bouton.disabled = false; parMessagerie(); })
      .finally(() => { bouton.disabled = false; });
  });
})();
