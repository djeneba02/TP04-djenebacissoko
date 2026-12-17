## TP 04 · Paniers Solidaires du Val (JavaScript, DOM et événements)


### Question A1 — À quoi sert l'attribut `defer` sur `<script>` ?
Sans `defer`, le navigateur exécuterait `js/app.js` dès qu'il le lit dans le HTML, avant même d'avoir construit les éléments de la page en dessous (comme `#liste-paniers` ou `#compteur`). Du coup, `document.querySelector(...)` renverrait `null` et le script planterait dès qu'on essaie d'utiliser l'élément. Avec `defer`, le script attend que le HTML soit chargé avant de s'exécuter (tout en gardant l'ordre d'exécution).

### Question A5 — Lire une erreur dans la console
Quand j'ai remplacé `#compteur` par `#compteurs` et cliqué :
* **Famille de l'erreur :** `TypeError` (`Cannot set properties of null` / impossible de lire ou définir une propriété sur `null`).
* **Fichier et ligne :** `js/app.js` (à la ligne où on modifie `.textContent` sur la variable qui vaut `null`).
* **Ce que ça veut dire :** JavaScript a cherché un élément `#compteurs` qui n'existe pas dans la page, a récupéré `null`, et a essayé de modifier son texte comme si c'était un vrai élément HTML.

### B1 — Tests de `libelleRestants(n)` dans la console
J'ai testé les cas limites dans la console pour vérifier que le texte du compteur suit bien l'état :
* `libelleRestants(0)` → `"Complet : plus aucun panier disponible"`
* `libelleRestants(1)` → `"1 panier restant"`
* `libelleRestants(2)` → `"2 paniers restants"`
* `libelleRestants(-1)` → `"Complet : plus aucun panier disponible"`

### C1 — Bilan des deux bugs (`bug_tp/`)
J'ai essayé de corriger un seul bug à la fois en regardant d'abord la console :

* **Bug 1 :**
  * **Symptôme :** `[à compléter : ce qui ne marche pas visuellement au clic ou au chargement]`
  * **Message console :** `[à compléter : copier l'erreur exacte ou indiquer s'il n'y avait pas d'erreur rouge]`
  * **Cause :** `[à compléter : ex. mauvais sélecteur, faute de frappe, variable mal initialisée, etc.]`
  * **Correction :** `[à compléter : ce que j'ai modifié et vérifié]`

* **Bug 2 :**
  * **Symptôme :** `[à compléter]`
  * **Message console :** `[à compléter]`
  * **Cause :** `[à compléter]`
  * **Correction :** `[à compléter]`

### C2 — Décomposition avant de coder (projet TP 03)
Avant de toucher au code de mes écrans des Paniers Solidaires du Val, j'ai choisi trois comportements et j'ai découpé chacun avec la même logique (**événement → état → rendu**) pour ne pas coder au hasard :

| Comportement attendu | Événement | État qui change | Rendu à refaire |
| :--- | :--- | :--- | :--- |
| Exemple : afficher un message de bienvenue | Chargement de la page | Aucun (ou état initial) | Texte du message affiché |
| Choisir la taille d'un panier (S, M ou L) | Clic sur un bouton ou sélection d'une taille | `tailleChoisie` (ex. `"S"`, `"M"`, `"L"`) | Mise en surbrillance de la taille active et mise à jour du récapitulatif (`textContent`) |
| Afficher le prix selon le quotient familial | Changement ou saisie du quotient familial / sélection du tarif | `quotientFamilial` / `tarifApplique` | Affichage du prix calculé (`textContent`) et d'un petit message d'info |
| Signaler un panier non retiré après la distribution du jeudi (17 h – 19 h) | Clic sur le bouton « Marquer non retiré » d'une famille | `statutRetrait` (ex. `"non_retire"`) ou compteur de paniers non retirés | Badge / statut affiché sur la ligne et mise à jour du message récapitulatif (`textContent`) |


### C4 — Pourquoi tester `<b>test</b>` dans le champ d'ajout ?
Quand j'ai tapé `<b>test</b>` dans le formulaire, le panier a bien affiché les caractères `<b>test</b>` tels quels et pas un mot en gras, parce que j'utilise `textContent` pour écrire le libellé. C'est super important même quand on débute : si on utilisait `innerHTML` sur ce que tape un utilisateur, le navigateur interpréterait les balises comme du vrai HTML, ce qui peut casser la mise en page ou ouvrir la porte à des failles de sécurité (injection HTML / XSS).

### Captures d'écran
* **Console sans erreur au chargement :** `[à compléter : insérer capture ou chemin de l'image]`
* **Réservation effectuée (panier réservé + compteur mis à jour) :** `[à compléter : insérer capture ou chemin de l'image]`
* **Message d'erreur (ex. 3e réservation refusée en rouge ou champ vide) :** `[à compléter : insérer capture ou chemin de l'image]`
