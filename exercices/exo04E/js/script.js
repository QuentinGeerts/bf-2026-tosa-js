/*
  ### Partie E : Le catalogue (DOM + callbacks)

  Reprendre le tableau `produits` de la partie C.

  Créer une page avec :
  - 3 boutons : "En stock", "Moins de 50 €", "Audio"
  - une `div` avec l'id `catalogue`
  - un paragraphe avec l'id `compteur`

  Au clic sur un bouton :
  - la `div` affiche les noms et les prix des produits correspondants,
    sous la forme : `Clavier (79.90 €) - Chaise (149.00 €) - ...`
  - le paragraphe affiche : `3 produit(s) trouvé(s)`

  Contraintes :
  - Réutiliser votre fonction `filtrer` de la partie C
  - Écrire une fonction `afficherProduits(liste)` qui s'occupe de l'affichage,
    et l'appeler depuis chaque bouton

  Bonus :
  - Un champ texte et un bouton "Rechercher" : le catalogue affiche les produits dont
    le nom contient le texte saisi, sans tenir compte des majuscules
  - Un champ "Prix maximum" : le bouton "Filtrer" affiche les produits dont le prix
    est inférieur ou égal à la valeur saisie
*/

const produits = [
  { nom: "Clavier", prix: 79.9, categorie: "informatique", stock: 12 },
  { nom: "Souris", prix: 29.99, categorie: "informatique", stock: 0 },
  { nom: "Chaise", prix: 149, categorie: "mobilier", stock: 4 },
  { nom: "Lampe", prix: 35.5, categorie: "mobilier", stock: 0 },
  { nom: "Casque", prix: 99, categorie: "audio", stock: 7 },
  { nom: "Enceinte", prix: 59.9, categorie: "audio", stock: 2 },
];

// Récupération des éléments HTML
const btnStock = document.getElementById("btn-stock");
const btnMoins50 = document.getElementById("btn-moins-50");
const btnAudio = document.getElementById("btn-audio");
const catalogue = document.getElementById("catalogue");
const compteur = document.getElementById("compteur");

// Fonction filtrer de la partie C (réutilisée telle quelle)
function filtrer(tableau, conditionFn) {
  const resultat = [];
  for (const element of tableau) {
    if (conditionFn(element)) resultat.push(element);
  }
  return resultat;
}

/**
 * Affiche une liste de produits dans le catalogue et met à jour le compteur.
 *
 * @param {Array} liste Les produits à afficher
 */
function afficherProduits(liste) {
  // 1. Construire un tableau de textes "Nom (prix €)"
  const textes = [];
  for (const produit of liste) {
    // toFixed(2) : toujours 2 décimales (79.9 → "79.90")
    textes.push(`${produit.nom} (${produit.prix.toFixed(2)} €)`);
  }

  // 2. Les assembler avec " - " entre chaque produit
  catalogue.textContent = textes.join(" - ");

  // 3. Mettre à jour le compteur
  compteur.textContent = `${liste.length} produit(s) trouvé(s)`;
}

// Chaque bouton filtre avec un callback différent, puis affiche le résultat
btnStock.onclick = () => {
  afficherProduits(filtrer(produits, (p) => p.stock > 0));
};

btnMoins50.onclick = () => {
  afficherProduits(filtrer(produits, (p) => p.prix < 50));
};

btnAudio.onclick = () => {
  afficherProduits(filtrer(produits, (p) => p.categorie === "audio"));
};

// [BONUS] Recherche par nom
const recherche = document.getElementById("recherche");
const btnRechercher = document.getElementById("btn-rechercher");

btnRechercher.onclick = () => {
  const texte = recherche.value.trim().toLowerCase();
  // On compare tout en minuscules : "cla" trouve "Clavier"
  afficherProduits(filtrer(produits, (p) => p.nom.toLowerCase().includes(texte)));
};

// [BONUS] Prix maximum
const prixMax = document.getElementById("prix-max");
const btnFiltrer = document.getElementById("btn-filtrer");

btnFiltrer.onclick = () => {
  const max = Number(prixMax.value);
  afficherProduits(filtrer(produits, (p) => p.prix <= max));
};
