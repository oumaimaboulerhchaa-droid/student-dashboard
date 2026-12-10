

export default function Statistiques({ etudiants }) {

    const total = etudiants.length;

    const admis = etudiants.filter(
        e => Number(e.note) >= 10
    ).length;

    const nonAdmis = etudiants.filter(
        e => Number(e.note) < 10
    ).length;

    const somme = etudiants.reduce(
        (acc, e) => acc + Number(e.note), 0
    );

    const moyenne = total > 0
        ? (somme / total).toFixed(1)
        : "0.0";

    return (
        <div className="statistiques">

            <div className="statistiques-header">
                <h1>Statistiques</h1>
                <p>Vue générale des résultats des étudiants</p>
            </div>

            <div className="stats-container">

                <div className="stat-card">
                    <h3>Total des étudiants</h3>
                    <div className="stat-value">{total}</div>
                </div>

                <div className="stat-card admis">
                    <h3>Étudiants admis</h3>
                    <div className="stat-value">{admis}</div>
                </div>

                <div className="stat-card non-admis">
                    <h3>Étudiants non admis</h3>
                    <div className="stat-value">{nonAdmis}</div>
                </div>

                <div className="stat-card">
                    <h3>Moyenne générale</h3>
                    <div className="stat-value">{moyenne}</div>
                </div>

            </div>
        </div>
    );
}