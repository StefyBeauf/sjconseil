(() => {
  const f = document.getElementById("contact-form");
  if (!f) return;
  const merci = document.getElementById("contact-merci");
  const sujetUrl = new URLSearchParams(location.search).get("sujet");
  const projet = f.elements.projet;
  if (sujetUrl && !projet.value) projet.value = `Sujet : ${sujetUrl.slice(0, 150)}\n\n`;
  if (sujetUrl) f.elements.sujet.value = /dark lab|expérience/i.test(sujetUrl) ? "Expérience The Dark Lab" : /formation/i.test(sujetUrl) ? "Formation" : "";
  const champs = [...f.querySelectorAll("input:not([type=hidden]):not([name=_gotcha]), textarea, select")];
  const msg = {
    nom: "Indiquez votre nom.", prenom: "Indiquez votre prénom.",
    email: "Indiquez une adresse e-mail valide.", organisation: "Choisissez votre type d'organisation.", sujet: "Choisissez le sujet de votre demande.", projet: "Dites-moi quelques mots sur votre projet.",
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
    bloc.classList.toggle("est-rempli", c.tagName === "SELECT" || !!c.value.trim());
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
    const montrer = (texte) => {
      merci.textContent = texte;
      merci.hidden = false;
      merci.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const echec = () => montrer(`Votre message n'a pas pu être envoyé. Votre texte est conservé : réessayez, ou écrivez à ${f.dataset.mail} (06 59 68 45 58).`);
    const bouton = f.querySelector(".ct-envoi");
    bouton.disabled = true;
    merci.hidden = true;
    fetch(f.dataset.envoi, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ nom: v("nom"), prenom: v("prenom"), entreprise: v("entreprise"), email: v("email"), telephone: v("telephone"), organisation: v("organisation"), sujet: v("sujet"), message: v("projet"), _gotcha: v("_gotcha") }),
    })
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        f.reset();
        champs.forEach((c) => maj(c, false));
        ajuster();
        montrer("Merci pour votre message. Votre demande a bien été transmise. Je reviendrai vers vous dans les meilleurs délais. Stéphanie Beaufumé");
      })
      .catch(echec)
      .finally(() => { bouton.disabled = false; });
  });
})();
