import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

/**
 * Shared state for the whole React app.
 *
 * - user: the connected user (or null), used by the navbar and route guard.
 * - loading: true while GET /api/me checks the session on first load.
 * - flash: a short message shown on the next page (for example after login).
 * - login, register, logout: call the Laravel API and update user.
 */
const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [flash, setFlash] = useState('');

    useEffect(() => {
        api.get('/me')
            .then((response) => setUser(response.data.user))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    async function login(email, password) {
        const response = await api.post('/login', { email, password });
        setUser(response.data.user);
        setFlash('Connexion réussie.');
    }

    async function register(form) {
        const response = await api.post('/register', form);
        setUser(response.data.user);
        setFlash('Compte créé. Bienvenue !');
    }

    async function logout() {
        await api.post('/logout');
        setUser(null);
        setFlash('Vous êtes déconnecté.');
    }

    return (
        <AppContext.Provider value={{ user, loading, flash, setFlash, login, register, logout }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
