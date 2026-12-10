
const URL = "http://localhost:3001/etudiants";

// GET : récupérer les étudiants
export async function listerEtudiants(signal) {
    const response = await fetch(URL, { signal });

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }

    return response.json();
}

// POST : ajouter un étudiant
export async function creerEtudiant({ nom, note }) {
    const response = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nom, note })
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }

    return response.json();
}

// DELETE : supprimer un étudiant
export async function supprimerEtudiant(id) {
    const response = await fetch(`${URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }
}

// PATCH : modifier la note
export async function modifierNote(id, note) {
    const response = await fetch(`${URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ note })
    });

    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }

    return response.json();
}
