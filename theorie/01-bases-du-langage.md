# Les bases du langage

> Démos : [`algorithmique/demo01-introduction`](../demonstrations/algorithmique/demo01-introduction), [`algorithmique/demo02-variables`](../demonstrations/algorithmique/demo02-variables), [`algorithmique/demo03-operations-entree-sortie`](../demonstrations/algorithmique/demo03-operations-entree-sortie)

Premiers pas en JavaScript : relier un script à une page HTML, stocker des données dans des variables, afficher des résultats et lire ce que l'utilisateur saisit. Tout le reste du cours s'appuie sur ces notions.

## Intégrer JavaScript dans une page

**Définition** — Le navigateur exécute le JavaScript qu'on lui donne avec la balise `<script>`. Le code peut être dans un fichier séparé (recommandé), directement dans la balise, ou dans un attribut HTML comme `onclick` (à éviter).

**Syntaxe**

```html
<!-- Fichier séparé, dans le <head> : la méthode préférée -->
<script src="js/script.js" defer></script>

<!-- Code dans la balise, placée APRÈS les éléments qu'il utilise -->
<script>
  const btn2 = document.getElementById("btn2");
</script>
```

**À retenir**

- `defer` attend que toute la page HTML soit chargée avant d'exécuter le script : les éléments existent déjà quand le code les cherche.
- Sans `defer`, un script placé dans le `<head>` s'exécute trop tôt : `getElementById` renvoie `null`.
- Le code dans un attribut (`<button onclick="alert('…')">`) mélange HTML et JavaScript : à éviter.

**💡 Astuces** — Commence chaque script par un `console.log("…")` : s'il n'apparaît pas dans la console (`F12`), le fichier n'est pas relié à la page (mauvais chemin dans `src`).

📚 [MDN – `<script>` : l'élément de script](https://developer.mozilla.org/fr/docs/Web/HTML/Element/script)

## Les commentaires

**Définition** — Un commentaire est du texte ignoré par le navigateur. Il sert à expliquer le code à celui qui le lit.

**Syntaxe**

```js
// Commentaire sur une seule ligne

/*
  Commentaire
  sur plusieurs lignes
*/

/**
 * Commentaire de documentation (JSDoc)
 */
```

**À retenir**

- `/** … */` documente une fonction : l'éditeur affiche ce texte quand on survole son nom.
- Commenter une ligne de code permet de la désactiver sans la supprimer.

**💡 Astuces** — Dans VS Code, `Ctrl` + `/` commente ou décommente les lignes sélectionnées.

📚 [MDN – Grammaire lexicale : commentaires](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Lexical_grammar)

## Déclarer et affecter une variable

**Définition** — Une variable est un emplacement en mémoire qui stocke **une** donnée, repérée par un nom. On la **déclare** (on réserve la place), puis on l'**affecte** (on y range une valeur). La première affectation s'appelle l'**initialisation**.

**Syntaxe**

```js
let nomVariable;            // déclaration
nomVariable = valeur;       // affectation
let autre = valeur;         // déclaration + initialisation

let prenom, nomFamille;
prenom = "Quentin";
let a = 2.5, b = 15;
```

**À retenir**

- JavaScript a un **typage dynamique** : la variable prend le type de la valeur, et ce type peut changer (`prenom = 42` après `prenom = "Quentin"`).
- Nom : pas d'accent, pas de caractère spécial sauf `_` et `$`, pas d'espace, clair et concis.
- Convention : `lowerCamelCase` pour les variables et fonctions (`nomFamille`), `UPPER_CASE` pour les constantes.
- `let c = d = 5;` crée `d` sans `let` : elle devient une variable globale implicite. À éviter.

📚 [MDN – `let`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/let)

## Les types de données et `typeof`

**Définition** — Chaque valeur a un type. Les types de base vus en cours : `string` (texte), `number` (entier ou décimal), `boolean` (`true` / `false`), `undefined` (variable déclarée sans valeur) et `null` (absence volontaire de valeur). L'opérateur `typeof` renvoie le type d'une valeur.

**Syntaxe**

```js
typeof valeur

let maString = "Hello";     // string  ("…", '…' ou `…`)
let monNumber = 4.2;        // number  (le séparateur décimal est le point)
let monBoolean = true;      // boolean
let monUndefined;           // undefined
let monNull = null;

console.log(typeof monNumber); // "number"
```

**À retenir**

- Il n'y a qu'un seul type pour les nombres : `number` (pas de différence entre entier et réel).
- `typeof null` renvoie `"object"` : c'est une erreur historique du langage, pas une erreur de ton code.
- `"1"` est un `string`, pas un `number` : les guillemets changent le type.

📚 [MDN – Types et structures de données en JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript/Data_structures)

## Les constantes

**Définition** — Une constante est une variable dont la valeur ne peut plus être réaffectée après son initialisation.

**Syntaxe**

```js
const NOM_CONSTANTE = valeur;

const MA_CONSTANTE = 42;
// MA_CONSTANTE = 4.2;  // ❌ TypeError : réaffectation interdite
```

**À retenir**

- Une constante doit être initialisée dès sa déclaration.
- On utilise aussi `const` pour les éléments HTML récupérés (`const btn = document.getElementById("btn")`) : la variable ne change jamais d'élément.

📚 [MDN – `const`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/const)

## `var`, `let` et `const`

**Définition** — `var` est l'ancien mot-clé de déclaration (avant 2015). `let` et `const` (ECMAScript 2015) le remplacent : leur portée est limitée au **bloc** `{ … }` où elles sont déclarées.

**Syntaxe**

```js
var maVariable1 = "Hello";
var maVariable1 = "World !";   // redéclaration POSSIBLE avec var

let maVariable2 = "Hello";
// let maVariable2 = "World !"; // ❌ redéclaration IMPOSSIBLE avec let

if (true) {
  let maVariable2 = "World !"; // nouvelle variable, locale au bloc
}
console.log(maVariable2);      // "Hello"
```

**À retenir**

- Une variable `let` déclarée dans un bloc n'existe pas en dehors de ce bloc.
- Sans `let`, une affectation dans un bloc modifie la variable extérieure (`maVariable2 = "Hey"`).
- En pratique : `const` par défaut, `let` si la valeur doit changer, jamais `var`.

📚 [MDN – `var`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/var)

## Afficher dans la console

**Définition** — La console du navigateur (`F12`) affiche des messages destinés au développeur. `console.log()` affiche une ou plusieurs valeurs ; `console.warn()` et `console.error()` affichent un avertissement ou une erreur.

**Syntaxe**

```js
console.log(valeur1, valeur2, …);

console.log("Ceci est un texte");
console.log("Tu t'appelles " + prenom);   // concaténation avec +
console.warn("Ceci est un avertissement.");
console.error("Ceci est une erreur.");
```

**À retenir**

- La **concaténation** (`+`) fusionne plusieurs valeurs en un seul texte : `prenom + " " + nom`.
- Le **template string** (entre backticks) insère des valeurs avec `${…}` : `` `Bonjour ${prenom} !` ``.
- L'utilisateur ne voit pas la console : c'est un outil pour toi, pas un affichage.

**💡 Astuces** — Affiche une étiquette avant la valeur (`console.log("btn:", btn)`) : quand il y a vingt lignes dans la console, tu sais tout de suite laquelle est laquelle.

📚 [MDN – `console`](https://developer.mozilla.org/fr/docs/Web/API/console)

## Écrire dans la page : `textContent` et `innerHTML`

**Définition** — Pour afficher un résultat à l'utilisateur, on modifie le contenu d'un élément HTML. `textContent` remplace son texte ; `innerHTML` interprète la chaîne comme du HTML.

**Syntaxe**

```js
element.textContent = "texte";
element.innerHTML = "<strong>HTML</strong>";

const outputDiv = document.getElementById("output");
outputDiv.textContent = `<button>…</button>`;  // affiche le texte tel quel
```

**À retenir**

- `textContent` est le choix par défaut : les balises sont affichées comme du texte.
- `innerHTML` avec une valeur saisie par l'utilisateur ouvre une **faille XSS** : il peut injecter du code (la démo le montre avec un bouton qui exécute une `alert`).
- `innerText` ressemble à `textContent` mais tient compte du CSS (texte visible uniquement).

📚 [MDN – `Node.textContent`](https://developer.mozilla.org/fr/docs/Web/API/Node/textContent)

## Les boîtes de dialogue : `alert` et `prompt`

**Définition** — `alert()` affiche un message dans une fenêtre du navigateur. `prompt()` affiche une question avec un champ de saisie et renvoie le texte tapé (ou `null` si l'utilisateur annule).

**Syntaxe**

```js
alert(message);
let reponse = prompt(question, valeurParDefaut);

let pseudo = prompt("Entrez votre pseudo :", "Invité");
```

**À retenir**

- `prompt()` renvoie **toujours** un `string` : `"25"` et non `25`. Il faut le convertir pour calculer.
- Ces fenêtres bloquent la page tant qu'on n'a pas répondu : pratiques pour tester, à éviter dans un vrai site.

📚 [MDN – `Window.prompt()`](https://developer.mozilla.org/fr/docs/Web/API/Window/prompt)

## Lire un champ : `value` et `focus()`

**Définition** — La propriété `value` d'un `<input>` contient le texte saisi par l'utilisateur ; on peut aussi l'écrire pour vider le champ. `focus()` replace le curseur dans un champ.

**Syntaxe**

```js
const valeur = champ.value;

sendBtn.onclick = () => {
  message.textContent = firstname.value; // lire
  firstname.value = "";                  // vider
  firstname.focus();                     // remettre le curseur
};
```

**À retenir**

- `value` est **toujours** un `string`, même dans un champ `type="number"`.
- On lit la valeur **au moment du clic** (dans la fonction), pas au chargement de la page : à ce moment-là, le champ est encore vide.
- `trim()` retire les espaces en début et en fin de saisie : `champ.value.trim()`.

📚 [MDN – `HTMLInputElement`](https://developer.mozilla.org/fr/docs/Web/API/HTMLInputElement)
