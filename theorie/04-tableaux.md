# Les tableaux

> Démo : [`algorithmique/demo07-tableaux`](../demonstrations/algorithmique/demo07-tableaux)

Un tableau range plusieurs valeurs dans une seule variable, chacune repérée par sa position (son index). C'est la structure de base pour stocker une liste : prénoms, produits, notes…

## Déclarer un tableau

**Définition** — On crée un tableau avec des crochets `[]` (écriture préférée) ou avec le constructeur `new Array()`. On peut le remplir dès sa création.

**Syntaxe**

```js
const monTableau1 = [];              // vide (♥)
const monTableau2 = new Array();     // vide, avec le constructeur

const prenoms = ["Sophie", "Zenabou", "Azrael", "Kazem", "Zineddine"];
const monTableau4 = new Array(10);   // 10 cases VIDES
```

**À retenir**

- `new Array(10)` ne crée pas un tableau contenant `10` mais un tableau de 10 cases vides. Préfère `[]`.
- Un tableau déclaré avec `const` peut quand même être modifié (ajout, suppression) : c'est la variable qui ne peut pas changer de tableau.

📚 [MDN – `Array`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array)

## La propriété `length`

**Définition** — `length` donne le nombre d'éléments du tableau.

**Syntaxe**

```js
tableau.length

monTableau1.length;  // 0
prenoms.length;      // 5
```

**À retenir**

- Le dernier élément est à l'index `length - 1` : `prenoms[prenoms.length - 1]`.
- Écrire à l'index `length` ajoute un élément à la fin : `courses[courses.length] = "beurre"`.

📚 [MDN – `Array.prototype.length`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/length)

## Lire et modifier un élément

**Définition** — L'opérateur d'indexation `[]` accède à un élément par sa position, en lecture comme en écriture. Les index commencent à `0`.

**Syntaxe**

```js
tableau[index]           // lecture
tableau[index] = valeur  // écriture

prenoms[0];              // "Sophie"
prenoms[0] = "Siham";    // remplace le premier élément
```

**À retenir**

- Index valides : de `0` à `length - 1`. En dehors (`[5]`, `[-5]`, `[9999]`), on obtient `undefined`, sans erreur.
- Le type et la taille sont dynamiques : on peut mélanger les types et écrire à `[9999]` (les cases intermédiaires restent vides).

📚 [MDN – Collections indexées](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Indexed_collections)

## Les tableaux associatifs

**Définition** — Un tableau associatif associe une **clé** (un texte) à une valeur, au lieu d'un index numéroté. En JavaScript, on utilise pour cela un **objet**.

**Syntaxe**

```js
const platsSemaine = [];
platsSemaine["lundi"] = "Sandwich";
platsSemaine["jeudi"] = "Steak frites";

platsSemaine["jeudi"];                // "Steak frites"
platsSemaine.jeudi;                   // même chose, notation objet
platsSemaine.length;                  // 0 !
Object.keys(platsSemaine).length;     // 2
```

**À retenir**

- Les clés texte ne sont pas comptées dans `length` : utilise `Object.keys(…).length`.
- `Object.keys()` renvoie la liste des clés, `Object.values()` celle des valeurs.
- Pour une structure clé / valeur, préfère un objet : `const eleve = { prenom: "Léa", age: 15 }`.

📚 [MDN – `Object.keys()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/keys)

## Copier un tableau : `Array.from`

**Définition** — Une variable tableau contient une **référence** vers le tableau, pas le tableau lui-même. `Array.from()` (méthode **statique**, appelée sur `Array`) crée un nouveau tableau avec les mêmes éléments.

**Syntaxe**

```js
const copie = Array.from(monTableau3);
copie == monTableau3;    // false : deux tableaux différents

const copie2 = monTableau3;
copie2 == monTableau3;   // true : même tableau, deux noms
```

**À retenir**

- `copie2 = monTableau3` ne copie rien : modifier `copie2` modifie aussi `monTableau3`.
- Méthode **statique** : `Array.from(…)`. Méthode d'**instance** : `monTableau3.toSorted()`.
- `==` compare les références des tableaux, pas leur contenu.

📚 [MDN – `Array.from()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/from)

## Parcourir un tableau

**Définition** — Toutes les boucles permettent de parcourir un tableau élément par élément. `for` donne l'index, `for…of` donne directement les valeurs.

**Syntaxe**

```js
for (let i = 0; i < monTableau3.length; i++) {
  console.log(i, monTableau3[i]);
}

for (const valeur of monTableau3) {
  console.log(valeur);
}
```

**À retenir**

- Condition d'arrêt : `i < tableau.length` (ou `i <= tableau.length - 1`).
- `for…in` parcourt les index (en `string`), `for…of` les valeurs.
- Évite d'ajouter ou de retirer des éléments pendant un `for…of` sur le même tableau.

📚 [MDN – `for...of`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of)

## Ajouter : `push` et `unshift`

**Définition** — `push()` ajoute un ou plusieurs éléments à la **fin** du tableau, `unshift()` au **début**. Les deux renvoient la nouvelle longueur.

**Syntaxe**

```js
const t1 = [1, 2, 3];
t1.push(4);          // [1, 2, 3, 4]
t1.push(5, 6, 7);    // plusieurs d'un coup
t1.unshift(-1, 0);   // [-1, 0, 1, 2, 3, …]
```

📚 [MDN – `Array.prototype.push()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push)

## Retirer : `pop` et `shift`

**Définition** — `pop()` retire le **dernier** élément, `shift()` le **premier**. Les deux renvoient l'élément retiré (ou `undefined` si le tableau est vide).

**Syntaxe**

```js
let removedItem = t1.pop();   // retire et renvoie le dernier
removedItem = t1.shift();     // retire et renvoie le premier
```

📚 [MDN – `Array.prototype.pop()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/pop)

## Insérer, remplacer, supprimer : `splice`

**Définition** — `splice(debut, nbASupprimer, ...elementsAInserer)` modifie le tableau à n'importe quelle position : il supprime des éléments et/ou en insère. Il renvoie le tableau des éléments supprimés.

**Syntaxe**

```js
tableau.splice(debut, nbElements, ...items)

const t2 = [1, 2, 3];
t2.splice(t2.length, 0, 4, 5);  // comme push
t2.splice(0, 1);                // comme shift
t2.splice(3, 0, 2.5);           // insère 2.5 à l'index 3
t2.splice(4, 1, 2.6);           // remplace l'élément d'index 4
```

**À retenir**

- `nbElements = 0` → insertion pure ; `nbElements = 1` + un item → remplacement.
- `splice` modifie le tableau d'origine.

📚 [MDN – `Array.prototype.splice()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)

## Trier : `sort` et `toSorted`

**Définition** — `sort()` trie le tableau **d'origine** ; `toSorted()` renvoie une **copie** triée et laisse l'original intact. Sans paramètre, le tri est alphabétique ; une fonction de comparaison permet un tri numérique.

**Syntaxe**

```js
const t3 = [170, 50, 9, 1_500_000];

t3.toSorted();                  // tri alphabétique : [1500000, 170, 50, 9]
t3.toSorted((a, b) => a - b);   // tri croissant : [9, 50, 170, 1500000]
```

**À retenir**

- Par défaut, les nombres sont triés **comme du texte** : `170` passe avant `50`.
- `(a, b) => a - b` trie par ordre croissant, `(a, b) => b - a` par ordre décroissant.
- Les majuscules passent avant les minuscules dans le tri alphabétique (`"Bienvenue"` avant `"bonjour"`).

📚 [MDN – `Array.prototype.toSorted()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)

## Inverser : `reverse` et `toReversed`

**Définition** — `reverse()` inverse l'ordre des éléments du tableau d'origine ; `toReversed()` renvoie une copie inversée.

**Syntaxe**

```js
const t6 = [1, 2, 3, 4, 5];
t6.toReversed();   // [5, 4, 3, 2, 1], t6 inchangé
t6.reverse();      // t6 devient [5, 4, 3, 2, 1]
```

**À retenir**

- Même logique que `sort` / `toSorted` : les méthodes `to…` ne modifient pas l'original.

📚 [MDN – `Array.prototype.reverse()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse)

## Réduire : `reduce`

**Définition** — `reduce()` combine tous les éléments en une seule valeur (une somme, un maximum…). Le callback reçoit l'**accumulateur** (le résultat en cours) et l'élément courant ; le deuxième argument de `reduce` est la valeur de départ.

**Syntaxe**

```js
tableau.reduce((accumulateur, valeur) => nouvelAccumulateur, valeurInitiale)

const somme = values.reduce((acc, valeur) => acc + valeur, 0);
```

**À retenir**

- C'est l'équivalent d'une boucle avec un accumulateur (`let total = 0; for (…) total += valeur;`).
- La valeur initiale compte : pour une somme, pars de `0`.

📚 [MDN – `Array.prototype.reduce()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)

## Transformer : `map`

**Définition** — `map()` crée un **nouveau** tableau de même longueur, où chaque élément est le résultat du callback appliqué à l'élément d'origine.

**Syntaxe**

```js
const nouveau = tableau.map((element) => transformation);

const valuesWithReduction = values.map((value) => value * 0.5);
const noms = personnes.map((p) => ({ nomComplet: p.nom + " " + p.prenom }));
```

**À retenir**

- Le callback doit **retourner** une valeur : avec des accolades, n'oublie pas le `return`.
- Pour renvoyer un objet sans `return`, entoure-le de parenthèses : `p => ({ … })`.

📚 [MDN – `Array.prototype.map()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/map)

## Vider un tableau

**Définition** — Pour vider un tableau sans en créer un nouveau, on supprime tous ses éléments avec `splice`, ou on remet sa longueur à `0`.

**Syntaxe**

```js
t7.splice(0, t7.length);
t7.length = 0;   // astuce : vide le tableau
```

**À retenir**

- Ces deux méthodes vident le tableau existant : toutes les variables qui y font référence voient un tableau vide.

📚 [MDN – `Array.prototype.length`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/length)
