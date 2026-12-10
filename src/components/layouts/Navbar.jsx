import { NavLink } from "react-router";
export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-links">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Accueil
                </NavLink>
                <NavLink
                    to="/etudiants"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Étudiants
                </NavLink>
                <NavLink
                    to="/statistiques"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Statistiques
                </NavLink>
            </div>
        </nav>
    );
}
