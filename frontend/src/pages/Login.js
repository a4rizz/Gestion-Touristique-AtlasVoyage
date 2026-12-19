import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getErrorMessage } from '../services/api';

export default function Login() {
    const { login } = useApp();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSaving(true);

        try {
            await login(email, password);
            navigate('/activites');
        } catch (err) {
            setError(getErrorMessage(err, 'Connexion impossible.'));
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="auth-card">
            <p className="eyebrow">ESPACE MEMBRE</p>
            <h1>Connexion</h1>
            <p className="muted">Entrez votre email et votre mot de passe pour continuer.</p>

            <form className="form" onSubmit={handleSubmit}>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="yassine@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="password">Mot de passe</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Votre mot de passe"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button className="btn form__submit" type="submit" disabled={saving}>
                    {saving ? 'Connexion...' : 'Se connecter'}
                </button>
            </form>

            <p className="auth-switch">
                Pas encore de compte ? <Link className="link" to="/register">S'inscrire</Link>
            </p>
        </section>
    );
}
