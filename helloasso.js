// Module de paiement HelloAsso chargé seulement au clic : tant que le visiteur ne l'a pas
// demandé, aucune connexion n'est faite à HelloAsso (ni à son service anti-robot Cloudflare).
// Sans JavaScript, le bouton reste masqué et le lien direct vers HelloAsso suffit.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-ha-src]").forEach(function (bloc) {
    var intro = bloc.querySelector(".js-ha-intro");
    var bouton = bloc.querySelector(".js-ha-load");
    bouton.hidden = false;
    bouton.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.id = "haWidget";
      iframe.title = "Formulaire de participation HelloAsso";
      iframe.src = bloc.getAttribute("data-ha-src");
      iframe.setAttribute("allowtransparency", "true");
      iframe.style.cssText = "width: 100%; height: 750px; border: none;";
      intro.replaceWith(iframe); // le lien direct reste affiché sous le formulaire
      iframe.focus();
    });
  });
});
