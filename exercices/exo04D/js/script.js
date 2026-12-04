/*
  ### Partie D : La calculatrice (DOM)

  Créer une page avec :
  - deux champs `number` (nombre 1 et nombre 2)
  - 4 boutons : `+`, `-`, `×`, `÷`
  - une `div` avec l'id `resultat`

  Contraintes :
  - Une fonction par opération (`addition`, `soustraction`, `multiplication`, `division`)
  - Une seule fonction `calculer(operationFn)` qui :
    1. récupère les deux valeurs et les convertit en nombres
    2. appelle `operationFn` avec ces deux valeurs
    3. affiche le résultat dans la `div`
  - Chaque bouton appelle `calculer` en lui donnant la bonne fonction
  - La fonction `division` lance une erreur (`throw`) si le deuxième nombre vaut 0.
    Dans `calculer`, l'erreur est attrapée (`try...catch`) et le message d'erreur
    s'affiche dans la `div` à la place du résultat.
*/

// Récupération des éléments HTML
const nombre1 = document.getElementById("nombre1");
const nombre2 = document.getElementById("nombre2");
const btnAddition = document.getElementById("btn-addition");
const btnSoustraction = document.getElementById("btn-soustraction");
const btnMultiplication = document.getElementById("btn-multiplication");
const btnDivision = document.getElementById("btn-division");
const resultat = document.getElementById("resultat");

// 1. Une fonction par opération

function addition(a, b) {
  return a + b;
}

function soustraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error("Division par zéro impossible");
  }
  return a / b;
}

// 2. Une seule fonction calculer, qui reçoit l'opération en paramètre (callback)

/**
 * Récupère les deux nombres, applique l'opération et affiche le résultat.
 *
 * @param {Function} operationFn L'opération à appliquer (addition, soustraction…)
 */
function calculer(operationFn) {
  // 2.1. Récupérer les valeurs et les convertir (value est toujours un string)
  const a = Number(nombre1.value);
  const b = Number(nombre2.value);

  try {
    // 2.2. Appeler l'opération reçue en paramètre
    const res = operationFn(a, b);
    // 2.3. Afficher le résultat
    resultat.textContent = `Résultat : ${res}`;
  } catch (error) {
    // Une erreur lancée par throw (ex. division par 0) arrive ici
    resultat.textContent = error.message;
  }
}

// 3. Chaque bouton appelle calculer avec la bonne fonction
// On passe la fonction SANS parenthèses : c'est calculer qui l'appellera
btnAddition.onclick = () => calculer(addition);
btnSoustraction.onclick = () => calculer(soustraction);
btnMultiplication.onclick = () => calculer(multiplication);
btnDivision.onclick = () => calculer(division);
