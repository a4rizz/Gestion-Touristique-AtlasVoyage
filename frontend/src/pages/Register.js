import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getErrorMessage } from '../services/api';

export default function Register() {
    const { register } = useApp();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSaving(true);

        try {
            await register({
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            navigate('/activites');
        } catch (err) {
            setError(getErrorMessage(err, 'Inscription impossible.'));
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="auth-card">
            <p className="eyebrow">NOUVEAU COMPTE</p>
            <h1>Inscription</h1>
            <p className="muted">Créez votre compte pour découvrir nos activités.</p>

            <form className="form" onSubmit={handleSubmit}>
                <label htmlFor="name">Nom</label>
                <input
                    id="name"
                    type="text"
                    placeholder="Votre nom"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="password">Mot de passe</label>
                <input
                    id="password"
                    type="password"
                    placeholder="8 caractères minimum"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                <label htmlFor="password_confirmation">Confirmer le mot de passe</label>
                <input
                    id="password_confirmation"
                    type="password"
                    placeholder="Répétez le mot de passe"
                    value={passwordConfirmation}
                    onChange={(event) => setPasswordConfirmation(event.target.value)}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button className="btn form__submit" type="submit" disabled={saving}>
                    {saving ? 'Inscription...' : "S'inscrire"}
                </button>
            </form>

            <p className="auth-switch">
                Déjà un compte ? <Link className="link" to="/login">Se connecter</Link>
            </p>
        </section>
    );
}
