
import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import useEtudiants from "./context/useEtudiants";
import StudentCard from "./StudentCard";
import StudentForm from "./StudentForm";
const API_URL = "http://localhost:3001/etudiants";
export default function StudentList() {
    const {
        etudiants,
        chargement,
        erreurChargement,
        dispatch
    } = useEtudiants();
    const [searchParams, setSearchParams] = useSearchParams();
    const [recherche, setRecherche] = useState(
        searchParams.get("nom") || ""
    );
    const [erreurAction, setErreurAction] = useState("");

async function supprimerEtudiant(id) {

    setErreurAction("");

    try {
        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Erreur lors de la suppression.");
        }

        // Mise à jour uniquement après confirmation HTTP
        dispatch({
            type: "ETUDIANT_SUPPRIME",
            payload: id
        });

    } catch (error) {

        setErreurAction(error.message);

    }
}
    // Recherche
    function rechercherEtudiant(valeur) {
        setRecherche(valeur);
        if (valeur.trim() === "") {
            setSearchParams({});
        } else {
            setSearchParams({ nom: valeur });
        }
    }
    // Filtrage de la liste
    const etudiantsFiltres = etudiants.filter(e =>
        e.nom.toLowerCase().includes(recherche.toLowerCase())
    );

    if (chargement === "idle") {
        return <p>En attente du chargement...</p>;
    }
    if (chargement === "loading") {
        return <p>Chargement des étudiants...</p>;
    }
    if (chargement === "failed") {
        return (
            <p className="error">
                Erreur : {erreurChargement}
            </p>
        );
    }
    
    return (
        <div className="student-list">
            <h1>Liste des étudiants</h1>
            <StudentForm />
            {/* Champ de recherche */}
            <div className="search-container">
                <input
                    type="search"
                    placeholder="Rechercher un étudiant par son nom..."
                    value={recherche}
                    onChange={(e) =>
                        rechercherEtudiant(e.target.value)
                    }
                />
            </div>
            {/* Liste des étudiants */}
            {etudiantsFiltres.length === 0 ? (
                <p>
                    {recherche.trim() !== ""
                        ? "Aucun étudiant ne correspond à votre recherche."
                        : "Aucun étudiant enregistré."
                    }
                </p>

            ) : (
                etudiantsFiltres.map(etudiant => (

                    <div key={etudiant.id}>

                        <StudentCard
                            id={etudiant.id}
                            nom={etudiant.nom}
                            note={etudiant.note}
                            onDelete={(id) =>
                                dispatch({
                                    type: "ETUDIANT_SUPPRIME",
                                    payload: id
                                })
                            }
                            onEdit={(id, nouvelleNote) =>
                                dispatch({
                                    type: "NOTE_MODIFIEE",
                                    payload: {
                                        id,
                                        nouvelleNote
                                    }
                                })
                            }
                        />

                        <Link to={`/etudiants/${etudiant.id}`}>
                            Voir les détails
                        </Link>

                    </div>

                ))

            )}

        </div>
    );
}
