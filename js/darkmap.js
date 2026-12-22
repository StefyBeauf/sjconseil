// The Dark Map : une intention éclaire ses expériences et dessine ses trajectoires ; un second clic la désélectionne.
(function () {
  var racine = document.querySelector("[data-darkmap]");
  if (!racine) return;
  var boutons = racine.querySelectorAll("[data-intention]");
  var texte = racine.querySelector("[data-explication]");
  function choisir(id) {
    boutons.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.intention === id ? "true" : "false"); });
    if (id) { racine.setAttribute("data-intention-active", id); texte.textContent = racine.querySelector('[data-intention="' + id + '"]').dataset.texte; }
    else { racine.removeAttribute("data-intention-active"); texte.textContent = texte.dataset.aide; }
  }
  boutons.forEach(function (b) {
    b.addEventListener("click", function () { choisir(b.getAttribute("aria-pressed") === "true" ? null : b.dataset.intention); });
  });
})();
