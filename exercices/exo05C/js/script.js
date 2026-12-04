// Partie 3 - Bonus : les tableaux associatifs

// Exercice 10 - La fiche d'un élève

// 1. Un tableau associatif s'écrit avec un objet : des clés (noms) → des valeurs
const eleve = {
  prenom: "Léa",
  age: 14,
  classe: "3B",
};

// 2. Deux façons de lire une valeur
console.log('eleve.prenom :>> ', eleve.prenom); // notation pointée
console.log('eleve["prenom"] :>> ', eleve["prenom"]); // notation crochets (clé en texte)

// 3. Anniversaire : on modifie la valeur de la clé "age"
eleve.age = eleve.age + 1; // ou eleve.age++;

// 4. Ajouter une clé : il suffit de lui donner une valeur
eleve.ville = "Liège";

// 5. Parcourir toutes les clés avec for...in
for (const cle in eleve) {
  // La clé est dans une variable → notation crochets obligatoire (eleve.cle ne marche pas)
  console.log(`${cle} : ${eleve[cle]}`);
}

/*
  Résultat :
  prenom : Léa
  age : 15
  classe : 3B
  ville : Liège
*/
