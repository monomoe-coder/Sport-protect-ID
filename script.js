const searchInput = document.getElementById("search");
const medList = document.getElementById("medList");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");

// Charger les médicaments depuis l'API
async function loadMedicaments(search = "") {
    const res = await fetch(`/api/medicaments?search=${encodeURIComponent(search)}`);
    const meds = await res.json();

    medList.innerHTML = "";

    meds.forEach(m => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${m.Nom}</strong>
            <small>
                <b>DCI :</b> ${m.DCI || "-"} | 
                <b>Dosage :</b> ${m.Dose || "-"} | 
                <b>Voie :</b> ${m.Voie || "-"}
            </small>
        `;

        li.addEventListener("click", () => openModal(m));
        medList.appendChild(li);
    });
}

// Affichage modale avec tous les champs
function openModal(med) {
    // Afficher tous les champs dans la console pour déboguer
    console.log("Données complètes du médicament:", med);
    
    // Champs standards à afficher
    const standardFields = ['_id', 'Nom', 'DCI', 'Dose', 'Voie', 'Status', 'Classification', 'Notes'];
    
    // Construire le HTML de la modale
    let modalHTML = `
        <h2>${med.Nom}</h2>
        <div class="modal-info modal-styled"><strong>DCI :</strong> ${med.DCI || "-"}</div>
        <div class="modal-info modal-styled"><strong>Dosage :</strong> ${med.Dose || "-"}</div>
        <div class="modal-info modal-styled"><strong>Voie :</strong> ${med.Voie || "-"}</div>
        <div class="modal-info modal-styled"><strong>Statut :</strong> ${med.Status || "-"}</div>
        <div class="modal-info modal-styled"><strong>Classification :</strong> ${med.Classification || "-"}</div>
        <div class="modal-info modal-styled"><strong>Notes :</strong> ${med.Notes || "Aucune"}</div>
    `;
    
    // Ajouter tous les champs supplémentaires non standards
    Object.keys(med).forEach(key => {
        if (!standardFields.includes(key) && med[key]) {
            const fieldName = key || 'Notes supplémentaires';
            const fieldValue = med[key];
            modalHTML += `<div class="modal-info modal-styled"><strong>${fieldName} :</strong> ${fieldValue}</div>`;
        }
    });
    
    modalBody.innerHTML = modalHTML;
    modal.classList.add("active");
}

// Fermer modale
function closeModal() {
    modal.classList.remove("active");
}

closeModalBtn.addEventListener("click", closeModal);

// Fermer en cliquant à l'extérieur
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

// Fermer avec ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
});

// Recherche en temps réel
searchInput.addEventListener("keyup", () => {
    const searchValue = searchInput.value.trim();

    if (searchValue.length > 0) {
        loadMedicaments(searchValue);
    } else {
        medList.innerHTML = "";
    }
});