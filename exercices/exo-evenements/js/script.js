/*
  Les événements - Exercice récapitulatif : Mon équipe Pokémon

  Partie 1 - Afficher le Pokédex
  Partie 2 - Les événements de la souris (survol, clic, double-clic)
  Partie 3 - Les règles de l'équipe (titre, 6 maximum, pas de doublon, classe "choisi")
  Partie 4 - La recherche (événement input, sans tenir compte des majuscules)
  Bonus    - Échap vide la recherche, une couleur par type, tri par niveau

  L'énoncé complet se trouve dans exercices/exercices.md.
*/

const pokemons = [
  { nom: "Pikachu", type: "électrique", niveau: 45 },
  { nom: "Bulbizarre", type: "plante", niveau: 12 },
  { nom: "Salamèche", type: "feu", niveau: 18 },
  { nom: "Carapuce", type: "eau", niveau: 15 },
  { nom: "Rondoudou", type: "normal", niveau: 22 },
  { nom: "Évoli", type: "normal", niveau: 30 },
  { nom: "Ronflex", type: "normal", niveau: 52 },
  { nom: "Dracaufeu", type: "feu", niveau: 68 },
  { nom: "Mewtwo", type: "psy", niveau: 70 },
  { nom: "Psykokwak", type: "eau", niveau: 27 },
];

// Récupération des éléments HTML
const recherche = document.getElementById("recherche");
const pokedex = document.getElementById("pokedex");
const titreEquipe = document.getElementById("titre-equipe");
const listeEquipe = document.getElementById("equipe");

// L'état de l'équipe est gardé dans un tableau (les noms des Pokémon choisis).
// C'est lui qui dit combien il y en a (length) et lesquels (includes).
const equipe = [];
const TAILLE_MAX = 6;


// Partie 1 - Afficher le Pokédex

/**
 * Vide le Pokédex puis crée une carte pour chaque Pokémon de la liste.
 *
 * @param {Array} liste Les Pokémon à afficher
 */
function afficherPokedex(liste) {
  pokedex.textContent = ""; // on vide avant de réafficher

  // Partie 4.3 - Aucun résultat
  if (liste.length === 0) {
    pokedex.textContent = "Aucun Pokémon trouvé";
    return;
  }

  for (const pokemon of liste) {
    pokedex.append(creerCarte(pokemon));
  }
}

/**
 * Crée la carte d'un Pokémon avec ses événements.
 *
 * @param {Object} pokemon Le Pokémon à afficher
 * @returns {HTMLElement} La carte
 */
function creerCarte(pokemon) {
  const carte = document.createElement("div");
  carte.classList.add("carte");
  carte.classList.add(pokemon.type); // [BONUS] classe CSS par type
  carte.dataset.nom = pokemon.nom; // pour retrouver la carte plus tard (attribut data-nom)

  // Si le Pokémon est déjà dans l'équipe (ex. après une recherche), la carte reste grisée
  if (equipe.includes(pokemon.nom)) carte.classList.add("choisi");

  const nom = carte.appendChild(document.createElement("p"));
  nom.classList.add("nom");
  nom.textContent = pokemon.nom;

  const type = carte.appendChild(document.createElement("p"));
  type.textContent = pokemon.type;

  const niveau = carte.appendChild(document.createElement("p"));
  niveau.classList.add("niveau");

  // Partie 2.1 - Survol : afficher puis cacher le niveau
  carte.addEventListener("mouseenter", () => {
    niveau.textContent = `Niv. ${pokemon.niveau}`;
  });
  carte.addEventListener("mouseleave", () => {
    niveau.textContent = "";
  });

  // Partie 2.2 - Clic : ajouter à l'équipe
  carte.addEventListener("click", () => {
    ajouterAEquipe(pokemon, carte);
  });

  return carte;
}


// Partie 2 et 3 - L'équipe

function ajouterAEquipe(pokemon, carte) {
  // Partie 3.2 - Équipe pleine : on ne fait rien
  if (equipe.length >= TAILLE_MAX) return;

  // Partie 3.3 - Déjà dans l'équipe : on ne fait rien
  if (equipe.includes(pokemon.nom)) return;

  // 1. Mettre à jour l'état
  equipe.push(pokemon.nom);

  // 2. Mettre à jour l'affichage
  carte.classList.add("choisi");

  const li = document.createElement("li");
  li.textContent = pokemon.nom;

  // Partie 2.3 - Double-clic : retirer de l'équipe
  li.addEventListener("dblclick", () => {
    retirerDeEquipe(pokemon.nom, li);
  });

  listeEquipe.append(li);
  mettreAJourTitre();
}

function retirerDeEquipe(nomPokemon, li) {
  // 1. Retirer le nom du tableau : on cherche sa position, puis splice
  const index = equipe.indexOf(nomPokemon);
  equipe.splice(index, 1);

  // 2. Retirer le li de la liste
  listeEquipe.removeChild(li);

  // 3. La carte (si elle est affichée) perd la classe "choisi"
  for (const carte of pokedex.children) {
    if (carte.dataset.nom === nomPokemon) {
      carte.classList.remove("choisi");
    }
  }

  mettreAJourTitre();
}

// Partie 3.1 - Le titre suit le nombre de Pokémon
function mettreAJourTitre() {
  titreEquipe.textContent = `Mon équipe (${equipe.length} / ${TAILLE_MAX})`;
}


// Partie 4 - La recherche

/**
 * Retourne les Pokémon dont le nom contient le texte du champ recherche.
 */
function filtrerParRecherche() {
  const texte = recherche.value.trim().toLowerCase();
  return pokemons.filter((p) => p.nom.toLowerCase().includes(texte));
}

// À chaque lettre tapée, on réaffiche le Pokédex avec la liste filtrée
recherche.addEventListener("input", () => {
  afficherPokedex(filtrerParRecherche());
});

// [BONUS] La touche Échap vide la recherche et réaffiche tout le Pokédex
recherche.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    recherche.value = "";
    afficherPokedex(pokemons);
  }
});

// [BONUS] Bouton "Trier par niveau" (créé en JavaScript, comme le reste)
const btnTri = document.createElement("button");
btnTri.id = "tri";
btnTri.textContent = "Trier par niveau";
recherche.insertAdjacentElement("afterend", btnTri);

btnTri.addEventListener("click", () => {
  // toSorted : copie triée, le tableau pokemons garde son ordre d'origine
  const tries = filtrerParRecherche().toSorted((a, b) => b.niveau - a.niveau);
  afficherPokedex(tries);
});


// Partie 1.3 - Affichage au chargement de la page
afficherPokedex(pokemons);
