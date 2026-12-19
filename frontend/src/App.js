import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { useApp } from './context/AppContext';
import Activites from './pages/Activites';
import Login from './pages/Login';
import Register from './pages/Register';

/**
 * React routes for AtlasVoyage (starter slice, about 25%).
 *
 * Every route uses the shared Layout. /activites is protected:
 * a visitor who is not logged in is sent to /login.
 */
function ProtectedRoute({ children }) {
    const { user, loading } = useApp();

    if (loading) {
        return <p className="muted">Chargement...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/activites" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/activites"
                    element={(
                        <ProtectedRoute>
                            <Activites />
                        </ProtectedRoute>
                    )}
                />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}
