
import { useState } from "react";
import useEtudiants from "./context/useEtudiants";

const API_URL = "http://localhost:3001/etudiants";

export default function StudentForm() {

    const [nom, setNom] = useState("");
    const [note, setNote] = useState("");
    const [message, setMessage] = useState("");
    const [envoi, setEnvoi] = useState(false);

    const { dispatch } = useEtudiants();

    async function soumettre(e) {

        e.preventDefault();

        // Empêcher les doubles soumissions
        if (envoi) return;

        const n = Number(note);

        // 1. Validation du nom
        if (nom.trim() === "") {
            setMessage("Le nom est obligatoire.");
            return;
        }

        // 2. Validation de la note
        if (
            note === "" ||
            !Number.isFinite(n) ||
            n < 0 ||
            n > 20
        ) {
            setMessage("La note doit être entre 0 et 20.");
            return;
        }

        setMessage("");
        setEnvoi(true);

        try {

            // 3. Envoyer la requête POST au serveur
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nom: nom.trim(),
                    note: n
                })
            });

            // 4. Vérifier la réponse HTTP
            if (!response.ok) {
                throw new Error("Erreur lors de l'ajout.");
            }

            // 5. Récupérer l'étudiant créé par le serveur
            const nouvelEtudiant = await response.json();

            // 6. Mettre à jour le state avec dispatch
            dispatch({
                type: "ETUDIANT_AJOUTE",
                payload: nouvelEtudiant
            });

            // 7. Réinitialiser le formulaire
            setNom("");
            setNote("");

            setMessage("Étudiant ajouté avec succès !");

        } catch (error) {

            // 8. Gérer les erreurs
            setMessage(
                error.message || "Une erreur réseau est survenue."
            );

        } finally {

            // 9. Terminer l'opération
            setEnvoi(false);

        }
    }

    return (
        <form onSubmit={soumettre}>

            <h2 className="form-title">
                Ajouter un étudiant
            </h2>

            <input
                type="text"
                placeholder="Nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                disabled={envoi}
            />

            <input
                type="number"
                step="0.5"
                min="0"
                max="20"
                placeholder="Note (0 à 20)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                disabled={envoi}
            />

            <button type="submit" disabled={envoi}>
                {envoi ? "Ajout en cours..." : "Ajouter"}
            </button>

            {message && (
                <p style={{
                    color: message.includes("succès")
                        ? "green"
                        : "crimson"
                }}>
                    {message}
                </p>
            )}

        </form>
    );
}
