
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import MainLayout from "./components/layouts/MainLayout";
import DetailEtudiant from "./components/StudentDetails";
import {
    listerEtudiants,
    creerEtudiant,
    supprimerEtudiant,
    modifierNote
} from "./api/etudiantsApi";
import NotFound from "./NotFound";
import Accueil from "./components/Accueil";
import StudentList from "./components/StudentList";
import Statistiques from "./components/Statistiques";

import "./App.css";

function App() {

    const [etudiants, setEtudiants] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);
    const [erreurAction, setErreurAction] = useState("");
    const [tentative, setTentative] = useState(0);

    // GET : charger les étudiants
    useEffect(() => {

        const c = new AbortController();

        async function charger() {
            try {
                setChargement(true);
                setErreur(null);

                const d = await listerEtudiants(c.signal);

                if (!c.signal.aborted) {
                    setEtudiants(d);
                }
            } catch (e) {
                if (e.name !== "AbortError") {
                    setErreur(e.message);
                }

            } finally {
                if (!c.signal.aborted) {
                    setChargement(false);
                }
            }
        }

        charger();

        return () => c.abort();

    }, [tentative]);

    // Réessayer
    function reessayer() {
        setTentative(prev => prev + 1);
    }

    // POST : ajouter un étudiant
    async function ajouter(nouvelEtudiant) {
        try {
            setErreurAction("");

            const cree = await creerEtudiant(nouvelEtudiant);

            setEtudiants(prev => [...prev, cree]);

            return true;

        } catch (e) {
            setErreurAction("Ajout impossible : " + e.message);
            return false;
        }
    }

    // DELETE : supprimer un étudiant
    async function supprimer(id) {
        try {
            setErreurAction("");

            await supprimerEtudiant(id);

            setEtudiants(prev =>
                prev.filter(e => e.id !== id)
            );

        } catch (e) {
            setErreurAction("Suppression impossible : " + e.message);
        }
    }

    // PATCH : modifier la note
    async function modifier(id, note) {
        try {
            setErreurAction("");

            const maj = await modifierNote(id, note);

            setEtudiants(prev =>
                prev.map(e => e.id === id ? maj : e)
            );
            return true;


        } catch (e) {
            setErreurAction("Modification impossible : " + e.message);
            return false;

        }
    }

    // Routes
    
return (
    <Routes>
        <Route element={<MainLayout />}>

            <Route
                path="/"
                element={<Accueil />}
            />

            {/* Détails d'un étudiant */}
            <Route
                path="/etudiants/:id"
                element={
                    chargement ? (
                        <h2>Chargement...</h2>
                    ) : erreur ? (
                        <h2>Erreur : {erreur}</h2>
                    ) : (
                        <DetailEtudiant
                            etudiants={etudiants}
                        />
                    )
                }
            />

            {/* Liste des étudiants */}
            <Route
                path="/etudiants"
                element={
                    chargement ? (
                        <h2>Chargement...</h2>
                    ) : erreur ? (
                        <div>
                            <h2>Erreur : {erreur}</h2>
                            <button onClick={reessayer}>
                                Réessayer
                            </button>
                        </div>
                    ) : (
                        <StudentList
                            etudiants={etudiants}
                            onAjouter={ajouter}
                            onSupprimer={supprimer}
                            onModifier={modifier}
                            erreurAction={erreurAction}
                        />
                    )
                }
            />

           <Route
    path="/statistiques"
    element={
        chargement ? (
            <h2>Chargement...</h2>
        ) : erreur ? (
            <h2>Erreur : {erreur}</h2>
        ) : (
            <Statistiques etudiants={etudiants} />
        )
    }
/>

            {/* Page introuvable */}
            <Route
                path="*"
                element={<NotFound />}
            />

        </Route>
    </Routes>
);

}

export default App;
