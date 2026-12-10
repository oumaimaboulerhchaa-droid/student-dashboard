
import { useParams, Link } from "react-router";

export default function DetailEtudiant({ etudiants }) {

    const { id } = useParams();

    const etudiant = etudiants.find(
        e => String(e.id) === id
    );

    if (!etudiant) {
        return (
            <div className="detail-page">
                <h1>Étudiant introuvable</h1>

                <p>
                    Cet étudiant n'existe pas ou a été supprimé.
                </p>

                <Link to="/etudiants">
                    Retour à la liste
                </Link>
            </div>
        );
    }

    return (
        <div className="detail-page">

            <h1>Détails de l'étudiant</h1>

            <div className="detail-card">

                <p>
                    <strong>ID :</strong> {etudiant.id}
                </p>

                <p>
                    <strong>Nom :</strong> {etudiant.nom}
                </p>

                <p>
                    <strong>Note :</strong> {etudiant.note}/20
                </p>

                <p>
                    <strong>Statut :</strong>
                    {etudiant.note >= 10
                        ? " Admis"
                        : " Non admis"}
                </p>

                <Link to="/etudiants">
                    Retour à la liste
                </Link>

            </div>
        </div>
    );
}
