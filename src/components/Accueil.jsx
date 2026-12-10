import useEtudiants from "./context/useEtudiants";
export default function Accueil() {
    const { etudiants } = useEtudiants();
    return (
        <div>
            <h1>Accueil</h1>
            <p>Nombre d'étudiants : {etudiants.length}
            </p>
        </div>
    );
}