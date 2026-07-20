// ==========================================================================
// GESTIONNAIRE D'ANIMATION UNIQUE POUR LE MENU BURGER MOBILE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const boutonBurger = document.getElementById("action-burger");
    const conteneurMenu = document.getElementById("menu-liens");

    // Sécurité : On vérifie que les éléments existent sur la page en cours
    if (boutonBurger && conteneurMenu) {
        boutonBurger.addEventListener("click", () => {
            // Fait apparaître ou disparaître le volet latéral
            conteneurMenu.classList.toggle("ouvert");
            // Transforme les 3 lignes du burger en croix de fermeture
            boutonBurger.classList.toggle("croix");
        });
    }
});