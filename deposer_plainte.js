document.addEventListener("DOMContentLoaded", () => {
    
    // --- GESTION STRICTE DU MENU BURGER MOBILE ---
    const declencheurBurger = document.getElementById("burger-toggle");
    const menuVoletPrincipal = document.getElementById("nav-menu");

    if (declencheurBurger && menuVoletPrincipal) {
        declencheurBurger.addEventListener("click", () => {
            // Fait coulisser la barre de liens en ajoutant la classe 'active'
            menuVoletPrincipal.classList.toggle("active");
            // Transforme le burger en croix (X)
            declencheurBurger.classList.toggle("active");
            declencheurBurger.setAttribute("aria-expanded", String(menuVoletPrincipal.classList.contains("active")));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                menuVoletPrincipal.classList.remove("active");
                declencheurBurger.classList.remove("active");
                declencheurBurger.setAttribute("aria-expanded", "false");
            }
        });
    }

    // --- LOGIQUE MULTI-ÉTAPES DU FORMULAIRE DE PLAINTE ---
    const formulairePlainte = document.getElementById("formulaire-plainte");
    if (!formulairePlainte) return;

    // Tableaux des sections et indicateurs
    const etapesFormulaire = Array.from(document.querySelectorAll(".etape-formulaire"));
    const boutonsEtapesPc = Array.from(document.querySelectorAll(".element-etape-pc"));
    const boutonPrecedent = document.getElementById("bouton-precedent");
    const boutonSuivant = document.getElementById("bouton-suivant");
    
    // Éléments liés au calcul de la jauge
    const indicateurChiffre = document.getElementById("indicateur-chiffre");
    const nomEtapeTexte = document.getElementById("nom-etape-texte");
    const barreActive = document.getElementById("barre-active");
    
    let etapeCourante = 1;
    const totalEtapes = etapesFormulaire.length;

    // Actualise l'avancement de la jauge et la visibilité des champs
    function rafraichirProgressionDossier() {
        // 1. Gestion de la visibilité de l'étape active
        etapesFormulaire.forEach(section => {
            section.classList.toggle("active", parseInt(section.dataset.etape) === etapeCourante);
        });

        // 2. Remplacement des textes de la jauge
        const etapeActiveEl = etapesFormulaire.find(e => parseInt(e.dataset.etape) === etapeCourante);
        if (etapeActiveEl) {
            if (indicateurChiffre) indicateurChiffre.textContent = etapeCourante;
            if (nomEtapeTexte) nomEtapeTexte.textContent = etapeActiveEl.dataset.nom;
        }

        // 3. Mise à jour visuelle des liens sur ordinateur (PC)
        boutonsEtapesPc.forEach(element => {
            const numElement = parseInt(element.dataset.etapeNum);
            element.classList.toggle("actif", numElement === etapeCourante);
        });

        // 4. Calcul du pourcentage exact pour faire avancer la jauge bleue
        const avancementPourcentage = ((etapeCourante - 1) / (totalEtapes - 1)) * 100;
        if (barreActive) {
            barreActive.style.width = `${avancementPourcentage}%`;
        }

        // 5. Gestion des états des boutons inférieurs
        boutonPrecedent.disabled = (etapeCourante === 1);

        if (etapeCourante === totalEtapes) {
            boutonSuivant.textContent = "Soumettre la plainte";
        } else {
            boutonSuivant.innerHTML = "Suivant &rarr;";
        }
    }

    // Validation des champs requis de la section en cours
    function validerSaisieSection(numeroEtape) {
        const etapeActiveEl = etapesFormulaire.find(e => parseInt(e.dataset.etape) === numeroEtape);
        if (!etapeActiveEl) return true;

        const elementsObligatoires = etapeActiveEl.querySelectorAll("input[required], select[required], textarea[required]");
        let sectionValide = true;

        elementsObligatoires.forEach(element => {
            let elementOk = true;

            if (element.type === "checkbox") {
                elementOk = element.checked;
            } else if (element.tagName === "SELECT") {
                elementOk = element.value !== "";
            } else {
                elementOk = element.value.trim() !== "";
            }

            // Gestion de l'affichage de l'erreur rouge
            const groupeConteneur = element.closest(".groupe-champ") || element.closest(".groupe-consentement");
            if (groupeConteneur) {
                if (!elementOk) {
                    groupeConteneur.classList.add("invalide");
                    sectionValide = false;
                } else {
                    groupeConteneur.classList.remove("invalide");
                }
            }
        });

        return sectionValide;
    }

    // Supprime l'erreur dès la correction par l'utilisateur
    formulairePlainte.addEventListener("input", (e) => {
        const cibleInput = e.target;
        const groupeConteneur = cibleInput.closest(".groupe-champ") || cibleInput.closest(".groupe-consentement");
        if (groupeConteneur && groupeConteneur.classList.contains("invalide")) {
            if (cibleInput.type === "checkbox") {
                if (cibleInput.checked) groupeConteneur.classList.remove("invalide");
            } else if (cibleInput.value.trim() !== "") {
                groupeConteneur.classList.remove("invalide");
            }
        }
    });

    formulairePlainte.addEventListener("change", (e) => {
        const fichier = e.target;
        if (!(fichier instanceof HTMLInputElement) || fichier.type !== "file") return;
        const estTropVolumineux = Array.from(fichier.files || []).some((item) => item.size > 5 * 1024 * 1024);
        if (estTropVolumineux) {
            window.alert("Chaque fichier de preuve doit faire au maximum 5 Mo.");
            fichier.value = "";
        }
    });

    // Écouteur du clic sur "Suivant / Soumettre"
    boutonSuivant.addEventListener("click", () => {
        if (validerSaisieSection(etapeCourante)) {
            if (etapeCourante < totalEtapes) {
                etapeCourante++;
                rafraichirProgressionDossier();
            } else {
                // Déclenchement de la boite modale de succès
                const boiteModaleSucces = document.getElementById("boite-succes");
                const boutonFermerModale = document.getElementById("fermer-modale");

                if (boiteModaleSucces) {
                    boiteModaleSucces.classList.add("actif");
                    
                    // Redirection automatique après 4 secondes vers l'accueil
                    const redirectionAutomatique = setTimeout(() => {
                        window.location.href = "dashboard.html";
                    }, 4000);

                    // Redirection forcée immédiate sur clic bouton
                    boutonFermerModale.addEventListener("click", () => {
                        clearTimeout(redirectionAutomatique);
                        window.location.href = "dashboard.html";
                    });
                } else {
                    window.location.href = "dashboard.html";
                }
            }
        } else {
            // Scroll direct vers l'élément erroné
            const premierChampInvalide = etapesFormulaire[etapeCourante - 1].querySelector(".invalide");
            if (premierChampInvalide) {
                premierChampInvalide.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }
    });

    // Écouteur du clic sur "Précédent"
    boutonPrecedent.addEventListener("click", () => {
        if (etapeCourante > 1) {
            etapeCourante--;
            rafraichirProgressionDossier();
        }
    });

    // Lancement
    rafraichirProgressionDossier();
});
