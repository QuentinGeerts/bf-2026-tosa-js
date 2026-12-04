<!-- auto:entete -->
# JavaScript – Formation TOSA 2026

> Démonstrations commentées, énoncés et corrections d'exercices du module **JavaScript** de la formation **TOSA 2026** chez **Bruxelles Formation** (octobre – novembre 2026).

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
<!-- /auto:entete -->

---

<!-- auto:objectifs -->
## 🎯 Objectifs

À la fin de ce module, l'apprenant est capable de :

- relier un **script** à une page HTML, déclarer des **variables** et utiliser les **entrées / sorties** (console, boîtes de dialogue, page) ;
- calculer et comparer avec les **opérateurs**, puis contrôler le déroulement du programme avec les **conditions** et les **boucles** ;
- écrire des **fonctions** réutilisables : paramètres, valeur de retour, fonctions anonymes, fléchées et callbacks ;
- stocker et manipuler des listes de données avec les **tableaux** et leurs méthodes ;
- **manipuler le DOM** : sélectionner, créer, insérer et supprimer des éléments ;
- réagir aux actions de l'utilisateur avec les **événements** ;
- récupérer et **valider les données d'un formulaire** ;
- écrire du code **asynchrone** : promesses, `async` / `await`, `fetch`.
<!-- /auto:objectifs -->

<!-- auto:prerequis -->
## 📋 Prérequis

- Les bases du HTML et du CSS.
- Un navigateur récent (Chrome, Firefox, Edge…) et sa console de développement (`F12`).
- [VS Code](https://code.visualstudio.com/) avec l'extension **Live Server**, conseillée pour les démos qui utilisent `fetch`.
<!-- /auto:prerequis -->

<!-- auto:contenu -->
## 📂 Contenu

```text
BF_Tosa2026__JavaScript/
├── demonstrations/
│   ├── algorithmique/   → bases du langage (8 démos)
│   ├── dom/             → manipulation de la page (3 démos)
│   └── asynchronicite/  → promesses, async/await, fetch
├── exercices/           → énoncés (exercices.md), squelette d'exercice et corrections
├── theorie/             → fiches de théorie (8 fiches)
└── ressources/          → support de cours (PDF)
```

### Démonstrations

| Dossier | Notions abordées |
|---|---|
| [`algorithmique/demo01-introduction`](./demonstrations/algorithmique/demo01-introduction) | Premiers pas : lier un script à une page HTML (`<script defer>`, script dans la page, `onclick`) |
| [`algorithmique/demo02-variables`](./demonstrations/algorithmique/demo02-variables) | Commentaires, déclaration, affectation, types, `typeof`, typage dynamique, constantes, `var` vs `let` |
| [`algorithmique/demo03-operations-entree-sortie`](./demonstrations/algorithmique/demo03-operations-entree-sortie) | `console.log`, `alert`, `prompt`, `confirm`, lecture et écriture dans la page (`textContent`, `innerHTML`), concaténation |
| [`algorithmique/demo04-operateurs`](./demonstrations/algorithmique/demo04-operateurs) | Opérateurs arithmétiques, de comparaison (`==` vs `===`) et logiques, incrémentation, ternaire, `??`, `?.` |
| [`algorithmique/demo05-structures`](./demonstrations/algorithmique/demo05-structures) | `if` / `else if` / `else`, `switch`, boucles `for`, `while`, `do…while`, `for…in`, `for…of`, `forEach`, `break` / `continue` |
| [`algorithmique/demo06-fonctions`](./demonstrations/algorithmique/demo06-fonctions) | Procédures et fonctions, paramètres, paramètres facultatifs, `return`, JSDoc, `throw` / `try…catch`, paramètre du reste, fonctions anonymes et fléchées, callbacks |
| [`algorithmique/demo07-tableaux`](./demonstrations/algorithmique/demo07-tableaux) | Déclaration, `length`, indexation, tableaux associatifs, parcours, `push`, `pop`, `splice`, `toSorted`, `reduce`, `map` |
| [`algorithmique/demo08-introduction-dom`](./demonstrations/algorithmique/demo08-introduction-dom) | Premiers pas dans le DOM : créer et ajouter des éléments, `DOMContentLoaded` |
| [`dom/demo01-elements`](./demonstrations/dom/demo01-elements) | Sélection (`getElementById`, `querySelector`…), création, `classList`, insertion et suppression d'éléments |
| [`dom/demo02-evenements`](./demonstrations/dom/demo02-evenements) | `addEventListener`, clic, survol, clavier, `input`, `preventDefault` |
| [`dom/demo03-formulaire`](./demonstrations/dom/demo03-formulaire) | Événements `submit`, `blur`, `change`, `reset`, récupération et validation des champs, regex, `JSON.stringify` / `JSON.parse` |
| [`asynchronicite`](./demonstrations/asynchronicite) | Callbacks, promesses, `async` / `await`, `Promise.all`, ordre d'exécution (event loop), `fetch` |

### Support de cours

[`ressources/JavaScript.pdf`](./ressources/JavaScript.pdf) : le support de cours complet (322 pages).
<!-- /auto:contenu -->

<!-- auto:theorie -->
## 📖 Théorie

| Fiche | Thème |
|---|---|
| [`theorie/01-bases-du-langage.md`](./theorie/01-bases-du-langage.md) | Les bases du langage : script, variables, types, entrées / sorties |
| [`theorie/02-operateurs-et-structures.md`](./theorie/02-operateurs-et-structures.md) | Opérateurs et structures de contrôle |
| [`theorie/03-fonctions.md`](./theorie/03-fonctions.md) | Les fonctions |
| [`theorie/04-tableaux.md`](./theorie/04-tableaux.md) | Les tableaux |
| [`theorie/05-dom.md`](./theorie/05-dom.md) | Le DOM |
| [`theorie/06-evenements.md`](./theorie/06-evenements.md) | Les événements |
| [`theorie/07-formulaires.md`](./theorie/07-formulaires.md) | Les formulaires |
| [`theorie/08-asynchrone.md`](./theorie/08-asynchrone.md) | L'asynchrone |
<!-- /auto:theorie -->

<!-- auto:exercices -->
## 📝 Exercices

Les énoncés se trouvent dans [`exercices/exercices.md`](./exercices/exercices.md), sauf celui de l'asynchrone, rédigé directement dans son squelette de code.

| Énoncé | Thème |
|---|---|
| [`exercices.md`](./exercices/exercices.md) | 1. Les variables |
| [`exercices.md`](./exercices/exercices.md) | 2. Entrées / sorties : carte de visite, boîte de dialogue, calcul du prix |
| [`exercices.md`](./exercices/exercices.md) | 3. Les opérateurs : année bissextile |
| [`exercices.md`](./exercices/exercices.md) | 4. Les fonctions : premières fonctions, fonctions et boucles, callbacks, calculatrice, catalogue |
| [`exercices.md`](./exercices/exercices.md) | Les tableaux : déclarer, lire et modifier, parcourir avec une boucle, tableaux associatifs (bonus) |
| [`exercices.md`](./exercices/exercices.md) | Les événements : récapitulatif *Mon équipe Pokémon* |
| [`exercices.md`](./exercices/exercices.md) | Les formulaires : *La pizzeria « Da Mario »* |
| [`exo-pizzeria-async`](./exercices/exo-pizzeria-async) | L'asynchrone : *Pizzeria Async*, squelette à compléter (10 TODO dans `exercice.js`) |
<!-- /auto:exercices -->

<!-- auto:corrections -->
## ✅ Corrections

| Correction | Exercice |
|---|---|
| [`exo01`](./exercices/exo01) | 1. Les variables |
| [`exo02A`](./exercices/exo02A) · [`exo02B`](./exercices/exo02B) · [`exo02C`](./exercices/exo02C) | 2. Entrées / sorties : parties A, B et C |
| [`exo03A`](./exercices/exo03A) | 3. Les opérateurs : année bissextile |
| [`exo04A`](./exercices/exo04A) · [`exo04B`](./exercices/exo04B) | 4. Les fonctions : parties A et B |
| [`exo04C`](./exercices/exo04C) · [`exo04D`](./exercices/exo04D) · [`exo04E`](./exercices/exo04E) | 4. Les fonctions : callbacks, calculatrice, catalogue (avec bonus) |
| [`exo05A`](./exercices/exo05A) | Les tableaux : exercices 1 à 5 |
| [`exo05B`](./exercices/exo05B) · [`exo05C`](./exercices/exo05C) | Les tableaux : exercices 6 à 9, exercice 10 (bonus) |
| [`exo-evenements`](./exercices/exo-evenements) | Les événements : *Mon équipe Pokémon* (avec bonus) |
| [`exo-formulaires`](./exercices/exo-formulaires) | Les formulaires : *La pizzeria « Da Mario »* (avec bonus) |
| [`exo-pizzeria-async-correction`](./exercices/exo-pizzeria-async-correction) | L'asynchrone : *Pizzeria Async* (avec bonus) |
| [`correction-30-octobre`](./exercices/correction-30-octobre) | Self-study du 30 octobre : liste de tâches (partie 1) |
| [`correction-2-novembre`](./exercices/correction-2-novembre) | Self-study du 2 novembre : page interactive simple |
<!-- /auto:corrections -->

<!-- auto:lancer -->
## ▶️ Lancer le code

```bash
git clone https://github.com/QuentinGeerts/BF_Tosa2026__JavaScript.git
cd BF_Tosa2026__JavaScript
code .
```

- **Cas général** : ouvre le fichier `index.html` d'une démo ou d'un exercice dans le navigateur, puis ouvre la console (`F12`).
- **Démos avec `fetch`** : fais un clic droit sur `index.html`, puis choisis **Open with Live Server**. En ouvrant directement le fichier (`file://`), le navigateur bloque les requêtes vers les fichiers locaux.
<!-- /auto:lancer -->

<!-- auto:journal -->
## 🗓️ Journal des séances

| Date | Vu en séance |
|---|---|
| 19 octobre 2026 | Intégrer un script, variables et types, `var` vs `let`, entrées / sorties ; énoncé : variables, entrées / sorties ; correction : exercice 1 |
| 22 octobre 2026 | Opérateurs, structures conditionnelles et itératives ; énoncé : opérateurs ; correction : exercice 2 (parties A, B, C) ; support : `JavaScript.pdf` |
| 26 octobre 2026 | Fonctions : paramètres, `return`, fonctions anonymes et fléchées, callbacks ; énoncé : fonctions |
| 29 octobre 2026 | Tableaux et leurs méthodes, introduction au DOM ; énoncé : tableaux ; correction : exercice 4 (parties A, B), tableaux (exercices 1 à 5) |
| 3 novembre 2026 | DOM : sélection, création, insertion et suppression d'éléments ; événements ; énoncé : récapitulatif événements ; correction : self-studies du 30 octobre et du 2 novembre |
| 5 novembre 2026 | Formulaires : `submit`, récupération des valeurs, validation, `change`, `reset` ; énoncé : formulaires |
| 17 novembre 2026 | Asynchrone : callbacks, promesses, `async` / `await`, `Promise.all`, event loop, `fetch` ; énoncé : Pizzeria Async |
<!-- /auto:journal -->

<!-- auto:ressources -->
## 📚 Ressources

- [MDN – Guide JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide)
- [MDN – Fonctions](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Functions)
- [MDN – Collections indexées](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Indexed_collections)
- [MDN – Introduction au DOM](https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model/Introduction)
- [MDN – Les événements](https://developer.mozilla.org/fr/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN – `HTMLFormElement` : événement `submit`](https://developer.mozilla.org/fr/docs/Web/API/HTMLFormElement/submit_event)
- [MDN – Utiliser les promesses](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Using_promises)
- [MDN – Utiliser l'API Fetch](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch)
<!-- /auto:ressources -->

<!-- auto:contexte -->
## 🏫 Contexte

| | |
|---|---|
| **Organisme** | Bruxelles Formation |
| **Formation** | TOSA 2026 |
| **Module** | JavaScript |
| **Session** | Octobre – novembre 2026 |
| **Formateur** | Quentin Geerts |
<!-- /auto:contexte -->
