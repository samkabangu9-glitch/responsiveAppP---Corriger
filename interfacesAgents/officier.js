function ouvrirModaleAffectation(ref) {
    document.getElementById('modale-affectation').classList.add('actif');
}

function fermerModaleAffectation() {
    document.getElementById('modale-affectation').classList.remove('actif');
}

function confirmerAffectation() {
    const acteur = document.getElementById('select-acteur').value;
    if(acteur) {
        alert("Dossier affecté avec succès à : " + acteur);
        fermerModaleAffectation();
        // Plus tard, ici on mettra la mise à jour du statut dans la base
    } else {
        alert("Veuillez sélectionner un service.");
    }
}