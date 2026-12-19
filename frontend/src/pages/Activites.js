import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import api, { getErrorMessage } from '../services/api';

const LIGNE_VIDE = { titre: '', prix: '' };

export default function Activites() {
    const { setFlash } = useApp();

    const [activites, setActivites] = useState([]);
    const [lignes, setLignes] = useState([LIGNE_VIDE]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/activites')
            .then((response) => setActivites(response.data))
            .catch((err) => setError(getErrorMessage(err, 'Impossible de charger les activités.')))
            .finally(() => setLoading(false));
    }, []);

    function updateLigne(index, field, value) {
        setLignes((prev) => prev.map((ligne, i) => (i === index ? { ...ligne, [field]: value } : ligne)));
    }

    function addLigne() {
        setLignes((prev) => [...prev, LIGNE_VIDE]);
    }

    function removeLigne(index) {
        setLignes((prev) => prev.filter((ligne, i) => i !== index));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSaving(true);

        try {
            const response = await api.post('/activites/lot', { activites: lignes });
            setActivites([...response.data, ...activites]);
            setLignes([LIGNE_VIDE]);
            setFlash(
                response.data.length > 1
                    ? `${response.data.length} activités ajoutées.`
                    : 'Activité ajoutée.'
            );
        } catch (err) {
            setError(getErrorMessage(err, "Impossible d'ajouter les activités."));
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            <section className="page-head">
                <p className="eyebrow">VOTRE PROCHAIN VOYAGE</p>
                <h1>Découvrez nos activités</h1>
                <p className="muted">Des lieux qui vous marquent. Des expériences simples à réserver.</p>
            </section>

            <section className="activites-section">
                <p className="eyebrow">ACTIVITÉS DISPONIBLES</p>
                <h2 className="section-title">Nos expériences</h2>

                {loading && <p className="muted">Chargement...</p>}

                {!loading && activites.length === 0 && (
                    <p className="muted">Aucune activité pour le moment.</p>
                )}

                <div className="activites-grid">
                    {activites.map((activite) => (
                        <article className="activite-card" key={activite.id}>
                            <span className="eyebrow">ACTIVITÉ</span>
                            <h3>{activite.titre}</h3>
                            <p className="activite-card__price">
                                {Number(activite.prix).toFixed(2)} DH
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="form-card">
                <h2>Ajouter des activités</h2>
                <p className="muted">
                    Remplissez une ou plusieurs lignes, puis cliquez sur Ajouter.
                </p>

                {error && <p className="error">{error}</p>}

                <form className="form" onSubmit={handleSubmit}>
                    {lignes.map((ligne, index) => (
                        <div className="form__row" key={index}>
                            <input
                                type="text"
                                placeholder="Titre (ex. Balade dans le désert)"
                                aria-label={`Titre de l'activité ${index + 1}`}
                                value={ligne.titre}
                                onChange={(event) => updateLigne(index, 'titre', event.target.value)}
                                required
                            />
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="Prix (DH)"
                                aria-label={`Prix de l'activité ${index + 1}`}
                                value={ligne.prix}
                                onChange={(event) => updateLigne(index, 'prix', event.target.value)}
                                required
                            />
                            {lignes.length > 1 && (
                                <button
                                    type="button"
                                    className="btn ghost form__remove"
                                    onClick={() => removeLigne(index)}
                                    aria-label={`Supprimer la ligne ${index + 1}`}
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    ))}

                    <button type="button" className="link-button form__add-line" onClick={addLigne}>
                        + Ajouter une ligne
                    </button>

                    <button className="btn form__submit" type="submit" disabled={saving}>
                        {saving ? 'Ajout...' : 'Ajouter'}
                    </button>
                </form>
            </section>
        </>
    );
}
