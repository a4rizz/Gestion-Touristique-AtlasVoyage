import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

/**
 * Shared layout shell for every React page.
 *
 * The header, navigation, flash message and footer stay on screen while
 * the page inside <Outlet /> changes. The header reads the shared user
 * state, so it updates after login, register and logout.
 */
export default function Layout() {
    const { user, logout, flash, setFlash } = useApp();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate('/login');
    }

    return (
        <div className="app-shell">
            <header className="site-header">
                <div className="site-header__inner">
                    <Link to="/" className="brand">AtlasVoyage</Link>

                    <nav className="site-nav">
                        <NavLink to="/activites">Activités</NavLink>

                        {user ? (
                            <>
                                <span className="nav-user">Bonjour {user.name}</span>
                                <button type="button" className="link-button" onClick={handleLogout}>
                                    Déconnexion
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login">Connexion</NavLink>
                                <NavLink to="/register" className="nav-cta">Inscription</NavLink>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className="site-main">
                <div className="site-container">
                    {flash && (
                        <div className="alert" role="status">
                            <span>{flash}</span>
                            <button type="button" onClick={() => setFlash('')} aria-label="Fermer">
                                ×
                            </button>
                        </div>
                    )}

                    <Outlet />
                </div>
            </main>

            <footer className="site-footer">
                <div className="site-footer__inner">
                    <div>
                        <p className="site-footer__brand">AtlasVoyage</p>
                        <p className="site-footer__text">
                            Pour les lieux qui vous touchent. Pour les rencontres en chemin.
                        </p>
                    </div>
                    <p className="site-footer__copy">© 2026 AtlasVoyage. Tous droits réservés.</p>
                </div>
            </footer>
        </div>
    );
}
