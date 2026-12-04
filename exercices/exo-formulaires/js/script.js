/*
  Les formulaires - Exercice : La pizzeria "Da Mario"

  Partie 1 - Le formulaire (HTML) → voir index.html
  Partie 2 - Le prix en direct
  Partie 3 - La validation
  Partie 4 - La commande
  Partie 5 - Annuler
  Bonus    - Livraison, compteur des commandes, bouton "Supprimer"

  L'énoncé complet se trouve dans exercices/exercices.md.
*/

window.addEventListener("DOMContentLoaded", () => {
  // Récupération des éléments
  const form = document.getElementById("form-commande");
  const nom = document.getElementById("nom");
  const telephone = document.getElementById("telephone");
  const pizza = document.getElementById("pizza");
  const quantite = document.getElementById("quantite");
  const remarque = document.getElementById("remarque");
  const compteurRemarque = document.getElementById("compteur-remarque");
  const prixTotal = document.getElementById("prix-total");
  const zoneCommandes = document.getElementById("commandes");

  // [BONUS]
  const livraison = document.getElementById("livraison");
  const blocAdresse = document.getElementById("bloc-adresse");
  const adresse = document.getElementById("adresse");
  const compteurCommandes = document.getElementById("compteur-commandes");

  const PRIX_LIVRAISON = 3;
  const commandes = []; // [BONUS] toutes les commandes passées (pour le compteur)


  // Partie 2 - Le prix en direct

  /**
   * Calcule le prix total de la commande en cours.
   *
   * @returns {number} (prix de la taille + prix des suppléments cochés) × quantité
   */
  function calculerTotal() {
    // Le radio coché du groupe "taille" (son value contient le prix)
    const prixTaille = Number(document.querySelector("input[name='taille']:checked").value);

    // Tous les suppléments cochés d'un coup
    let prixSupplements = 0;
    for (const supplement of document.querySelectorAll("input[name='supplement']:checked")) {
      prixSupplements += Number(supplement.value);
    }

    // Une quantité vide ou invalide compte pour 0
    const qte = Number(quantite.value) || 0;

    let total = (prixTaille + prixSupplements) * qte;

    // [BONUS] Livraison : +3 € par commande
    if (livraison.checked) total += PRIX_LIVRAISON;

    return total;
  }

  function afficherTotal() {
    // toFixed(2) : toujours 2 décimales
    prixTotal.textContent = `Total : ${calculerTotal().toFixed(2)} €`;
  }

  // Un seul écouteur sur le formulaire : l'événement "input" de chaque champ remonte jusqu'à lui
  form.addEventListener("input", afficherTotal);

  // Compteur de caractères de la remarque
  remarque.addEventListener("input", () => {
    compteurRemarque.textContent = `${remarque.value.length} / 80`;
  });

  // [BONUS] Le champ adresse n'apparaît que si la livraison est cochée
  livraison.addEventListener("change", () => {
    blocAdresse.hidden = !livraison.checked;
    if (!livraison.checked) retirerEtat(adresse);
  });


  // Partie 3 - La validation

  // Affiche le message sous le champ (span "erreur-[id]") et met la bordure rouge
  function afficherErreur(champ, message) {
    document.getElementById(`erreur-${champ.id}`).textContent = message;
    champ.classList.add("invalide");
    champ.classList.remove("valide");
    return false;
  }

  function afficherValide(champ) {
    document.getElementById(`erreur-${champ.id}`).textContent = "";
    champ.classList.add("valide");
    champ.classList.remove("invalide");
    return true;
  }

  function retirerEtat(champ) {
    document.getElementById(`erreur-${champ.id}`).textContent = "";
    champ.classList.remove("valide", "invalide");
  }

  function validerNom() {
    const valeur = nom.value.trim();
    if (valeur === "") return afficherErreur(nom, "Le nom est obligatoire");
    if (valeur.length < 2) return afficherErreur(nom, "Le nom est trop court");
    return afficherValide(nom);
  }

  function validerTelephone() {
    const valeur = telephone.value.trim();

    // 10 chiffres, le premier est un 0 : ^0 puis exactement 9 chiffres (\d{9}) jusqu'à la fin
    const formatTelephone = /^0\d{9}$/;

    // Version avec l'indice de l'énoncé :
    // const valide = valeur.length === 10 && valeur.startsWith("0") && !isNaN(Number(valeur));
    // ⚠️ elle accepte "0470.12345" (Number y voit un nombre décimal) : la regex est plus stricte

    if (!formatTelephone.test(valeur)) {
      return afficherErreur(telephone, "Le numéro doit contenir 10 chiffres et commencer par 0");
    }
    return afficherValide(telephone);
  }

  function validerPizza() {
    if (pizza.value === "") return afficherErreur(pizza, "Choisis une pizza");
    return afficherValide(pizza);
  }

  function validerQuantite() {
    const valeur = Number(quantite.value);
    if (quantite.value === "" || isNaN(valeur) || valeur < 1 || valeur > 10) {
      return afficherErreur(quantite, "La quantité doit être entre 1 et 10");
    }
    return afficherValide(quantite);
  }

  // [BONUS] L'adresse n'est obligatoire qu'en cas de livraison
  function validerAdresse() {
    if (!livraison.checked) return true;
    if (adresse.value.trim() === "") return afficherErreur(adresse, "L'adresse est obligatoire pour une livraison");
    return afficherValide(adresse);
  }

  // Partie 3.2 - Vérification quand on quitte le champ
  nom.addEventListener("blur", validerNom);
  telephone.addEventListener("blur", validerTelephone);


  // Partie 4 - La commande

  form.addEventListener("submit", (e) => {
    // Partie 3 - La page ne doit pas se recharger
    e.preventDefault();

    // Partie 3.1 - On appelle TOUTES les validations pour afficher toutes les erreurs d'un coup
    // (avec des || directement, JavaScript s'arrêterait à la première erreur)
    const nomValide = validerNom();
    const telephoneValide = validerTelephone();
    const pizzaValide = validerPizza();
    const quantiteValide = validerQuantite();
    const adresseValide = validerAdresse();

    if (!nomValide || !telephoneValide || !pizzaValide || !quantiteValide || !adresseValide) return;

    // 4.1. Récupérer toutes les valeurs dans un objet
    const commande = recupererCommande();
    console.log("commande :>> ", commande);

    // 4.2. Afficher la carte
    commandes.push(commande);
    zoneCommandes.append(creerCarte(commande));
    afficherCompteur();

    // 4.4. Vider le formulaire (déclenche aussi l'événement "reset", voir partie 5)
    form.reset();
    nom.focus();
  });

  function recupererCommande() {
    const taille = document.querySelector("input[name='taille']:checked");

    // Les suppléments cochés sont rangés dans un tableau de textes
    const supplements = [];
    for (const supplement of document.querySelectorAll("input[name='supplement']:checked")) {
      supplements.push(supplement.dataset.nom);
    }

    return {
      nom: nom.value.trim(),
      telephone: telephone.value.trim(),
      taille: taille.dataset.nom,
      pizza: pizza.value,
      supplements: supplements,
      quantite: Number(quantite.value),
      remarque: remarque.value.trim(),
      livraison: livraison.checked,
      adresse: adresse.value.trim(),
      total: calculerTotal(),
    };
  }

  function creerCarte(commande) {
    const carte = document.createElement("div");
    carte.classList.add("commande");

    ajouterLigne(carte, `${commande.nom} - ${commande.telephone}`);
    ajouterLigne(carte, `${commande.quantite} × ${commande.pizza} (${commande.taille})`);

    // 4.3. "aucun" si le tableau est vide, sinon les textes séparés par ", "
    const texteSupplements = commande.supplements.length > 0 ? commande.supplements.join(", ") : "aucun";
    ajouterLigne(carte, `Suppléments : ${texteSupplements}`);

    // 4.3. Pas de ligne si la remarque est vide
    if (commande.remarque !== "") ajouterLigne(carte, `Remarque : ${commande.remarque}`);

    // [BONUS] Livraison
    if (commande.livraison) ajouterLigne(carte, `Livraison : ${commande.adresse}`);

    ajouterLigne(carte, `Total : ${commande.total.toFixed(2)} €`);

    // [BONUS] Bouton "Supprimer"
    const btnSupprimer = carte.appendChild(document.createElement("button"));
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.addEventListener("click", () => {
      commandes.splice(commandes.indexOf(commande), 1);
      zoneCommandes.removeChild(carte);
      afficherCompteur();
    });

    return carte;
  }

  function ajouterLigne(carte, texte) {
    const ligne = carte.appendChild(document.createElement("p"));
    ligne.textContent = texte;
  }

  // [BONUS] "3 commande(s) - 87.50 € au total"
  function afficherCompteur() {
    let somme = 0;
    for (const commande of commandes) somme += commande.total;
    compteurCommandes.textContent = `${commandes.length} commande(s) - ${somme.toFixed(2)} € au total`;
  }


  // Partie 5 - Annuler

  form.addEventListener("reset", () => {
    // ⚠️ Au moment de l'événement "reset", les champs ne sont PAS encore vidés :
    // calculerTotal() renverrait encore l'ancien total. On écrit donc directement
    // les valeurs de départ (Medium, aucun supplément, quantité 1 → 10.00 €).
    for (const champ of [nom, telephone, pizza, quantite, adresse]) {
      retirerEtat(champ);
    }
    compteurRemarque.textContent = "0 / 80";
    prixTotal.textContent = "Total : 10.00 €";
    blocAdresse.hidden = true; // [BONUS] la livraison sera décochée
  });
});
