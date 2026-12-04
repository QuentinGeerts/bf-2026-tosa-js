# Le DOM

> Démos : [`algorithmique/demo08-introduction-dom`](../demonstrations/algorithmique/demo08-introduction-dom), [`dom/demo01-elements`](../demonstrations/dom/demo01-elements)

Le DOM (*Document Object Model*) est la représentation de la page HTML sous forme d'objets JavaScript. Grâce à lui, le script peut retrouver les éléments de la page, les modifier, en créer de nouveaux et en supprimer.

## Sélectionner un élément par son id : `getElementById`

**Définition** — `document.getElementById(id)` renvoie l'élément qui porte cet `id`, ou `null` s'il n'existe pas.

**Syntaxe**

```js
const element = document.getElementById("id");

const recuperation = document.getElementById("recuperation");
```

**À retenir**

- On donne l'id **sans** `#` (ce n'est pas un sélecteur CSS).
- Si le résultat est `null`, vérifie l'orthographe de l'id et que le script s'exécute après le chargement du HTML (`defer`).

**💡 Astuces** — Affiche toujours l'élément récupéré dans la console (`console.log("btn:", btn)`) avant de l'utiliser.

📚 [MDN – `Document.getElementById()`](https://developer.mozilla.org/fr/docs/Web/API/Document/getElementById)

## Sélectionner par classe ou par balise

**Définition** — `getElementsByClassName(classe)` et `getElementsByTagName(balise)` renvoient **tous** les éléments correspondants, dans une collection (`HTMLCollection`).

**Syntaxe**

```js
const titles = recuperation.getElementsByClassName("title");
const paragraphes = document.getElementsByTagName("p");

titles[0];                       // premier élément
for (const title of titles) {
  title.style.color = "red";
}
```

**À retenir**

- Le résultat est une collection, même s'il n'y a qu'un élément : on accède aux éléments avec `[index]` ou une boucle `for…of`.
- On peut chercher dans tout le document (`document.…`) ou seulement à l'intérieur d'un élément (`recuperation.…`).

📚 [MDN – `Document.getElementsByClassName()`](https://developer.mozilla.org/fr/docs/Web/API/Document/getElementsByClassName)

## Sélectionner avec un sélecteur CSS : `querySelector` et `querySelectorAll`

**Définition** — `querySelector(selecteur)` renvoie le **premier** élément qui correspond au sélecteur CSS ; `querySelectorAll(selecteur)` les renvoie **tous** (`NodeList`).

**Syntaxe**

```js
const premier = document.querySelector(".title + p");
const tous = document.querySelectorAll(".title + p");

for (const p of tous) p.style.fontStyle = "italic";
document.querySelector("#insertion");   // ici, l'id prend un #
```

**À retenir**

- Tous les sélecteurs CSS sont permis : `#id`, `.classe`, `balise`, combinateurs (`+`, `>`), attributs (`input[name="niveau"]:checked`).
- `querySelector` renvoie `null` si rien ne correspond.

📚 [MDN – `Document.querySelector()`](https://developer.mozilla.org/fr/docs/Web/API/Document/querySelector)

## Créer un élément : `createElement`

**Définition** — `document.createElement(balise)` crée un nouvel élément HTML en mémoire. On le configure (texte, id, attributs) puis on l'insère dans la page.

**Syntaxe**

```js
const pCustom = document.createElement("p");
pCustom.textContent = "Ceci est un paragraphe généré par JavaScript";
pCustom.id = "p-custom";
pCustom.title = "Paragraphe custom";

const img = document.createElement("img");
img.src = "…";
img.alt = "Texte de remplacement";
```

**À retenir**

- Tant qu'il n'est pas inséré (`append`…), l'élément n'apparaît pas dans la page.
- Les attributs HTML deviennent des propriétés : `id`, `title`, `src`, `alt`, `type`…

**💡 Astuces** — `console.dir(element)` affiche toutes les propriétés de l'élément, pratique pour trouver le nom d'une propriété.

📚 [MDN – `Document.createElement()`](https://developer.mozilla.org/fr/docs/Web/API/Document/createElement)

## Gérer les classes : `classList`

**Définition** — `classList` permet d'ajouter, de retirer ou d'inverser une classe CSS d'un élément sans toucher aux autres.

**Syntaxe**

```js
element.classList.add("classe");
element.classList.remove("classe");
element.classList.toggle("classe");  // ajoute si absente, retire si présente

pCustom.classList.add("p");
pCustom.classList.remove("m-10");
```

**À retenir**

- `class` est un mot réservé en JavaScript : `element.class` ne fonctionne pas.
- `className = "…"` remplace **toutes** les classes d'un coup : préfère `classList`.

📚 [MDN – `Element.classList`](https://developer.mozilla.org/fr/docs/Web/API/Element/classList)

## Modifier le style : `style`

**Définition** — La propriété `style` modifie le CSS directement sur l'élément (comme l'attribut HTML `style`).

**Syntaxe**

```js
element.style.propriete = "valeur";

p.style.color = "red";
p.style.backgroundColor = "aquamarine";  // background-color → backgroundColor
```

**À retenir**

- Les propriétés CSS avec un tiret s'écrivent en `camelCase` : `font-style` → `fontStyle`.
- Pour plusieurs règles, préfère une classe CSS ajoutée avec `classList`.

📚 [MDN – `HTMLElement.style`](https://developer.mozilla.org/fr/docs/Web/API/HTMLElement/style)

## Insérer un élément : `append` et `appendChild`

**Définition** — `parent.append(...elements)` et `parent.appendChild(element)` ajoutent un élément comme **dernier enfant** du parent.

**Syntaxe**

```js
container.append(p);
divInsertion.append(btnCustom, pCustom);   // plusieurs d'un coup

const button = container.appendChild(document.createElement("button"));
button.textContent = "Petit bouton :)";
```

**À retenir**

- `append` accepte plusieurs éléments (et du texte) mais ne renvoie rien.
- `appendChild` n'accepte qu'un élément mais le **renvoie** : on peut le créer et l'insérer en une ligne, puis le configurer.

📚 [MDN – `Element.append()`](https://developer.mozilla.org/fr/docs/Web/API/Element/append)

## Insérer à une position précise : `insertBefore` et `insertAdjacentElement`

**Définition** — `parent.insertBefore(nouveau, reference)` insère un élément juste avant un autre enfant. `element.insertAdjacentElement(position, nouveau)` insère par rapport à un élément, à l'une des quatre positions.

**Syntaxe**

```js
const newP = divInsertion.insertBefore(document.createElement("p"), btnCustom);

p.insertAdjacentElement("beforebegin", el); // avant <p>
p.insertAdjacentElement("afterbegin", el);  // dans <p>, au début
p.insertAdjacentElement("beforeend", el);   // dans <p>, à la fin
p.insertAdjacentElement("afterend", el);    // après </p>
```

**À retenir**

- `before…` / `after…` + `begin` / `end` : `begin` et `end` désignent la balise ouvrante et la balise fermante.
- Les deux méthodes renvoient l'élément inséré.

📚 [MDN – `Element.insertAdjacentElement()`](https://developer.mozilla.org/fr/docs/Web/API/Element/insertAdjacentElement)

## Supprimer un élément : `removeChild`

**Définition** — `parent.removeChild(enfant)` retire un enfant de la page et le renvoie : il existe toujours en mémoire et peut être réinséré ailleurs.

**Syntaxe**

```js
const pCustom2 = divInsertion.removeChild(document.getElementById("p-custom"));
divInsertion.append(pCustom2);  // déplacé à la fin
```

**À retenir**

- On appelle la méthode sur le **parent**, en lui donnant l'enfant à retirer.

📚 [MDN – `Node.removeChild()`](https://developer.mozilla.org/fr/docs/Web/API/Node/removeChild)

## Les enfants d'un élément : `children`

**Définition** — `element.children` renvoie la collection des éléments enfants directs.

**Syntaxe**

```js
for (const element of divInsertion.children) {
  // chaque enfant
}

divInsertion.textContent = "";  // vide tout le contenu de l'élément
```

**À retenir**

- `textContent = ""` est la manière la plus simple de supprimer tous les enfants d'un élément, par exemple avant de réafficher une liste.

📚 [MDN – `Element.children`](https://developer.mozilla.org/fr/docs/Web/API/Element/children)
