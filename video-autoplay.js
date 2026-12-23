// Lecture automatique de la vidéo du maillot uniquement sur grand écran.
// Sur mobile (ou si l'utilisateur demande moins d'animations), on affiche l'aperçu
// et rien n'est téléchargé tant que le visiteur n'appuie pas sur lecture (preload="none").
document.addEventListener("DOMContentLoaded", function () {
  var grandEcran = window.matchMedia("(min-width: 768px)").matches;
  var moinsAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!grandEcran || moinsAnimations) return;
  document.querySelectorAll("video.js-autoplay-desktop").forEach(function (video) {
    if (!video.getClientRects().length) return; // vidéo masquée (ex. après la collecte) : rien à télécharger
    video.muted = true; // requis par les navigateurs pour la lecture automatique
    var lecture = video.play();
    if (lecture && lecture.catch) lecture.catch(function () {}); // lecture refusée : l'aperçu reste affiché
  });
});
