import { useState, useEffect } from 'react';
import PokemonCard from '../components/PokemonCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

// Extracts the numeric id from a PokeAPI resource URL like
// "https://pokeapi.co/api/v2/pokemon/25/" -> 25
function extractId(url) {
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1];
}

function PokedexList() {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=24'
        );
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        const withIds = data.results.map((p) => {
          const id = extractId(p.url);
          return {
            id,
            name: p.name,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          };
        });
        setPokemonList(withIds);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <h1>Pokédex</h1>
        <p className="page-subtitle">Case files on the first 24 Pokémon</p>
      </header>

      {loading && <Loading label="Fetching Pokémon" />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <div className="pokemon-grid">
          {pokemonList.map((p) => (
            <PokemonCard key={p.id} id={p.id} name={p.name} sprite={p.sprite} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PokedexList;
