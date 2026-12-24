document.addEventListener("DOMContentLoaded", () => {
    const formulaire = document.getElementById("login-form");
    const oubli = document.getElementById("mot-de-passe-oublie");
    const erreurConnexion = document.getElementById("erreur-connexion");

    function afficherErreurConnexion(message) {
        if (!erreurConnexion) return;
        erreurConnexion.textContent = message;
        erreurConnexion.classList.toggle("visible", Boolean(message));
    }

    formulaire?.addEventListener("submit", (event) => {
        event.preventDefault();
        let valide = true;
        afficherErreurConnexion("");

        formulaire.querySelectorAll("input[required]").forEach((champ) => {
            const groupe = champ.closest(".form-group-login");
            const estValide = champ.checkValidity();
            groupe?.classList.toggle("invalid", !estValide);
            champ.setAttribute("aria-invalid", String(!estValide));
            valide &&= estValide;
        });

        if (!valide) {
            formulaire.querySelector("input[aria-invalid='true']")?.focus();
            return;
        }

        const compteEnregistre = JSON.parse(localStorage.getItem("comptePlaignant") || "null");
        const email = formulaire.elements.email.value.trim().toLowerCase();
        const motDePasse = formulaire.elements.mdp.value;

        if (!compteEnregistre) {
            afficherErreurConnexion("Aucun compte n'est enregistré. Créez d'abord un compte.");
            return;
        }

        if (compteEnregistre.email !== email || compteEnregistre.motDePasse !== motDePasse) {
            afficherErreurConnexion("L'adresse e-mail ou le mot de passe est incorrect.");
            formulaire.elements.mdp.focus();
            return;
        }

        window.location.href = "dashboard.html";
    });

    formulaire?.addEventListener("input", (event) => {
        const champ = event.target;
        if (!(champ instanceof HTMLInputElement)) return;
        const groupe = champ.closest(".form-group-login");
        if (groupe?.classList.contains("invalid") && champ.checkValidity()) {
            groupe.classList.remove("invalid");
            champ.setAttribute("aria-invalid", "false");
        }
        afficherErreurConnexion("");
    });

    oubli?.addEventListener("click", () => {
        window.alert("La récupération de mot de passe sera disponible prochainement.");
    });
});
