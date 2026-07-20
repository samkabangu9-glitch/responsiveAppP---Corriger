document.addEventListener("DOMContentLoaded", () => {
    const formulaire = document.getElementById("login-form");
    const oubli = document.getElementById("mot-de-passe-oublie");

    formulaire?.addEventListener("submit", (event) => {
        event.preventDefault();
        let valide = true;

        formulaire.querySelectorAll("input[required]").forEach((champ) => {
            const groupe = champ.closest(".form-group-login");
            const estValide = champ.checkValidity();
            groupe?.classList.toggle("invalid", !estValide);
            champ.setAttribute("aria-invalid", String(!estValide));
            valide &&= estValide;
        });

        if (valide) window.location.href = "dashboard.html";
        else formulaire.querySelector("input[aria-invalid='true']")?.focus();
    });

    formulaire?.addEventListener("input", (event) => {
        const champ = event.target;
        if (!(champ instanceof HTMLInputElement)) return;
        const groupe = champ.closest(".form-group-login");
        if (groupe?.classList.contains("invalid") && champ.checkValidity()) {
            groupe.classList.remove("invalid");
            champ.setAttribute("aria-invalid", "false");
        }
    });

    oubli?.addEventListener("click", () => {
        window.alert("La récupération de mot de passe sera disponible prochainement.");
    });
});
