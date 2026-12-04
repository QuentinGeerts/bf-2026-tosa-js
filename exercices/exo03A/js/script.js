/*
  ### Partie A : Année bissextile

  Créer un site qui demande à l'utilisateur d'entrer une année.
  Le site devra déterminer s'il s'agit d'une année bissextile ou non.

  Créer les éléments suivants :
  - un `input` de type number
  - un bouton "Calculer"
  - une `div` avec comme id "resultat" avec comme valeur :
    - "L'année 2000 est une année bissextile"
    - "L'année 1998 n'est pas une année bissextile"

  Rappel :
  - Une année est bissextile si elle est divisible par 4 mais pas par 100.
  - Ou si elle est divisible par 400.

  Bissextile : 2000, 2024
  Non bissextile : 1998, 1700
*/

// Récupération des éléments HTML
const annee = document.getElementById("annee");
const btn = document.getElementById("btn");
const resultat = document.getElementById("resultat");

btn.onclick = () => {
  // La valeur d'un input est toujours un string → conversion en nombre
  const anneeValue = parseInt(annee.value);

  // "Divisible par" → le reste de la division (modulo) vaut 0
  const divisiblePar4 = anneeValue % 4 === 0;
  const divisiblePar100 = anneeValue % 100 === 0;
  const divisiblePar400 = anneeValue % 400 === 0;

  // (divisible par 4 ET pas par 100) OU divisible par 400
  const estBissextile = (divisiblePar4 && !divisiblePar100) || divisiblePar400;

  // Version en une seule ligne :
  // const estBissextile = (anneeValue % 4 === 0 && anneeValue % 100 !== 0) || anneeValue % 400 === 0;

  // Opérateur ternaire pour choisir le texte à afficher
  resultat.textContent = estBissextile
    ? `L'année ${anneeValue} est une année bissextile`
    : `L'année ${anneeValue} n'est pas une année bissextile`;
};

// Tests : 2000 → bissextile, 2024 → bissextile, 1998 → non, 1700 → non
