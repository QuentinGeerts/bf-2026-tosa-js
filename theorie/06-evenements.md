# Les événements

> Démos : [`dom/demo02-evenements`](../demonstrations/dom/demo02-evenements), [`algorithmique/demo08-introduction-dom`](../demonstrations/algorithmique/demo08-introduction-dom)

Un événement est quelque chose qui se passe dans la page : un clic, une touche, une saisie, la fin du chargement… Le script « écoute » ces événements et exécute une fonction quand ils se produisent : c'est ce qui rend la page interactive.

## Écouter un événement : `addEventListener`

**Définition** — `element.addEventListener(type, fonction)` enregistre une fonction (un callback) à exécuter chaque fois que l'événement `type` se produit sur l'élément.

**Syntaxe**

```js
element.addEventListener("type", callback);

btnProductCreate.addEventListener("click", () => {
  const newProduct = handleForm();
  products.push(newProduct);
  catalogue.append(createCard(newProduct));
});

productDiv.addEventListener("mouseenter", highlight);  // fonction nommée, sans ()
```

**À retenir**

- Le type s'écrit **sans** `on` : `"click"`, pas `"onclick"`.
- On passe la fonction **sans parenthèses** : `highlight`, pas `highlight()`.
- `element.onclick = () => …` (vu dans les premières démos) ne garde qu'une seule fonction ; `addEventListener` peut en enregistrer plusieurs.

📚 [MDN – `EventTarget.addEventListener()`](https://developer.mozilla.org/fr/docs/Web/API/EventTarget/addEventListener)

## Attendre le chargement de la page : `DOMContentLoaded`

**Définition** — L'événement `DOMContentLoaded` se déclenche quand tout le HTML a été lu et que le DOM est prêt : les éléments peuvent être récupérés sans risque.

**Syntaxe**

```js
window.addEventListener("DOMContentLoaded", () => {
  for (const pokemon of pokemons) {
    const div = pokemonsContainer.appendChild(document.createElement("div"));
    div.textContent = `${pokemon.nom} niv.${pokemon.niveau}`;
  }
});
```

**À retenir**

- Avec `<script defer>`, le script s'exécute déjà après le chargement du HTML ; `DOMContentLoaded` reste utile pour regrouper le code d'initialisation.

📚 [MDN – `Document` : événement `DOMContentLoaded`](https://developer.mozilla.org/fr/docs/Web/API/Document/DOMContentLoaded_event)

## L'objet événement

**Définition** — Le callback reçoit en paramètre un objet qui décrit l'événement (souvent nommé `e` ou `event`) : l'élément concerné (`e.target`), la touche appuyée (`e.key`)…

**Syntaxe**

```js
search.addEventListener("input", (e) => {
  console.log(e.target.value);   // l'élément qui a déclenché l'événement
});

function highlight(event) {
  this.classList.toggle("highlight");  // this : l'élément qui écoute
}
```

**À retenir**

- `e.target` est l'élément sur lequel l'événement s'est produit.
- Dans une fonction déclarée avec `function`, `this` désigne l'élément qui écoute. Dans une fonction fléchée, `this` ne fonctionne pas ainsi : utilise `e.target` ou `e.currentTarget`.

**💡 Astuces** — `console.log(e)` dans le callback montre toutes les informations disponibles sur l'événement.

📚 [MDN – `Event.target`](https://developer.mozilla.org/fr/docs/Web/API/Event/target)

## Le clic : `click`

**Définition** — L'événement `click` se déclenche quand l'utilisateur clique sur l'élément (ou l'active au clavier pour un bouton).

**Syntaxe**

```js
btnCustom.addEventListener("click", () => alert("Hello"));
```

📚 [MDN – `Element` : événement `click`](https://developer.mozilla.org/fr/docs/Web/API/Element/click_event)

## Le survol : `mouseenter` et `mouseleave`

**Définition** — `mouseenter` se déclenche quand la souris entre sur un élément, `mouseleave` quand elle en sort.

**Syntaxe**

```js
productDiv.addEventListener("mouseenter", highlight);
productDiv.addEventListener("mouseleave", highlight);

function highlight() {
  this.classList.toggle("highlight");  // ajoutée à l'entrée, retirée à la sortie
}
```

**À retenir**

- Associés à `classList.toggle`, ces deux événements suffisent pour un effet de survol en JavaScript.

📚 [MDN – `Element` : événement `mouseenter`](https://developer.mozilla.org/fr/docs/Web/API/Element/mouseenter_event)

## Le clavier : `keydown`

**Définition** — `keydown` se déclenche à chaque touche enfoncée. `e.key` contient le nom de la touche (`"a"`, `"Enter"`, `"Escape"`…).

**Syntaxe**

```js
search.addEventListener("keydown", (e) => {
  if (e.key != "Enter") return;
  console.log("Touche appuyée:", e.key);
});
```

**À retenir**

- `keydown` détecte aussi les touches spéciales (`Ctrl`, `Alt`, flèches, `Escape`) ; pour réagir au texte saisi, utilise plutôt `input`.

📚 [MDN – `Element` : événement `keydown`](https://developer.mozilla.org/fr/docs/Web/API/Element/keydown_event)

## La saisie : `input`

**Définition** — `input` se déclenche à chaque modification de la valeur d'un champ (lettre tapée, collage, suppression).

**Syntaxe**

```js
search.addEventListener("input", (e) => {
  initCatalog(productFilter(e.target.value));
});

function productFilter(productName) {
  return products.filter((p) =>
    p.name.toLowerCase().includes(productName.toLowerCase()),
  );
}
```

**À retenir**

- Idéal pour une recherche « en direct » : on filtre la liste puis on réaffiche tout.
- `toLowerCase()` des deux côtés rend la recherche insensible aux majuscules.
- `filter()` crée un nouveau tableau avec les éléments pour lesquels le callback renvoie `true`.

📚 [MDN – `Element` : événement `input`](https://developer.mozilla.org/fr/docs/Web/API/Element/input_event)

## Empêcher le comportement par défaut : `preventDefault`

**Définition** — Certains événements ont une action par défaut du navigateur (menu du clic droit, copie, envoi d'un formulaire…). `e.preventDefault()` l'annule.

**Syntaxe**

```js
window.addEventListener("contextmenu", (e) => {
  e.preventDefault();   // plus de menu au clic droit
});

window.addEventListener("copy", (e) => {
  e.preventDefault();
  console.log("Tu as voulu copier:", window.getSelection().toString());
});
```

**À retenir**

- Le cas le plus courant est l'envoi d'un formulaire (`submit`), qui recharge la page par défaut.

📚 [MDN – `Event.preventDefault()`](https://developer.mozilla.org/fr/docs/Web/API/Event/preventDefault)
