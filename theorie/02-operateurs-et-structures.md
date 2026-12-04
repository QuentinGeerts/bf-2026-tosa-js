# Opérateurs et structures de contrôle

> Démos : [`algorithmique/demo04-operateurs`](../demonstrations/algorithmique/demo04-operateurs), [`algorithmique/demo05-structures`](../demonstrations/algorithmique/demo05-structures)

Les opérateurs calculent, comparent et combinent des valeurs. Les structures de contrôle utilisent ces résultats pour décider quel code exécuter (conditions) et combien de fois (boucles).

## Les opérateurs arithmétiques

**Définition** — Ils effectuent un calcul et renvoient un nombre : addition `+`, soustraction `-`, multiplication `*`, division `/`, modulo `%` (reste de la division entière) et exposant `**`.

**Syntaxe**

```js
let a = 10, b = 3;

a + b;            // 13
a / b;            // 3.3333…
parseInt(a / b);  // 3  (division entière)
a % b;            // 1  (reste)
a ** b;           // 1000
```

**À retenir**

- `+` a deux rôles : addition entre deux nombres, **concaténation** dès qu'un des deux est un `string` (`10 + "3"` donne `"103"`).
- Les valeurs lues dans un champ sont des `string` : convertis-les (`Number()`, `parseInt()`, `parseFloat()`) avant d'additionner.
- `%` sert souvent à tester la parité : `nombre % 2 == 0`.

📚 [MDN – Expressions et opérateurs](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Expressions_and_operators)

## Les opérateurs de comparaison

**Définition** — Ils comparent deux valeurs et renvoient un booléen : égalité (`==`, `===`), différence (`!=`, `!==`), supérieur / inférieur (`>`, `<`, `>=`, `<=`).

**Syntaxe**

```js
4 == "4";   // true  → compare la valeur uniquement
4 === "4";  // false → compare la valeur ET le type
4 !== "4";  // true
4 >= 4;     // true
```

**À retenir**

- `==` convertit les types avant de comparer : source de surprises. Préfère `===` et `!==`.
- `>` est « strictement supérieur » : `4 > 4` est `false`.

📚 [MDN – Égalité stricte (`===`)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Strict_equality)

## Les opérateurs logiques

**Définition** — Ils combinent des booléens : ET `&&` (vrai si les deux sont vrais), OU `||` (vrai si au moins un est vrai), NON `!` (inverse la valeur).

**Syntaxe**

```js
true && false;   // false → dès qu'on a faux, c'est faux
true || false;   // true  → dès qu'on a vrai, c'est vrai
!true;           // false

let estBonneTemperature = temperature >= 18 && temperature <= 22;
```

**À retenir**

- `&&` est prioritaire sur `||` : `true || true && false` vaut `true`. Ajoute des parenthèses pour être clair.
- Le OU exclusif (« l'un mais pas l'autre ») s'écrit `^`, mais il renvoie `0` ou `1` : la démo le reconvertit en booléen avec `!!(a ^ b)`.

📚 [MDN – ET logique (`&&`)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Logical_AND)

## Les opérateurs d'affectation raccourcis

**Définition** — Ils combinent un calcul et une affectation sur la même variable : `a += 5` équivaut à `a = a + 5`.

**Syntaxe**

```js
a += 5;  // a = a + 5
a -= 5;  // a = a - 5
a *= 5;  // a = a * 5
a /= 5;  // a = a / 5
a %= 5;  // a = a % 5
```

**À retenir**

- `+=` concatène aussi les textes : `texte += "suite"`.

📚 [MDN – Affectation après addition (`+=`)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Addition_assignment)

## Incrémentation et décrémentation

**Définition** — `++` ajoute 1 à une variable, `--` retire 1. Placé **avant** la variable (pré), l'opérateur modifie d'abord puis renvoie la valeur ; placé **après** (post), il renvoie d'abord l'ancienne valeur puis modifie.

**Syntaxe**

```js
let c = 5;
let d = ++c;  // c: 6 | d: 6 (pré-incrémentation)
let e = c++;  // c: 7 | e: 6 (post-incrémentation)
```

**À retenir**

- Seul, `a++` et `++a` donnent le même résultat. La différence n'apparaît que si on utilise la valeur dans la même instruction.
- Uniquement pour un pas de 1 ; sinon `+=`.

📚 [MDN – Incrémentation (`++`)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Increment)

## L'opérateur ternaire

**Définition** — Une condition écrite en une expression : elle **renvoie** une valeur si la condition est vraie, une autre si elle est fausse.

**Syntaxe**

```js
condition ? valeurSiVrai : valeurSiFaux

console.log(age >= 18 ? "Adulte" : "Enfant");
```

**À retenir**

- Idéal pour choisir une valeur ; pour exécuter plusieurs instructions, utilise `if`.
- Les ternaires imbriqués deviennent vite illisibles.

📚 [MDN – L'opérateur conditionnel](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Conditional_operator)

## La coalescence des nuls : `??` et `??=`

**Définition** — `a ?? b` renvoie `a`, sauf si `a` vaut `null` ou `undefined` : dans ce cas, il renvoie la valeur par défaut `b`. `a ??= b` affecte `b` à `a` seulement si `a` est `null` ou `undefined`.

**Syntaxe**

```js
pseudo = null ?? "Anonyme";       // "Anonyme"
pseudo = "Oyumiro" ?? "Anonyme";  // "Oyumiro"
pseudo ??= "Inconnu";             // inchangé s'il a déjà une valeur
```

**À retenir**

- Contrairement à `||`, `??` garde les valeurs `0` et `""` : seules `null` et `undefined` déclenchent la valeur par défaut.

📚 [MDN – Opérateur de coalescence des nuls (`??`)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

## Le chaînage optionnel : `?.`

**Définition** — `objet?.propriete` lit la propriété seulement si `objet` existe. S'il vaut `null` ou `undefined`, le résultat est `undefined` au lieu d'une erreur.

**Syntaxe**

```js
const lastname = document.getElementById("lastname"); // null : l'id n'existe pas
lastname.value;   // ❌ TypeError
lastname?.value;  // undefined, pas d'erreur
```

**À retenir**

- Pratique quand un élément peut être absent, mais il cache le problème : vérifie aussi pourquoi l'élément est `null`.

📚 [MDN – Chaînage optionnel (`?.`)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Optional_chaining)

## `if` / `else if` / `else`

**Définition** — Exécute un bloc d'instructions si une condition est vraie. `else if` teste une autre condition, `else` donne le comportement par défaut.

**Syntaxe**

```js
if (condition) {
  // …
} else if (autreCondition) {
  // …
} else {
  // …
}

if (age < 12) console.log("Enfant");
else if (age < 18) console.log("Adolescent");
else if (age < 65) console.log("Adulte");
else console.log("Senior");
```

**À retenir**

- Dans une chaîne `if` / `else if`, la vérification s'arrête à la première condition vraie. Une suite de `if` séparés teste **toutes** les conditions.
- L'ordre compte : `age < 12` doit être testé avant `age < 18`.
- Les accolades sont facultatives pour une seule instruction, mais elles évitent des erreurs.

📚 [MDN – `if...else`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/if...else)

## `switch`

**Définition** — Compare une valeur à une liste de cas (`case`) et exécute le bloc du cas correspondant. `default` s'exécute si aucun cas ne correspond.

**Syntaxe**

```js
switch (expression) {
  case valeur1:
    // …
    break;
  default:
    // …
}

switch (jour) {
  case "lundi":
  case "mardi":
  case "mercredi":
    console.log("Sandwich");
    break;
  case "jeudi":
  case "vendredi":
    console.log("Pâtes carbo");
    break;
  default:
    console.log("Steak frites");
}
```

**À retenir**

- `switch` ne gère que les **égalités strictes** (`===`) : pas de `<` ni de `>`.
- Sans `break`, l'exécution continue dans le `case` suivant. On s'en sert pour regrouper plusieurs cas.

📚 [MDN – `switch`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/switch)

## La boucle `while`

**Définition** — Répète un bloc tant qu'une condition est vraie. La condition est vérifiée **avant** chaque tour : si elle est fausse au départ, on n'entre jamais dans la boucle.

**Syntaxe**

```js
while (condition) {
  // …
}

let compteur = 1;            // initialisation
while (compteur <= 10) {     // condition d'arrêt
  console.log(compteur);
  compteur++;                // modification
}
```

**À retenir**

- Une boucle a besoin de trois choses : une **initialisation**, une **condition d'arrêt** et une **modification**.
- Si la modification manque, la condition reste vraie : boucle infinie, la page se fige.

📚 [MDN – `while`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/while)

## La boucle `do…while`

**Définition** — Comme `while`, mais la condition est vérifiée **après** chaque tour : le bloc s'exécute toujours au moins une fois.

**Syntaxe**

```js
do {
  // …
} while (condition);

do {
  console.log("Rentre une fois");
} while (false);
```

**À retenir**

- Utile quand il faut agir avant de pouvoir tester (par exemple redemander une saisie tant qu'elle est invalide).

📚 [MDN – `do...while`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/do...while)

## La boucle `for`

**Définition** — Regroupe sur une ligne l'initialisation, la condition d'arrêt et la modification. C'est la boucle à utiliser quand on connaît le nombre de tours.

**Syntaxe**

```js
for (initialisation; condition; modification) {
  // …
}

for (let i = 1; i <= 10; i++) { console.log(i); }   // 1 à 10
for (let i = 10; i >= 1; i--) { console.log(i); }   // 10 à 1
```

**À retenir**

- On peut imbriquer des boucles : la boucle intérieure fait tous ses tours à chaque tour de la boucle extérieure.
- `for (;;)` sans condition est une boucle infinie.

📚 [MDN – `for`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for)

## La boucle `for…in`

**Définition** — Parcourt les **clés** d'une structure : les propriétés d'un objet, ou les index d'un tableau ou d'une chaîne.

**Syntaxe**

```js
for (const cle in structure) { … }

const personne = { lastname: "Geerts", firstname: "Quentin", age: 30 };
for (const prop in personne) {
  console.log(prop, personne[prop]);  // lastname Geerts…
}
```

**À retenir**

- Sur un tableau, la clé est l'index… sous forme de `string` (`"0"`, `"1"`…).
- Pour un objet, on lit la valeur avec les crochets : `personne[prop]` (pas `personne.prop`).

📚 [MDN – `for...in`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...in)

## La boucle `for…of`

**Définition** — Parcourt directement les **valeurs** d'une structure itérable : tableau, chaîne de caractères, liste d'éléments HTML…

**Syntaxe**

```js
for (const valeur of structure) { … }

const tab1 = ["Pomme", "Poire", "Cerise", "Ananas"];
for (const fruit of tab1) console.log(fruit);
for (const lettre of "Bonjour") console.log(lettre);
```

**À retenir**

- `for…in` → les clés, `for…of` → les valeurs.
- `for…of` ne fonctionne pas sur un objet simple (`{ … }`) : il n'est pas itérable.

📚 [MDN – `for...of`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of)

## La méthode `forEach`

**Définition** — Méthode des tableaux qui appelle une fonction pour chaque élément, en lui donnant l'élément, son index et le tableau.

**Syntaxe**

```js
tableau.forEach((element, index, tableau) => { … });

tab1.forEach((element, index) => console.log(element, index));
tab1.forEach((_, index) => console.log(index)); // _ : paramètre ignoré
```

**À retenir**

- On ne peut pas arrêter un `forEach` avec `break` : utilise `for` ou `for…of` si tu dois sortir avant la fin.
- La fonction passée en paramètre est un **callback** (voir les fonctions fléchées).

📚 [MDN – `Array.prototype.forEach()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)

## `break` et `continue`

**Définition** — `break` sort complètement de la boucle (ou du `switch`). `continue` passe directement au tour suivant.

**Syntaxe**

```js
for (let i = 0; i < 10; i++) {
  if (i == 4) break;     // affiche 0 1 2 3
  console.log(i);
}

for (let i = 0; i < 10; i++) {
  if (i == 4) continue;  // affiche tout sauf 4
  console.log(i);
}
```

📚 [MDN – `break`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/break)
