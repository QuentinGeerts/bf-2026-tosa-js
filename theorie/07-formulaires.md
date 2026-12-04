# Les formulaires

> Démo : [`dom/demo03-formulaire`](../demonstrations/dom/demo03-formulaire)

Un formulaire collecte des données saisies par l'utilisateur. En JavaScript, on intercepte son envoi, on récupère les valeurs de chaque type de champ, on les valide et on affiche les erreurs, avant d'exploiter les données (ici, afficher une carte « inscrit »).

## Désactiver la validation du navigateur : `novalidate`

**Définition** — L'attribut HTML `novalidate` sur la balise `<form>` désactive les bulles de validation du navigateur (`required`, `type="email"`…), pour faire sa propre validation en JavaScript.

**Syntaxe**

```html
<form id="form-inscription" novalidate>
  …
  <button type="submit">S'inscrire</button>
  <button type="reset">Réinitialiser</button>
</form>
```

**À retenir**

- Un bouton `type="submit"` envoie le formulaire, un bouton `type="reset"` le remet à zéro, un bouton `type="button"` ne fait rien par défaut.
- Dans un `<form>`, un `<button>` sans `type` est un bouton `submit` : précise `type="button"` pour un bouton qui ne doit pas envoyer (ex. afficher le mot de passe).

📚 [MDN – `<form>` : l'élément de formulaire](https://developer.mozilla.org/fr/docs/Web/HTML/Element/form)

## L'événement `submit`

**Définition** — `submit` se déclenche quand le formulaire est envoyé : clic sur le bouton `submit` ou touche `Entrée` dans un champ. Par défaut, l'envoi recharge la page ; `e.preventDefault()` l'en empêche.

**Syntaxe**

```js
formInscription.addEventListener("submit", (e) => {
  e.preventDefault();

  const pseudoValide = validerPseudo();
  const emailValide = validerEmail();
  if (!pseudoValide || !emailValide) return;  // garde-fou

  inscrits.append(creerCarte(recupererValeurs()));
});
```

**À retenir**

- On écoute `submit` sur le **formulaire**, pas `click` sur le bouton : la touche `Entrée` est ainsi gérée aussi.
- On appelle **toutes** les fonctions de validation avant de tester leurs résultats, pour afficher toutes les erreurs d'un coup.

📚 [MDN – `HTMLFormElement` : événement `submit`](https://developer.mozilla.org/fr/docs/Web/API/HTMLFormElement/submit_event)

## Récupérer les valeurs selon le type de champ

**Définition** — Chaque type de champ se lit différemment : `value` pour les champs texte, `select` et `textarea` ; `checked` pour une case à cocher ; le bouton radio coché pour un groupe de radios.

**Syntaxe**

```js
return {
  pseudo: pseudo.value.trim(),        // texte, email, textarea, select → string
  age: Number(age.value),             // number → value est un STRING, à convertir
  newsletter: newsletter.checked,     // checkbox → booléen
  niveau: document.querySelector('input[name="niveau"]:checked').value, // radio
};
```

**À retenir**

- `value` est **toujours** un `string`, même pour `type="number"`.
- Les radios d'un même groupe partagent le même `name` ; le sélecteur `:checked` trouve celui qui est coché.
- Pour un `select`, `value` est la valeur de l'`option` choisie (`""` pour « --- Choisir --- »).

📚 [MDN – `HTMLInputElement`](https://developer.mozilla.org/fr/docs/Web/API/HTMLInputElement)

## Valider un champ

**Définition** — Une fonction de validation par champ vérifie les règles (obligatoire, longueur, bornes…), affiche le message d'erreur sous le champ et renvoie `true` (valide) ou `false` (invalide).

**Syntaxe**

```js
function validerPseudo() {
  const valeur = pseudo.value.trim();

  if (valeur === "") return afficherErreur(pseudo, "Le pseudo est obligatoire.");
  if (valeur.length < 3) return afficherErreur(pseudo, "Le pseudo doit faire au moins 3 caractères");

  return afficherValide(pseudo);
}

function afficherErreur(champ, texte = "") {
  document.getElementById(`erreur-${champ.id}`).textContent = texte;
  champ.classList.add("invalide");
  champ.classList.remove("valide");
  return false;
}
```

**À retenir**

- **Fail fast** : on teste d'abord ce qui peut poser problème et on sort dès la première erreur (`return`).
- Pour un nombre, on vérifie aussi `isNaN(valeur)` et les bornes (`valeur < 18 || valeur > 120`).
- Des classes CSS (`valide` / `invalide`) colorent la bordure du champ.

📚 [MDN – `String.prototype.trim()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/trim)

## Vérifier un format : les expressions régulières

**Définition** — Une expression régulière (*regex*) décrit un motif de texte. Sa méthode `test(texte)` renvoie `true` si le texte correspond au motif.

**Syntaxe**

```js
/motif/.test(texte)

const formatEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
formatEmail.test("quentin@exemple.be");  // true

/[A-Z]/.test(valeur);        // contient une majuscule ?
/\d/.test(valeur);           // contient un chiffre ?
/[^a-zA-Z0-9]/.test(valeur); // contient un caractère spécial ?
```

**À retenir**

- `^` et `$` ancrent le motif au début et à la fin : tout le texte doit correspondre.
- Avec le drapeau `g`, une regex réutilisée « se souvient » de sa dernière position et `test()` peut renvoyer `false` au deuxième appel : pour `test()`, n'utilise pas `g`.

📚 [MDN – Expressions rationnelles](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Regular_expressions)

## La validation « en direct » : `blur` et `input`

**Définition** — Sans attendre l'envoi, on peut valider un champ quand l'utilisateur le quitte (`blur`) ou à chaque caractère tapé (`input`).

**Syntaxe**

```js
pseudo.addEventListener("blur", validerPseudo);

message.addEventListener("input", () => {
  compteurMessage.textContent = `${message.value.length} / 100`;
});
```

**À retenir**

- `blur` évite d'afficher une erreur pendant que l'utilisateur est encore en train d'écrire.
- `input` convient pour un retour immédiat : compteur de caractères, force du mot de passe.

📚 [MDN – `Element` : événement `blur`](https://developer.mozilla.org/fr/docs/Web/API/Element/blur_event)

## L'événement `change`

**Définition** — `change` se déclenche quand la valeur d'un champ est validée : choix dans un `select`, case cochée ou décochée, radio sélectionnée (ou champ texte quitté après modification).

**Syntaxe**

```js
formation.addEventListener("change", (e) => {
  console.log("Formation choisie :", e.target.value);
});

newsletter.addEventListener("change", () => {
  console.log(newsletter.checked);
});
```

**À retenir**

- Différence avec `input` : sur un champ texte, `input` réagit à chaque lettre, `change` seulement quand on quitte le champ.

📚 [MDN – `HTMLElement` : événement `change`](https://developer.mozilla.org/fr/docs/Web/API/HTMLElement/change_event)

## L'événement `reset`

**Définition** — `reset` se déclenche quand le formulaire est remis à zéro (bouton `type="reset"`). Le navigateur vide les champs, mais pas ce que le script a ajouté (messages, classes, compteurs).

**Syntaxe**

```js
formInscription.addEventListener("reset", () => {
  retirerEtats();                          // classes valide / invalide, messages
  compteurMessage.textContent = "0 / 100";
  forcePassword.textContent = "";
});
```

**À retenir**

- Au moment où `reset` se déclenche, les champs ne sont **pas encore** vidés : ne relis pas leurs valeurs dans ce callback.

📚 [MDN – `HTMLFormElement` : événement `reset`](https://developer.mozilla.org/fr/docs/Web/API/HTMLFormElement/reset_event)

## Afficher ou masquer le mot de passe

**Définition** — Le `type` d'un `<input>` se modifie en JavaScript : passer de `password` à `text` affiche le mot de passe en clair.

**Syntaxe**

```js
showPasswordBtn.addEventListener("click", () => {
  if (password.type === "text") {
    password.type = "password";
    showPasswordBtn.textContent = "🙈";
  } else {
    password.type = "text";
    showPasswordBtn.textContent = "🐵";
  }
});
```

📚 [MDN – `<input type="password">`](https://developer.mozilla.org/fr/docs/Web/HTML/Element/input/password)

## Convertir en JSON : `JSON.stringify` et `JSON.parse`

**Définition** — `JSON.stringify(objet)` transforme un objet en texte au format JSON (pour l'envoyer à un serveur ou le stocker) ; `JSON.parse(texte)` fait l'inverse.

**Syntaxe**

```js
const objString = JSON.stringify(inscrit);  // '{"pseudo":"…","age":30,…}'
const objet = JSON.parse(objString);         // de nouveau un objet
```

**À retenir**

- Le résultat de `stringify` est un `string` : on ne peut plus lire `objString.pseudo`.

📚 [MDN – `JSON.stringify()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
