document.addEventListener("DOMContentLoaded", () => {
    const formulaire = document.getElementById("formulaire-inscription");
    if (!formulaire) return;

    // Éléments du DOM liés au parcours
    const etapes = Array.from(document.querySelectorAll(".etape-formulaire"));
    const boutonsEtapesPc = Array.from(document.querySelectorAll(".element-etape-pc"));
    const boutonPrecedent = document.getElementById("bouton-precedent");
    const boutonSuivant = document.getElementById("bouton-suivant");
    
    // Éléments de la barre de progression
    const indicateurChiffre = document.getElementById("indicateur-chiffre");
    const nomEtapeTexte = document.getElementById("nom-etape-texte");
    const barreActive = document.getElementById("barre-active");
    
    let etapeCourante = 1;
    const totalEtapes = etapes.length;

    // Calcule et met à jour dynamiquement la jauge et les textes
    function actualiserProgression() {
        // 1. Visibilité des sections du formulaire
        etapes.forEach(etape => {
            etape.classList.toggle("active", parseInt(etape.dataset.etape) === etapeCourante);
        });

        // 2. Récupération des attributs de l'étape active pour les textes
        const etapeActiveEl = etapes.find(e => parseInt(e.dataset.etape) === etapeCourante);
        if (etapeActiveEl) {
            if (indicateurChiffre) indicateurChiffre.textContent = etapeCourante;
            if (nomEtapeTexte) nomEtapeTexte.textContent = etapeActiveEl.dataset.nom;
        }

        // 3. Mise à jour de la liste textuelle sur PC
        boutonsEtapesPc.forEach(element => {
            const numElement = parseInt(element.dataset.etapeNum);
            element.classList.toggle("actif", numElement === etapeCourante);
        });

        // 4. Calcul précis du pourcentage d'avancement pour la barre
        // Étape 1 = 0% | Étape 4 = 100%
        const pourcentage = ((etapeCourante - 1) / (totalEtapes - 1)) * 100;
        if (barreActive) {
            barreActive.style.width = `${pourcentage}%`;
        }

        // 5. Ajustement de l'état des boutons de contrôle
        boutonPrecedent.disabled = (etapeCourante === 1);

        if (etapeCourante === totalEtapes) {
            boutonSuivant.textContent = "Finaliser l'inscription";
        } else {
            boutonSuivant.innerHTML = "Suivant &rarr;";
        }
    }

    // Validation stricte des données de l'étape active
    function validerEtape(numeroEtape) {
        const etapeActiveEl = etapes.find(e => parseInt(e.dataset.etape) === numeroEtape);
        if (!etapeActiveEl) return true;

        const champsObligatoires = etapeActiveEl.querySelectorAll("input[required], select[required]");
        let etapeValide = true;

        champsObligatoires.forEach(champ => {
            let valide = true;

            if (champ.type === "checkbox") {
                valide = champ.checked;
            } else if (champ.tagName === "SELECT") {
                valide = champ.value !== "";
            } else if (champ.type === "email") {
                const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                valide = regexEmail.test(champ.value);
            } else if (champ.id === "mot_de_passe") {
                valide = champ.value.length >= 8;
            } else if (champ.id === "confirmation_passe") {
                const mdp = document.getElementById("mot_de_passe").value;
                valide = (champ.value === mdp && champ.value !== "");
            } else {
                valide = champ.value.trim() !== "";
            }

            const conteneur = champ.closest(".groupe-champ") || champ.closest(".groupe-consentement");
            if (conteneur) {
                if (!valide) {
                    conteneur.classList.add("invalide");
                    etapeValide = false;
                } else {
                    conteneur.classList.remove("invalide");
                }
            }
        });

        return etapeValide;
    }

    // Supprime les erreurs visuelles en temps réel dès la correction de l'utilisateur
    formulaire.addEventListener("input", (e) => {
        const cible = e.target;
        const conteneur = cible.closest(".groupe-champ") || cible.closest(".groupe-consentement");
        if (conteneur && conteneur.classList.contains("invalide")) {
            if (cible.id === "confirmation_passe") {
                const mdp = document.getElementById("mot_de_passe").value;
                if (cible.value === mdp) conteneur.classList.remove("invalide");
            } else if (cible.type === "checkbox") {
                if (cible.checked) conteneur.classList.remove("invalide");
            } else if (cible.value.trim() !== "") {
                conteneur.classList.remove("invalide");
            }
        }
    });

    // Clic sur "Suivant"
    boutonSuivant.addEventListener("click", () => {
        if (validerEtape(etapeCourante)) {
            if (etapeCourante < totalEtapes) {
                etapeCourante++;
                actualiserProgression();
            } else {
                const email = document.getElementById("email").value.trim().toLowerCase();
                const motDePasse = document.getElementById("mot_de_passe").value;
                localStorage.setItem("comptePlaignant", JSON.stringify({ email, motDePasse }));

                // Succès et affichage de la modale
                const modale = document.getElementById("boite-succes");
                const boutonFermer = document.getElementById("fermer-modale");

                if (modale) {
                    modale.classList.add("actif");
                    
                    const redirection = setTimeout(() => {
                        window.location.href = "index.html";
                    }, 4000);

                    boutonFermer.addEventListener("click", () => {
                        clearTimeout(redirection);
                        window.location.href = "index.html";
                    });
                } else {
                    window.location.href = "index.html";
                }
            }
        } else {
            // Scroll direct vers l'erreur
            const premierInvalide = etapes[etapeCourante - 1].querySelector(".invalide");
            if (premierInvalide) {
                premierInvalide.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }
    });

    // Clic sur "Précédent"
    boutonPrecedent.addEventListener("click", () => {
        if (etapeCourante > 1) {
            etapeCourante--;
            actualiserProgression();
        }
    });

    // Lancement de l'affichage initial
    actualiserProgression();
});
