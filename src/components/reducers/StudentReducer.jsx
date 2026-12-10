export const initialState = {
    etudiants: [],
    chargement: "idle",
    erreurChargement: null,
    operationEnCours: false,
    erreurOperation: null,
    recherche: ""
};
export default function studentsReducer(state, action) {
    switch (action.type) {

        //Chargement des étudiants
        case "CHARGEMENT_DEMANDE":
            return {
                ...state,
                chargement: "loading",
                erreurChargement: null
            };

        case "CHARGEMENT_REUSSI":
            return {
                ...state,
                chargement: "succeeded",
                etudiants: action.payload,
                erreurChargement: null
            };

        case "CHARGEMENT_ECHOUE":
            return {
                ...state,
                chargement: "failed",
                erreurChargement: action.payload
            };

        // 2. Ajouter un étudiant
        case "ETUDIANT_AJOUTE":
            return {
                ...state,
                etudiants: [
                    ...state.etudiants,
                    action.payload
                ]
            };

        // 3. Supprimer un étudiant
        case "ETUDIANT_SUPPRIME":
            return {
                ...state,
                etudiants: state.etudiants.filter(
                    e => String(e.id) !== String(action.payload)
                )
            };

        // 4. Modifier la note
        case "NOTE_MODIFIEE":
            return {
                ...state,
                etudiants: state.etudiants.map(e =>
                    String(e.id) === String(action.payload.id)
                        ? {
                            ...e,
                            note: action.payload.nouvelleNote
                        }
                        : e
                )
            };

        // 5. Modifier la recherche
        case "RECHERCHE_MODIFIEE":
            return {
                ...state,
                recherche: action.payload
            };

        // 6. Début d'une opération
        case "OPERATION_DEBUT":
            return {
                ...state,
                operationEnCours: true,
                erreurOperation: null
            };

        // 7. Opération réussie
        case "OPERATION_REUSSIE":
            return {
                ...state,
                operationEnCours: false,
                erreurOperation: null
            };

        // 8. Opération échouée
        case "OPERATION_ECHOUEE":
            return {
                ...state,
                operationEnCours: false,
                erreurOperation: action.payload
            };

        // Action inconnue
        default:
            return state;
    }
}
const nouvelEtat = studentsReducer(initialState, {
    type: "ETUDIANT_AJOUTE",
    payload: {
        id: "1",
        nom: "Ahmed",
        note: 15
    }
});

console.log(nouvelEtat.etudiants);
console.log(initialState.etudiants);