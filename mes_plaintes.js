document.addEventListener("DOMContentLoaded", () => {
    
    // --- GESTION DU BURGER MOBILE ---
    const declencheurMenu = document.getElementById("declencheur-menu");
    const menuPrincipal = document.getElementById("menu-principal");

    if (declencheurMenu && menuPrincipal) {
        declencheurMenu.addEventListener("click", () => {
            menuPrincipal.classList.toggle("active");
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

    // --- RENDU DE L'ETAT VIDE ---
    const conteneurCartes = document.getElementById("conteneur-historique-cartes");
    const donneesPlaintes = []; // Tableau vide en attendant le backend

    if (conteneurCartes) {
        if (donneesPlaintes.length === 0) {
            conteneurCartes.innerHTML = `
                <div class="empty-state">
                    Aucune plainte n'a été trouvée dans votre historique.
                </div>
            `;
        }
    }
});
