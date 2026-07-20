// Lecture
function lirePlainte(nature, texte) {
    document.getElementById('contenu-plainte').innerText = "Nature: " + nature + "\n\nDescription: " + texte;
    document.getElementById('modale-lecture').classList.add('actif');
}

// Génération automatique
function genererNumero() {
    const annee = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    const numeroAuto = `PL-${annee}-${random}`;
    
    if(confirm("Confirmer la validation et l'attribution du numéro : " + numeroAuto + " ?")) {
        alert("Dossier " + numeroAuto + " transmis à l'Officier Supérieur.");
        // Ici, on supprimerait la ligne du tableau via DOM ou API
    }
}

function fermerModales() {
    document.querySelectorAll('.rideau-modale').forEach(m => m.classList.remove('actif'));
}