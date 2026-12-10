
import { Link } from "react-router";
export default function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>
            <h2>Page introuvable</h2>
            <p>
                Désolé, la page que vous recherchez
                n'existe pas.
            </p>
            <Link to="/">Retour à l'accueil</Link>
        </div>
    );
}
