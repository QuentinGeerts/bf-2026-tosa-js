# Les fonctions

> Démo : [`algorithmique/demo06-fonctions`](../demonstrations/algorithmique/demo06-fonctions)

Une fonction stocke des instructions sous un nom pour pouvoir les réutiliser à tout moment. Les fonctions évitent de répéter du code, le découpent en petites tâches et, passées en paramètre (callbacks), rendent le code très flexible.

## Déclarer et appeler une fonction

**Définition** — On **déclare** une fonction une fois avec `function`, puis on l'**appelle** (on l'invoque) autant de fois que nécessaire avec son nom suivi de parenthèses. Une fonction qui ne renvoie rien s'appelle aussi une **procédure**.

**Syntaxe**

```js
function nomFonction(parametre, …) {
  // instructions
  [return expression;]
}

function direBonjour() {
  console.log("Bonjour !");
}

direBonjour(); // appel
```

**À retenir**

- Sans les parenthèses, la fonction n'est pas exécutée : `direBonjour` désigne la fonction elle-même.
- Une **méthode** est une fonction qui appartient à un objet (`console.log`, `tableau.push`).

📚 [MDN – Fonctions](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Functions)

## Paramètres et arguments

**Définition** — Un **paramètre** est une variable locale de la fonction, déclarée entre ses parenthèses. L'**argument** est la valeur qu'on lui donne au moment de l'appel.

**Syntaxe**

```js
function direBonjourA(prenom) {          // paramètre
  console.log(`Bonjour ${prenom} !`);
}

direBonjourA("Azraël");                  // argument
direBonjourDeA("Siham", "Samir");        // plusieurs arguments, dans l'ordre
```

**À retenir**

- Les arguments sont associés aux paramètres **dans l'ordre**.
- Un paramètre n'existe qu'à l'intérieur de la fonction.

📚 [MDN – `function`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/function)

## Les paramètres facultatifs

**Définition** — Un paramètre reçoit une **valeur par défaut** avec `=`. Si l'argument n'est pas donné à l'appel, c'est cette valeur qui est utilisée.

**Syntaxe**

```js
function nomFonction(parametre = valeurParDefaut) { … }

function direBonjourDeA2(expediteur, destinataire = null) {
  if (destinataire != null) console.log(`${expediteur} dit bonjour à ${destinataire}`);
  else console.log(`${expediteur} dit bonjour !`);
}

direBonjourDeA2("Sophie");
direBonjourDeA2("Killian", "Hicham");
```

**À retenir**

- Les paramètres facultatifs se placent **après** les paramètres obligatoires.
- Pour donner le 3ᵉ argument sans le 2ᵉ, il faut quand même passer quelque chose à la 2ᵉ place : `direBonjourDeA3("Fatima", null, "Bonjour tout le monde !")`.

📚 [MDN – Valeurs par défaut des arguments](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions/Default_parameters)

## Retourner une valeur : `return`

**Définition** — `return` termine la fonction et renvoie une valeur au code qui l'a appelée. Cette valeur peut être stockée dans une variable, affichée ou passée à une autre fonction.

**Syntaxe**

```js
function addition(nb1, nb2) {
  return nb1 + nb2;
}

let resultat = addition(5, 7);           // 12
console.log(addition(addition(1, 1), 2)); // imbrication : 4
```

**À retenir**

- Tout ce qui se trouve après un `return` exécuté est ignoré.
- Une fonction sans `return` renvoie `undefined`.
- `addition("6", 7)` renvoie `"67"` : le `+` concatène dès qu'il y a un texte.

📚 [MDN – `return`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/return)

## Documenter une fonction (JSDoc)

**Définition** — Un commentaire `/** … */` placé juste au-dessus d'une fonction la décrit : rôle, paramètres (`@param`) et valeur renvoyée (`@returns`). L'éditeur l'affiche quand on utilise la fonction.

**Syntaxe**

```js
/**
 * Fonction qui retourne la différence entre deux valeurs.
 *
 * @param {number} nb1 Le premier nombre
 * @param {number} nb2 Le deuxième nombre
 * @returns {number} La différence de nb1 et nb2
 */
function soustraction(nb1, nb2) {
  return nb1 - nb2;
}
```

**💡 Astuces** — Dans VS Code, tape `/**` puis `Entrée` au-dessus d'une fonction : le squelette avec les `@param` est généré.

📚 [JSDoc – `@param`](https://jsdoc.app/tags-param)

## Valider les paramètres : `throw` et `try…catch`

**Définition** — `throw` lance une erreur qui interrompt la fonction. `try…catch` exécute du code « à risque » et, si une erreur est lancée, passe dans le bloc `catch` au lieu de planter le programme.

**Syntaxe**

```js
function multiplication(nb1, nb2) {
  if (isNaN(parseFloat(nb1)) || isNaN(Number(nb2)))
    throw new Error("Les paramètres nb1 et nb2 doivent être des nombres.");
  return nb1 * nb2;
}

try {
  multiplication(10, "a");
} catch (error) {
  console.log("Erreur:", error.message);
}
console.log("Continue"); // le programme continue
```

**À retenir**

- `isNaN(valeur)` renvoie `true` si la valeur n'est pas un nombre (`NaN` = *Not a Number*).
- `parseFloat("12abc")` donne `12`, alors que `Number("12abc")` donne `NaN` : `Number` est plus strict.
- Une erreur non attrapée arrête le script : les lignes suivantes ne s'exécutent pas.

📚 [MDN – `try...catch`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/try...catch)

## Le paramètre du reste (`...`)

**Définition** — `...nom` en dernier paramètre regroupe tous les arguments restants dans un tableau. La fonction accepte alors autant d'arguments qu'on veut.

**Syntaxe**

```js
function nomFonction(param1, ...autres) { … }

function somme(valeurInitiale, ...valeurs) {
  let total = valeurInitiale;
  for (const valeur of valeurs) total += valeur;
  return total;
}

somme(0, 9, 4, 6, 2, 3); // 24
```

**À retenir**

- Toujours en **dernier** paramètre, et un seul par fonction.
- `valeurs` est un vrai tableau : `length`, `for…of`, `reduce`… fonctionnent.

📚 [MDN – Paramètres du reste](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions/rest_parameters)

## Passage par valeur et par référence

**Définition** — Un nombre, un booléen ou un texte est transmis **par valeur** : la fonction reçoit une copie, l'original ne change pas. Un tableau ou un objet est transmis **par référence** : la fonction reçoit l'adresse du même tableau, et ses modifications sont visibles à l'extérieur.

**Syntaxe**

```js
function passageParValeur(entier) { entier = 42; }
function passageParReference(tab) { tab[0] = 42; }

let monEntier = 0;
passageParValeur(monEntier);     // monEntier vaut toujours 0

const monTableau = [0];
passageParReference(monTableau); // monTableau[0] vaut 42
```

**À retenir**

- Les chaînes de caractères se comportent comme des valeurs : une fonction ne peut pas modifier le texte qu'on lui passe.
- Pour qu'une fonction modifie un nombre « de l'extérieur », elle doit le **retourner** et l'appelant doit le réaffecter.

📚 [MDN – Fonctions : passage des paramètres](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Functions)

## Les fonctions anonymes

**Définition** — Une fonction sans nom, écrite là où on en a besoin. En JavaScript, une fonction est une valeur comme une autre : on peut la ranger dans une variable, un tableau ou un objet.

**Syntaxe**

```js
const fn = function (prenom) {
  console.log(`Bonjour ${prenom}`);
};
fn("Quentin");

const operations = {
  addition: addition,                      // fonction nommée existante
  division: function (a, b) { return a / b; },
};
operations.division(5, 3);
```

**À retenir**

- `const direBonjourFn = direBonjour;` copie la fonction (sans parenthèses) ; `direBonjourFn()` l'exécute.
- On peut appeler une fonction rangée dans un tableau : `direBonjourTab[1]("Quentin")`.

📚 [MDN – Expression `function`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/function)

## Les fonctions fléchées

**Définition** — Une écriture raccourcie des fonctions anonymes, avec `=>`. Si le corps tient en une expression, les accolades et le `return` peuvent disparaître.

**Syntaxe**

```js
(parametres) => { return …; }
(parametres) => expression

const operations2 = {
  soustraction: (a, b) => { return a - b; },
  multiplication: (a, b) => a * b,        // return implicite
};
```

**À retenir**

- Avec des accolades, le `return` redevient obligatoire.
- Avec un seul paramètre, les parenthèses sont facultatives : `p => p.age < 18`.

📚 [MDN – Fonctions fléchées](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

## Les callbacks

**Définition** — Un callback est une fonction passée en argument à une autre fonction, qui l'appelle au bon moment. Cela permet d'écrire une fonction générique (filtrer, trier, réagir à un clic) dont on choisit le comportement à l'appel.

**Syntaxe**

```js
function customFilter(array, compareFn) {
  const filtered = [];
  for (const p of array) {
    if (compareFn(p)) filtered.push(p);   // appel du callback
  }
  return filtered;
}

customFilter(personnes, estFemmeFn);                          // fonction nommée
customFilter(personnes, function (p) { return p.age >= 18; }); // fonction anonyme
customFilter(personnes, (p) => p.age < 18);                    // fonction fléchée
```

**À retenir**

- On passe la fonction **sans parenthèses** (`estFemmeFn`, pas `estFemmeFn()`) : c'est `customFilter` qui l'appellera.
- C'est le principe des méthodes `filter`, `map`, `forEach` et de `addEventListener`.

📚 [MDN – Fonction de rappel (callback)](https://developer.mozilla.org/fr/docs/Glossary/Callback_function)
