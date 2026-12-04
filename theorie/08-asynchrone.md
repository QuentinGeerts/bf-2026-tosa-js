# L'asynchrone

> Démo : [`asynchronicite`](../demonstrations/asynchronicite)

Certaines opérations prennent du temps : un minuteur, une requête vers un serveur… JavaScript ne les attend pas : il continue le reste du code et traite le résultat plus tard. La démo suit 8 étapes, des callbacks imbriqués jusqu'à `fetch`, en passant par les promesses et `async` / `await`.

## Synchrone et asynchrone : `setTimeout`

**Définition** — Le code **synchrone** s'exécute ligne après ligne. Une opération **asynchrone** est lancée maintenant et se termine plus tard, sans bloquer la suite. `setTimeout(fonction, ms)` programme une fonction à exécuter après un délai.

**Syntaxe**

```js
setTimeout(callback, delaiEnMs);

console.log("A");
setTimeout(() => console.log("B"), 1000);
console.log("C");
// Affiche : A, C, puis B une seconde plus tard
```

**À retenir**

- JavaScript est **non bloquant** : il n'attend pas la fin du `setTimeout` pour exécuter la ligne suivante.
- `console.time("delai")` / `console.timeEnd("delai")` mesurent le temps écoulé.

📚 [MDN – `setTimeout()`](https://developer.mozilla.org/fr/docs/Web/API/setTimeout)

## Les callbacks imbriqués

**Définition** — Avant les promesses, pour enchaîner des actions asynchrones, on plaçait chaque étape dans le callback de la précédente.

**Syntaxe**

```js
setTimeout(() => {
  console.log("1. Connexion");
  setTimeout(() => {
    console.log("2. Chargement du profil");
    setTimeout(() => {
      console.log("3. Affichage");
    }, 500);
  }, 500);
}, 500);
```

**À retenir**

- Chaque étape ajoute un niveau d'indentation : le code devient vite illisible (*callback hell*), et les erreurs doivent être gérées à chaque niveau.
- Les promesses ont été créées pour résoudre ce problème.

📚 [MDN – Fonction de rappel (callback)](https://developer.mozilla.org/fr/docs/Glossary/Callback_function)

## Créer une promesse

**Définition** — Une promesse (`Promise`) représente une valeur qui arrivera plus tard. Elle est d'abord **en attente** (*pending*), puis **tenue** (`resolve(valeur)`) ou **rompue** (`reject(erreur)`).

**Syntaxe**

```js
new Promise((resolve, reject) => { … });

function attendre(ms, value = `${ms} ms écoulées`) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error("Durée négative"));  // échec
      return;
    }
    setTimeout(() => resolve(value), ms);   // succès
  });
}
```

**À retenir**

- Une promesse ne change d'état qu'une seule fois : une fois tenue ou rompue, c'est définitif.
- Rejette avec un objet `Error` : le code qui reçoit l'erreur peut lire `error.message`.

📚 [MDN – `Promise`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise)

## Consommer une promesse : `then`, `catch`, `finally`

**Définition** — `.then(callback)` reçoit la valeur en cas de succès, `.catch(callback)` reçoit l'erreur en cas d'échec, `.finally(callback)` s'exécute dans tous les cas.

**Syntaxe**

```js
attendre(1000)
  .then((message) => console.log(`Succès: ${message}`))
  .catch((error) => console.log(`Erreur: ${error.message}`))
  .finally(() => console.log("Terminé (dans tous les cas)"));
```

**À retenir**

- `finally` sert au « ménage » qui doit toujours avoir lieu (réactiver un bouton, masquer un chargement).

📚 [MDN – Utiliser les promesses](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Using_promises)

## Chaîner les `.then()`

**Définition** — `.then()` renvoie une nouvelle promesse : on peut donc enchaîner plusieurs `.then()`. Chacun reçoit ce que le précédent a retourné ; si c'est une promesse, il attend qu'elle soit résolue.

**Syntaxe**

```js
attendre(500, "Connexion")
  .then((r) => {
    console.log("1. ", r);
    return attendre(500, "Chargement du profil"); // promesse : on attend
  })
  .then((r) => {
    console.log("2. ", r);
    return "Affichage";                            // valeur : transmise tout de suite
  })
  .then((r) => {
    throw new Error("Profil incomplet");
  })
  .then(() => console.log("Jamais affiché"))
  .catch((erreur) => console.log("Erreur attrapée: ", erreur.message));
```

**À retenir**

- La chaîne reste « à plat » : c'est l'étape 2 (callbacks imbriqués) sans l'imbrication.
- Une erreur saute directement au `.catch` : les `.then` suivants sont ignorés.
- Oublier le `return` dans un `.then` : le suivant reçoit `undefined` et n'attend rien.

📚 [MDN – `Promise.prototype.then()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)

## `async` / `await`

**Définition** — `async` devant une fonction lui fait toujours renvoyer une promesse. À l'intérieur, `await` met la fonction en pause jusqu'au résultat d'une promesse. Le code asynchrone s'écrit alors comme du code « normal », avec `try…catch` pour les erreurs.

**Syntaxe**

```js
async function etape5() {
  try {
    console.log("1. ", await attendre(500, "Connexion"));
    console.log("2. ", await attendre(500, "Chargement du profil"));
    await attendre(-1);            // reject → on saute dans le catch
  } catch (error) {
    console.log("Erreur: ", error.message);
  }
}

async function calculer() { return 42; }
const resultat = calculer();      // une Promise, pas 42
console.log(await resultat);      // 42 (dans une fonction async)
```

**À retenir**

- `await` ne s'utilise que dans une fonction `async` (ou au niveau principal d'un module).
- Sans `await`, on récupère la promesse, pas la valeur.
- `try…catch` remplace `.catch()`, `finally` remplace `.finally()`.

📚 [MDN – `async function`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/async_function)

## Séquentiel ou parallèle : `Promise.all`

**Définition** — Deux `await` à la suite s'exécutent l'un après l'autre. `Promise.all([…])` lance plusieurs promesses en même temps et attend qu'elles soient **toutes** terminées ; il renvoie le tableau de leurs résultats.

**Syntaxe**

```js
// Séquentiel : 1 s + 1 s = 2 s
await attendre(1000);
await attendre(1000);

// Parallèle : 1 s
const resultats = await Promise.all([attendre(1000, "A"), attendre(1000, "B")]);
// resultats : ["A", "B"]
```

**À retenir**

- Si une seule promesse échoue, `Promise.all` échoue.
- Les résultats sont dans le même ordre que les promesses données, quel que soit l'ordre d'arrivée.

📚 [MDN – `Promise.all()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

## L'ordre d'exécution : la boucle d'événements

**Définition** — La boucle d'événements (*event loop*) décide de l'ordre d'exécution : d'abord tout le code synchrone, puis les suites de promesses résolues (`.then`, suite d'un `await`), puis les minuteurs (`setTimeout`), même à 0 ms.

**Syntaxe**

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A D C B
```

**À retenir**

- `setTimeout(…, 0)` ne veut pas dire « tout de suite » mais « dès que tout le reste est fini ».
- Les promesses passent avant les minuteurs.

📚 [MDN – Modèle d'exécution JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Execution_model)

## Charger des données : `fetch`

**Définition** — `fetch(url)` envoie une requête HTTP et renvoie une promesse. Il y a deux attentes : la réponse (`Response`), puis son contenu (`response.json()`).

**Syntaxe**

```js
async function chargerUtilisateurs() {
  statut.textContent = "Chargement...";
  charger.disabled = true;               // éviter les doubles clics
  try {
    const response = await fetch(`${URL_API}/users`);
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const utilisateurs = await response.json();
    // … afficher les utilisateurs
  } catch (error) {
    statut.textContent = "Impossible de charger les utilisateurs : " + error.message;
  } finally {
    charger.disabled = false;
  }
}
```

**À retenir**

- Piège : `fetch` ne rejette **pas** une réponse 404 ou 500. Il faut tester `response.ok` ; le `catch` ne reçoit que les erreurs réseau (et celles qu'on lance).
- `response.json()` renvoie aussi une promesse : il faut l'attendre.
- Ouvre la démo avec **Live Server** : depuis `file://`, certaines requêtes sont bloquées.

📚 [MDN – Utiliser l'API Fetch](https://developer.mozilla.org/fr/docs/Web/API/Fetch_API/Using_Fetch)
