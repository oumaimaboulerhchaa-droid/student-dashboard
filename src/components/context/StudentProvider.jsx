
import { useReducer, useEffect } from "react";

import {
    StudentStateContext,
    StudentDispatchContext
} from "./StudentContext";

import studentsReducer, {
    initialState
} from "../reducers/StudentReducer";

const API_URL = "http://localhost:3001/etudiants";

export default function EtudiantsProvider({ children }) {

    const [state, dispatch] = useReducer(
        studentsReducer,
        initialState
    );

    useEffect(() => {

        const controller = new AbortController();

        async function chargerEtudiants() {

            dispatch({
                type: "CHARGEMENT_DEMANDE"
            });

            try {

                const response = await fetch(API_URL, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(
                        `Erreur HTTP : ${response.status}`
                    );
                }

                const data = await response.json();

                dispatch({
                    type: "CHARGEMENT_REUSSI",
                    payload: data
                });

            } catch (error) {

                if (error.name === "AbortError") {
                    return;
                }

                dispatch({
                    type: "CHARGEMENT_ECHOUE",
                    payload: error.message
                });
            }
        }

        chargerEtudiants();

        return () => {
            controller.abort();
        };

    }, []);
    async function ajouterEtudiant(etudiant) {
    dispatch({ type: "OPERATION_DEBUT" });

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(etudiant)
        });

        if (!response.ok) {
            throw new Error("Erreur lors de l'ajout");
        }

        const nouvelEtudiant = await response.json();

        dispatch({
            type: "ETUDIANT_AJOUTE",
            payload: nouvelEtudiant
        });

        dispatch({ type: "OPERATION_REUSSIE" });

        return { ok: true };

    } catch (error) {
        dispatch({
            type: "OPERATION_ECHOUEE",
            payload: error.message
        });

        return { ok: false };
    }
}

    return (
        <StudentStateContext.Provider value={state}>
            <StudentDispatchContext.Provider value={dispatch}>
                {children}
            </StudentDispatchContext.Provider>
        </StudentStateContext.Provider>
    );
}
