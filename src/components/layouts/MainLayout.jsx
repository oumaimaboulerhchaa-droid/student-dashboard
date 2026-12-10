
import { Outlet } from "react-router";
import Navbar from "./Navbar";
export default function MainLayout() {
    return (
        <div className="layout">
            <header className="header">
                <h1>Gestion des étudiants</h1>
            </header>
            <Navbar />
            <main className="main-content">
                <Outlet />
            </main>
            <footer className="footer">
                <p>© 2026 - Gestion des étudiants</p>
            </footer>

        </div>
    );
}
