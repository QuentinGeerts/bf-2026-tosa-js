/* =========================================================================
   PIZZERIA ASYNC — CORRECTION
   =========================================================================
   Correction du squelette exercices/exo-pizzeria-async/exercice.js.
   Chaque TODO est repris avec sa consigne, puis complété.
   Les helpers UI fournis dans le squelette sont repris tels quels.
   ========================================================================= */


// =====================================================================
// CONSTANTES & ÉTAT GLOBAL (déjà fait)
// =====================================================================

// Liste des garnitures possibles, choisies aléatoirement plus tard
const GARNITURES = ["jambon", "olives", "champignons", "poivrons", "oignons", "fromage", "tomate", "basilic"];

// Compteur incrémenté à chaque nouvelle commande (pour l'id)
let prochainId = 1;

// Compteurs pour les statistiques
const stats = {
    enCours: 0,
    livrees: 0,
    perdues: 0,
};


// =====================================================================
// TODO N°1 — Récupération des éléments du DOM
// =====================================================================
// (Les helpers fournis récupèrent eux-mêmes leurs éléments ; ces constantes
// servent au bouton "Commander" et au formulaire.)

const selectType = document.getElementById("type-pizza");
const inputNbGarnitures = document.getElementById("nb-garnitures");
const btnCommander = document.getElementById("btn-commander");
const listeCommandes = document.getElementById("liste-commandes");
const journal = document.getElementById("journal");
const statCours = document.getElementById("stat-cours");
const statLivrees = document.getElementById("stat-livrees");
const statPerdues = document.getElementById("stat-perdues");


// =====================================================================
// HELPERS UI (déjà faits)
// =====================================================================

/** Ajoute une ligne dans le journal (type = "info" | "ok" | "err"). */
function logJournal(message, type = "info") {
    const journal = document.getElementById("journal");
    const heure = new Date().toLocaleTimeString("fr-FR");
    const ligne = document.createElement("p");
    ligne.className = "ligne";
    ligne.innerHTML = `<span class="heure">${heure}</span><span class="${type}">${message}</span>`;
    journal.prepend(ligne);
}

/** Met à jour les 3 compteurs de l'UI à partir de l'objet `stats`. */
function rafraichirStats() {
    document.getElementById("stat-cours").textContent = stats.enCours;
    document.getElementById("stat-livrees").textContent = stats.livrees;
    document.getElementById("stat-perdues").textContent = stats.perdues;
}

/** Crée la carte HTML d'une commande et l'insère dans la liste. */
function creerCarteCommande(commande) {
    const liste = document.getElementById("liste-commandes");
    // Si c'est la 1ère commande, on retire le message "Aucune commande..."
    const vide = liste.querySelector(".vide");
    if (vide) vide.remove();

    const carte = document.createElement("div");
    carte.className = "commande";
    carte.id = `commande-${commande.id}`;
    carte.innerHTML = `
        <div class="commande-titre">
            <span>#${String(commande.id).padStart(3, "0")} — ${commande.type}</span>
            <span class="commande-temps"></span>
        </div>
        <div class="commande-statut">Nouvelle commande...</div>
        <div class="progress"><div class="progress-bar"></div></div>
    `;
    liste.prepend(carte);
    return carte;
}

/** Met à jour le texte de statut d'une commande. */
function setStatut(commande, texte) {
    commande.carte.querySelector(".commande-statut").textContent = texte;
}

/** Affiche/met à jour la barre de progression (pourcentage entre 0 et 100). */
function setProgress(commande, pourcent) {
    const progress = commande.carte.querySelector(".progress");
    const bar = commande.carte.querySelector(".progress-bar");
    progress.classList.add("visible");
    bar.style.width = `${pourcent}%`;
}

/** Marque la commande comme livrée (vert) ou échouée (rouge). */
function finaliserCarte(commande, succes) {
    commande.carte.classList.add(succes ? "succes" : "echec");
    commande.carte.querySelector(".progress").classList.remove("visible");
}

/** Numéro d'affichage d'une commande : 1 → "#001" (même format que la carte). */
function numero(commande) {
    return `#${String(commande.id).padStart(3, "0")}`;
}


// =====================================================================
// TODO N°2 — Utilitaire `delai(ms)`
// =====================================================================
// Retourne une Promise qui se résout après `ms` millisecondes.

function delai(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}


// =====================================================================
// TODO N°3 — `preparerPate(commande)`
// =====================================================================

async function preparerPate(commande) {
    setStatut(commande, "Préparation de la pâte...");
    await delai(1500);
    verifierAnnulation(commande); // [BONUS B2]
    logJournal(`Pâte prête pour ${numero(commande)}`, "ok");
}


// =====================================================================
// TODO N°4 — `ajouterGarniture(commande, nom)`
// =====================================================================

async function ajouterGarniture(commande, nom) {
    // Math.random() donne un nombre entre 0 et 1 (exclu) :
    // × 600 → entre 0 et 600, + 300 → entre 300 et 900
    const duree = 300 + Math.floor(Math.random() * 601);
    await delai(duree);
    logJournal(`Garniture ${nom} ajoutée à ${numero(commande)}`);
}


// =====================================================================
// TODO N°5 — `ajouterToutesLesGarnitures(commande)`
// =====================================================================

async function ajouterToutesLesGarnitures(commande) {
    // 1. Choisir nbGarnitures garnitures au hasard, sans doublon :
    //    on pioche dans une copie de la liste et on retire chaque garniture piochée
    const disponibles = Array.from(GARNITURES);
    const choisies = [];
    for (let i = 0; i < commande.nbGarnitures; i++) {
        const index = Math.floor(Math.random() * disponibles.length);
        choisies.push(disponibles.splice(index, 1)[0]);
    }

    // 2. Statut
    setStatut(commande, "Ajout des garnitures en parallèle...");

    // 3. map lance TOUTES les ajouterGarniture tout de suite (un tableau de promesses)…
    const promesses = choisies.map((g) => ajouterGarniture(commande, g));

    // 4. … et Promise.all attend qu'elles soient TOUTES terminées
    await Promise.all(promesses);
    verifierAnnulation(commande); // [BONUS B2]

    // ⚠️ Version séquentielle (plus lente) à NE PAS faire ici :
    // for (const g of choisies) await ajouterGarniture(commande, g);
}


// =====================================================================
// TODO N°6 — `cuirePizza(commande)`
// =====================================================================
// 3000 ms au total : la barre passe de 0 % à 100 % par paliers de 10 % toutes les 300 ms.

async function cuirePizza(commande) {
    setStatut(commande, "Cuisson au four...");

    for (let p = 0; p <= 100; p += 10) {
        setProgress(commande, p);
        if (p < 100) await delai(300); // 10 attentes de 300 ms = 3000 ms
        verifierAnnulation(commande); // [BONUS B2]
    }

    logJournal(`Cuisson terminée pour ${numero(commande)}`, "ok");
}


// =====================================================================
// TODO N°7 — `livrerPizza(commande)`
// =====================================================================

async function livrerPizza(commande) {
    setStatut(commande, "Livraison en cours...");
    await delai(1000);
    verifierAnnulation(commande); // [BONUS B2]

    // 20 % de chances d'échec. Dans une fonction async, throw REJETTE la promesse retournée
    if (Math.random() < 0.2) {
        throw new Error("Livraison perdue");
    }

    logJournal(`Pizza ${numero(commande)} livrée !`, "ok");
}


// =====================================================================
// TODO N°8 et N°9 — `traiterCommande(commande)` + gestion d'erreur
// =====================================================================

async function traiterCommande(commande) {
    const debut = Date.now(); // [BONUS B1]

    try {
        // Les 4 étapes DANS L'ORDRE : chaque await attend la fin de l'étape précédente
        await preparerPate(commande);
        await ajouterToutesLesGarnitures(commande);
        await cuirePizza(commande);
        await livrerPizza(commande);

        setStatut(commande, "✓ Livrée");
        finaliserCarte(commande, true);
        stats.livrees++;
        stats.enCours--;
        rafraichirStats();
    } catch (erreur) {
        // N'importe quelle étape qui lance une erreur arrive ici (les suivantes sont sautées)
        setStatut(commande, `✗ ${erreur.message}`);
        finaliserCarte(commande, false);
        logJournal(`Commande ${numero(commande)} perdue : ${erreur.message}`, "err");
        stats.perdues++;
        stats.enCours--;
        rafraichirStats();
    } finally {
        // [BONUS B1] Temps total, que la commande ait réussi ou non
        const secondes = ((Date.now() - debut) / 1000).toFixed(1);
        commande.carte.querySelector(".commande-temps").textContent = `${secondes} s`;

        // [BONUS B2] La commande est terminée : plus rien à annuler
        commande.btnAnnuler.remove();
    }
}


// =====================================================================
// TODO N°10 — Branchement du bouton "Commander"
// =====================================================================

btnCommander.addEventListener("click", () => {
    // 1. Lire le type et le nombre de garnitures (borné entre 1 et 6)
    const type = selectType.value;
    let nbGarnitures = parseInt(inputNbGarnitures.value);
    if (isNaN(nbGarnitures) || nbGarnitures < 1) nbGarnitures = 1;
    if (nbGarnitures > 6) nbGarnitures = 6;

    // 2. L'objet commande
    const commande = {
        id: prochainId++,
        type: type,
        nbGarnitures: nbGarnitures,
        carte: null,
        annulee: false, // [BONUS B2]
    };

    // 3. La carte DOM, stockée dans la commande
    commande.carte = creerCarteCommande(commande);
    ajouterBoutonAnnuler(commande); // [BONUS B2]

    // 4. Statistiques
    stats.enCours++;
    rafraichirStats();

    // 6. Journal
    logJournal(`Nouvelle commande ${numero(commande)} (${commande.type})`, "info");

    // 5. Lancer le traitement SANS await : le clic se termine tout de suite,
    //    et on peut passer d'autres commandes pendant que celle-ci progresse
    traiterCommande(commande);
});


// =====================================================================
// BONUS B2 — Bouton "Annuler" (drapeau booléen sur la commande)
// =====================================================================
// Un setTimeout déjà lancé ne s'arrête pas : on lève un drapeau, et chaque étape
// le vérifie après ses attentes. S'il est levé, on lance une erreur → catch.

function ajouterBoutonAnnuler(commande) {
    const btn = document.createElement("button");
    btn.textContent = "Annuler";
    btn.addEventListener("click", () => {
        commande.annulee = true;
        btn.disabled = true;
        setStatut(commande, "Annulation demandée...");
    });
    commande.carte.querySelector(".commande-titre").append(btn);
    commande.btnAnnuler = btn;
}

function verifierAnnulation(commande) {
    if (commande.annulee) throw new Error("Commande annulée");
}
