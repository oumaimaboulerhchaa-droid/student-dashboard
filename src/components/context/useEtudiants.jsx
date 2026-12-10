import { useContext } from "react";

import {
    StudentStateContext,
    StudentDispatchContext
} from "./StudentContext";
export default function useEtudiants() {
    const state = useContext(StudentStateContext);
    const dispatch = useContext(StudentDispatchContext);
    if (state === null || dispatch === null) {
        throw new Error(
            "useEtudiants doit être utilisé dans EtudiantsProvider"
        );
    }
    return {
        ...state,
        dispatch
    };
}