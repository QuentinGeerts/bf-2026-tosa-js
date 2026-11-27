# JavaScript – Formation TOSA 2026

> Démonstrations commentées, énoncés et corrections d'exercices du module **JavaScript** de la formation **TOSA 2026** chez **Bruxelles Formation** (octobre – novembre 2026).

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

---

## 🎯 Objectifs

À la fin de ce module, l'apprenant est capable de :

- maîtriser les bases de l'**algorithmique** en JavaScript : variables, opérateurs, conditions, boucles, fonctions, tableaux ;
- **manipuler le DOM** : sélectionner, créer et modifier des éléments ;
- réagir aux actions de l'utilisateur avec les **événements** ;
- récupérer et **valider les données d'un formulaire** ;
- écrire du code **asynchrone** : promesses, `async` / `await`, `fetch`.

## 📋 Prérequis

- Les bases du HTML et du CSS.
- Un navigateur récent (Chrome, Firefox, Edge…) et sa console de développement (`F12`).
- [VS Code](https://code.visualstudio.com/) avec l'extension **Live Server**, conseillée pour les démos qui utilisent `fetch`.

## 📂 Contenu

```text
BF_Tosa2026__JavaScript/
├── demonstrations/
│   ├── algorithmique/   → bases du langage (8 démos)
│   ├── dom/             → manipulation de la page (3 démos)
│   └── asynchronicite/  → promesses, async/await, fetch
├── exercices/           → énoncés (exercices.md) et corrections
└── ressources/          → support de cours (PDF)
```

### Démonstrations

| Dossier | Notions abordées |
|---|---|
| [`algorithmique/demo01-introduction`](./demonstrations/algorithmique/demo01-introduction) | Premiers pas : lier un script à une page HTML |
| [`algorithmique/demo02-variables`](./demonstrations/algorithmique/demo02-variables) | Déclaration, affectation, types, typage dynamique, `var` vs `let` |
| [`algorithmique/demo03-operations-entree-sortie`](./demonstrations/algorithmique/demo03-operations-entree-sortie) | `console.log`, `alert`, `prompt`, `confirm`, lecture et écriture dans la page, concaténation |
| [`algorithmique/demo04-operateurs`](./demonstrations/algorithmique/demo04-operateurs) | Opérateurs arithmétiques, de comparaison (`==` vs `===`) et logiques |
| [`algorithmique/demo05-structures`](./demonstrations/algorithmique/demo05-structures) | `if` / `else if` / `else`, `switch`, boucles `for`, `while`, `do…while` |
| [`algorithmique/demo06-fonctions`](./demonstrations/algorithmique/demo06-fonctions) | Procédures et fonctions, paramètres, paramètres facultatifs, `return` |
| [`algorithmique/demo07-tableaux`](./demonstrations/algorithmique/demo07-tableaux) | Déclaration, `length`, indexation, `push`, parcours avec `for` |
| [`algorithmique/demo08-introduction-dom`](./demonstrations/algorithmique/demo08-introduction-dom) | Premiers pas dans le DOM : créer et ajouter des éléments |
| [`dom/demo01-elements`](./demonstrations/dom/demo01-elements) | Sélection (`getElementById`, `querySelector`…), création et insertion d'éléments |
| [`dom/demo02-evenements`](./demonstrations/dom/demo02-evenements) | `addEventListener`, clic, survol, clavier, `input` |
| [`dom/demo03-formulaire`](./demonstrations/dom/demo03-formulaire) | Événement `submit`, validation des champs, `JSON.stringify` / `JSON.parse` |
| [`asynchronicite`](./demonstrations/asynchronicite) | Callbacks, promesses, `async` / `await`, ordre d'exécution (event loop), `fetch` |

### Exercices

Tous les énoncés se trouvent dans [`exercices/exercices.md`](./exercices/exercices.md).

| Dossier | Thème |
|---|---|
| [`exo01`](./exercices/exo01) | Les variables |
| [`exo02A`](./exercices/exo02A) · [`exo02B`](./exercices/exo02B) · [`exo02C`](./exercices/exo02C) | Entrées / sorties : carte de visite, boîte de dialogue, calcul du prix |
| [`exo04A`](./exercices/exo04A) · [`exo04B`](./exercices/exo04B) | Les fonctions : premières fonctions, fonctions et boucles |
| [`exo05A`](./exercices/exo05A) | Les tableaux : déclarer, lire et modifier |
| [`correction-30-octobre`](./exercices/correction-30-octobre) · [`correction-2-novembre`](./exercices/correction-2-novembre) | Corrections des self-studies : page interactive, liste de tâches |
| [`exo-pizzeria-async`](./exercices/exo-pizzeria-async) | Squelette d'exercice sur l'asynchrone (TODO à compléter) |

> 💡 Les énoncés du récapitulatif **Événements** (*Mon équipe Pokémon*) et de l'exercice **Formulaires** (*La pizzeria « Da Mario »*) se trouvent aussi dans `exercices.md`.

### Support de cours

[`ressources/JavaScript.pdf`](./ressources/JavaScript.pdf) : le support de cours complet (322 pages).

## ▶️ Lancer le code

```bash
git clone https://github.com/QuentinGeerts/BF_Tosa2026__JavaScript.git
cd BF_Tosa2026__JavaScript
code .
```

- **Cas général** : ouvre le fichier `index.html` d'une démo ou d'un exercice dans le navigateur, puis ouvre la console (`F12`).
- **Démos avec `fetch`** : fais un clic droit sur `index.html`, puis choisis **Open with Live Server**. En ouvrant directement le fichier (`file://`), le navigateur bloque les requêtes vers les fichiers locaux.

## 📚 Ressources

- [MDN – Guide JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide)
- [MDN – Introduction au DOM](https://developer.mozilla.org/fr/docs/Web/API/Document_Object_Model/Introduction)
- [MDN – Les événements](https://developer.mozilla.org/fr/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN – Utiliser les promesses](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Using_promises)
- [MDN – Utiliser l'API Fetch](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch)

## 🏫 Contexte

| | |
|---|---|
| **Organisme** | Bruxelles Formation |
| **Formation** | TOSA 2026 |
| **Module** | JavaScript |
| **Session** | Octobre – novembre 2026 |
| **Formateur** | Quentin Geerts |
