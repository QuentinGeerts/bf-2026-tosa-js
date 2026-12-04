// Partie 2 - Parcourir un tableau avec une boucle

// Exercice 6 - Afficher avec une boucle
let prenoms = ["Léa", "Tom", "Sarah", "Nabil", "Emma"];

// 1. Chaque prénom sur une ligne
for (let i = 0; i < prenoms.length; i++) {
  console.log(prenoms[i]);
}

// 2. Avec la position (l'index commence à 0, l'humain compte à partir de 1 → i + 1)
for (let i = 0; i < prenoms.length; i++) {
  console.log(`${i + 1} : ${prenoms[i]}`);
}


// Exercice 7 - La somme et la moyenne
let temperatures = [14, 17, 21, 19, 16, 22, 18];

// 1. La somme : un accumulateur qui démarre à 0
let somme = 0;
for (let i = 0; i < temperatures.length; i++) {
  somme = somme + temperatures[i]; // ou somme += temperatures[i];
}
console.log('somme :>> ', somme); // 127

// 2. La moyenne : somme / nombre d'éléments
let moyenne = somme / temperatures.length;

// 3. Affichage (pas encore d'arrondi)
console.log(`Température moyenne de la semaine : ${moyenne} °C`); // 18.142857142857142


// Exercice 8 - Le plus grand nombre
let scores = [45, 78, 12, 93, 61, 87];

// 1. On suppose que le premier est le plus grand…
let max = scores[0];
let indexMax = 0; // 3. Bonus : on retient aussi sa position

// … puis on le compare à tous les autres (on peut commencer à l'index 1)
for (let i = 1; i < scores.length; i++) {
  if (scores[i] > max) {
    max = scores[i];
    indexMax = i;
  }
}

// 2. Affichage
console.log('Score le plus élevé :>> ', max); // 93
console.log('Indice du score le plus élevé :>> ', indexMax); // 3


// Exercice 9 - Compter et filtrer
let ages = [12, 25, 17, 34, 8, 19, 15, 42];

// 1. Compter les majeurs
let nbMajeurs = 0;
for (let i = 0; i < ages.length; i++) {
  if (ages[i] >= 18) nbMajeurs++;
}
console.log(`Nombre de majeurs : ${nbMajeurs}`); // 4

// 2. Remplir un nouveau tableau avec les âges < 18
let mineurs = [];
for (let i = 0; i < ages.length; i++) {
  if (ages[i] < 18) {
    // mineurs.length = la première case libre à la fin du tableau
    mineurs[mineurs.length] = ages[i];
  }
}

// 3. Affichage
console.log(mineurs); // [12, 17, 8, 15]
