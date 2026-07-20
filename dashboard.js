document.addEventListener("DOMContentLoaded", () => {
    
    // --- CONTRÔLE ET GESTION DU BOUTON MENU BURGER MOBILE ---
    const declencheurMenu = document.getElementById("declencheur-menu");
    const menuPrincipal = document.getElementById("menu-principal");

    if (declencheurMenu && menuPrincipal) {
        // Écoute unique du clic sur le bouton burger
        declencheurMenu.addEventListener("click", () => {
            // "actif" fait coulisser le volet de gauche à droite via le CSS
            menuPrincipal.classList.toggle("active");
            
            // "croix" transforme les trois barres du burger en une icône de fermeture (X)
            declencheurMenu.classList.toggle("croix");
            declencheurMenu.setAttribute("aria-expanded", String(menuPrincipal.classList.contains("active")));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                menuPrincipal.classList.remove("active");
                declencheurMenu.classList.remove("croix");
                declencheurMenu.setAttribute("aria-expanded", "false");
            }
        });
    }

    // --- BASE DE DONNÉES SANS BACKEND (Tableau strictement vide) ---
    const donneesPlaintes = []; 

    // Récupération des éléments d'affichage des compteurs dans le DOM
    const compteurTotal = document.getElementById("statut-total");
    const compteurTraitement = document.getElementById("statut-traitement"); // Rectifié (Ciblait statut-treatment)
    const compteurTraitees = document.getElementById("statut-traitees");
    const compteurAttente = document.getElementById("statut-attente");
    
    const conteneurCartes = document.getElementById("conteneur-cartes-dynamiques");

    // Fonction de réinitialisation et forçage des statistiques à 0
    function initialiserStatistiques() {
        if (compteurTotal) compteurTotal.textContent = "0";
        if (compteurTraitement) compteurTraitement.textContent = "0";
        if (compteurTraitees) compteurTraitees.textContent = "0";
        if (compteurAttente) compteurAttente.textContent = "0";
    }

    // Fonction de rendu de l'interface des plaintes récentes (État vide par défaut)
    function genererRenduPlaintes() {
        if (!conteneurCartes) return;
        conteneurCartes.innerHTML = ""; // Nettoyage de sécurité

        // Si aucune plainte n'est renvoyée (Cas actuel sans backend)
        if (donneesPlaintes.length === 0) {
            conteneurCartes.innerHTML = `
                <div class="empty-state">
                    <p>Aucune plainte n'a été enregistrée pour le moment.</p>
                    <a class="lien-voir-tout" href="deposer_plainte.html">Déposer une plainte</a>
                </div>
            `;
            return;
        }
    }

    // Exécution immédiate des fonctions au chargement du fichier
    initialiserStatistiques();
    genererRenduPlaintes();
});
