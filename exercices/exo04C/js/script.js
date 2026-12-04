/*
  ### Partie C : Les callbacks

  1. Écrire une fonction `filtrer(tableau, conditionFn)` qui retourne un nouveau tableau
     avec uniquement les éléments pour lesquels `conditionFn` retourne `true`
  2. L'utiliser pour obtenir :
     - les produits en stock
     - les produits à moins de 50 €
     - les produits de la catégorie "audio"
     - les produits en stock ET à moins de 100 €

     Utiliser au moins une fois une fonction nommée, une fonction anonyme
     et une fonction fléchée comme callback.

  3. Écrire une fonction `compter(tableau, conditionFn)` qui retourne le nombre
     d'éléments qui respectent la condition, et l'utiliser pour compter
     les produits en rupture de stock.
*/

const produits = [
  { nom: "Clavier", prix: 79.9, categorie: "informatique", stock: 12 },
  { nom: "Souris", prix: 29.99, categorie: "informatique", stock: 0 },
  { nom: "Chaise", prix: 149, categorie: "mobilier", stock: 4 },
  { nom: "Lampe", prix: 35.5, categorie: "mobilier", stock: 0 },
  { nom: "Casque", prix: 99, categorie: "audio", stock: 7 },
  { nom: "Enceinte", prix: 59.9, categorie: "audio", stock: 2 },
];

// 1. La fonction filtrer

/**
 * Retourne un nouveau tableau avec les éléments qui respectent la condition.
 *
 * @param {Array} tableau Le tableau à filtrer
 * @param {Function} conditionFn Fonction qui reçoit un élément et retourne true ou false
 * @returns {Array} Les éléments pour lesquels conditionFn a retourné true
 */
function filtrer(tableau, conditionFn) {
  const resultat = [];

  for (const element of tableau) {
    // On appelle le callback : c'est lui qui décide si l'élément est gardé
    if (conditionFn(element)) {
      resultat.push(element);
    }
  }

  return resultat;
}

// 2. Utilisation de filtrer

// 2.1. Fonction NOMMÉE comme callback
function estEnStock(produit) {
  return produit.stock > 0;
}

const enStock = filtrer(produits, estEnStock); // sans parenthèses : on donne la fonction, on ne l'appelle pas
console.log("En stock :", enStock);

// 2.2. Fonction ANONYME comme callback
const moinsDe50 = filtrer(produits, function (produit) {
  return produit.prix < 50;
});
console.log("Moins de 50 € :", moinsDe50);

// 2.3. Fonction FLÉCHÉE comme callback
const audio = filtrer(produits, (produit) => produit.categorie === "audio");
console.log("Audio :", audio);

// 2.4. Deux conditions combinées avec &&
const enStockMoinsDe100 = filtrer(produits, (p) => p.stock > 0 && p.prix < 100);
console.log("En stock et moins de 100 € :", enStockMoinsDe100);

// Variante : réutiliser la fonction nommée dans la fonction fléchée
// const enStockMoinsDe100 = filtrer(produits, (p) => estEnStock(p) && p.prix < 100);

// 3. La fonction compter

/**
 * Retourne le nombre d'éléments qui respectent la condition.
 *
 * @param {Array} tableau Le tableau à parcourir
 * @param {Function} conditionFn Fonction qui reçoit un élément et retourne true ou false
 * @returns {number} Le nombre d'éléments pour lesquels conditionFn a retourné true
 */
function compter(tableau, conditionFn) {
  let compteur = 0;

  for (const element of tableau) {
    if (conditionFn(element)) compteur++;
  }

  return compteur;

  // Version courte, en réutilisant filtrer :
  // return filtrer(tableau, conditionFn).length;
}

const nbRuptures = compter(produits, (p) => p.stock === 0);
console.log("Produits en rupture de stock :", nbRuptures); // 2
