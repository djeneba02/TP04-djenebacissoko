// Paniers Solidaires du Val · TP 04 · votre fichier de travail
// Complétez au fur et à mesure : un commit à la fin de chaque étape.

// --- A1 · Vérifier le branchement ---------------------------------------
console.log("app.js chargé");

// --- A2 · Éléments de la page -------------------------------------------
const liste = document.querySelector("#liste-paniers");
const message = document.querySelector("#message");
const compteur = document.querySelector("#compteur");
const formulaire = document.querySelector("#form-panier");
const champ = document.querySelector("#libelle");

console.log("Nombre de paniers au départ :", liste.children.length);

// --- État de l'application ----------------------------------------------
let restants = liste.children.length;
let mesReservations = 0;
const MAX_RESERVATIONS = 2;

// --- Fonctions utilitaires de rendu et de règle métier ------------------
function libelleRestants(n) {
  if (n <= 0) {
    return "Complet : plus aucun panier disponible";
  }
  if (n === 1) {
    return "1 panier restant";
  }
  return `${n} paniers restants`;
}

function mettreAJourCompteur() {
  compteur.textContent = libelleRestants(restants);
}

function afficherMessage(texte, estErreur = false) {
  message.textContent = texte;
  message.classList.toggle("erreur", estErreur);
}

function peutReserver(dejaReservees) {
  return dejaReservees < MAX_RESERVATIONS;
}

// --- A3 & A4 (remplacés en B2 par la délégation sur la liste) ----------
// Au début de l'exercice A3/A4, on testait le premier bouton :
// const premierBouton = liste.querySelector("button");
// premierBouton.addEventListener("click", function () {
//   afficherMessage("Panier réservé.", false);
//   premierBouton.closest("li").classList.add("reserve");
//   restants -= 1;
//   mettreAJourCompteur();
// });

// --- B2 & B3 · Réserver et annuler (délégation + règle métier) ----------
function reserver(li, bouton) {
  if (!peutReserver(mesReservations)) {
    afficherMessage("Une famille ne peut pas réserver plus de 2 paniers.", true);
    return;
  }

  li.classList.add("reserve");
  bouton.textContent = "Annuler";
  mesReservations += 1;
  restants -= 1;

  const nomPanier = li.querySelector(".nom")?.textContent ?? "Panier";
  afficherMessage(`Panier réservé : ${nomPanier}`, false);
  mettreAJourCompteur();
}

function annuler(li, bouton) {
  li.classList.remove("reserve");
  bouton.textContent = "Réserver";
  mesReservations -= 1;
  restants += 1;

  afficherMessage("Réservation annulée.", false);
  mettreAJourCompteur();
}

liste.addEventListener("click", function (evenement) {
  const bouton = evenement.target.closest("button");
  if (!bouton) {
    return;
  }

  const li = bouton.closest("li");
  if (!li) {
    return;
  }

  if (li.classList.contains("reserve")) {
    annuler(li, bouton);
  } else {
    reserver(li, bouton);
  }
});

// --- B4 · Ajouter un panier via le formulaire ---------------------------
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();

  const libelle = champ.value.trim();
  if (libelle === "") {
    afficherMessage("Veuillez saisir un libellé de panier.", true);
    champ.focus();
    return;
  }

  const li = document.createElement("li");

  const spanNom = document.createElement("span");
  spanNom.className = "nom";
  spanNom.textContent = libelle;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Réserver";

  li.append(spanNom, " ", bouton);
  liste.append(li);

  restants += 1;
  afficherMessage(`Panier ajouté : ${libelle}`, false);
  mettreAJourCompteur();

  champ.value = "";
});

// --- Rendu initial au chargement ----------------------------------------
mettreAJourCompteur();
