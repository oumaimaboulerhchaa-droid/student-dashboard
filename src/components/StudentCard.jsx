
import { useState } from "react";
import { useNavigate } from "react-router";

export default function StudentCard({
    id,
    nom,
    note,
    onDelete,
    onEdit
}) { 
    const [edition, setEdition] = useState(false);
    const [valeur, setValeur] = useState(String(note));

    const navigate = useNavigate();

    const admis = note >= 10;
    async function valider() {
        const n = Number(valeur);

        if (
            valeur.trim() === "" ||
            !Number.isFinite(n) ||
            n < 0 ||
            n > 20
        ) return;

        const ok = await onEdit(id, n);

        if (ok) {
            setEdition(false);
        }
    }

    // Exercice 7 : navigation après suppression
    async function supprimer() {
        const ok = await onDelete(id);

        if (ok) {
            navigate("/etudiants");
        }
    }

    return (
        <div className="card">

            <div className="avatar">
                {nom?.charAt(0).toUpperCase()}
            </div>

            <div className="info">
                <strong>{nom}</strong>
                <small>Informatique</small>
            </div>

            {edition ? (
                <input
                    className="note-input"
                    type="number"
                    step="0.5"
                    value={valeur}
                    onChange={(e) =>
                        setValeur(e.target.value)
                    }
                    autoFocus
                />
            ) : (
                <span className={`badge ${admis ? "ok" : "ko"}`}>
                    {note}/20 · {admis ? "Admis" : "Ajourné"}
                </span>
            )}

            {edition ? (
                <button
                    className="btn-icon edit"
                    onClick={valider}
                    title="Valider"
                >
                    ✔
                </button>
            ) : (
                <button
                    className="btn-icon edit"
                    onClick={() => {
                        setValeur(String(note));
                        setEdition(true);
                    }}
                    title="Modifier la note"
                >
                    ✎
                </button>
            )}

            <button
                className="btn-icon del"
                onClick={supprimer}
                title="Supprimer"
            >
                ✕
            </button>

        </div>
    );
}
