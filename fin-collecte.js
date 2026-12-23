// Fin de la collecte « Votre nom sur notre maillot », ouverte jusqu'au 31 décembre 2026.
// À partir du 1er janvier 2027 (heure du visiteur), ajoute la classe « collecte-terminee » sur <html>.
// style.css masque alors les éléments [data-collecte] (campagne, lien Boutique du menu)
// et affiche les éléments [data-apres-collecte] (message de remerciement de la page Boutique).
// Chargé dans <head>, avant l'affichage : la campagne n'apparaît pas, même brièvement.
// Sans JavaScript, la page reste telle qu'elle était pendant la collecte.
// Une fois la collecte passée, ce script et les blocs [data-collecte] peuvent être supprimés.
if (new Date() >= new Date(2027, 0, 1)) {
  document.documentElement.classList.add("collecte-terminee");
}
