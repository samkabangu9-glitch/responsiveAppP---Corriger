document.addEventListener("DOMContentLoaded", () => {
    
    // --- BURGER INTERACTIF ---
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

    // --- SOUMISSION DU FORMULAIRE COORDONNÉES ---
    const formulaireProfil = document.getElementById("formulaire-profil-coordonnees");
    if (formulaireProfil) {
        formulaireProfil.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Vos modifications ont été enregistrées avec succès.");
        });
    }
});
