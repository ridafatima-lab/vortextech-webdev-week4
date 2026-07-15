import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

function PokemonDetail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );
        if (!response.ok) {
          throw new Error(`No record found for "${name}"`);
        }
        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [name]);

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← Back to Pokédex
      </Link>

      {loading && <Loading label={`Pulling file on ${name}`} />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && pokemon && (
        <div className="detail-card">
          <div className="detail-top">
            <img
              src={pokemon.sprites?.front_default}
              alt={pokemon.name}
              className="detail-sprite"
            />
            <div>
              <span className="card-id">
                No. {String(pokemon.id).padStart(3, '0')}
              </span>
              <h1 className="detail-name">{pokemon.name}</h1>
              <div className="type-tags">
                {pokemon.types.map((t) => (
                  <span key={t.type.name} className="type-tag">
                    {t.type.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="detail-stats">
            <div className="stat-block">
              <span className="stat-label">Height</span>
              <span className="stat-value">{pokemon.height / 10} m</span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Weight</span>
              <span className="stat-value">{pokemon.weight / 10} kg</span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Abilities</span>
              <span className="stat-value">
                {pokemon.abilities.map((a) => a.ability.name).join(', ')}
              </span>
            </div>
          </div>

          <h2 className="stats-heading">Base Stats</h2>
          <ul className="base-stats-list">
            {pokemon.stats.map((s) => (
              <li key={s.stat.name} className="base-stat-row">
                <span className="base-stat-name">{s.stat.name}</span>
                <div className="base-stat-bar">
                  <div
                    className="base-stat-fill"
                    style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                  />
                </div>
                <span className="base-stat-value">{s.base_stat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default PokemonDetail;
