import { Link } from 'react-router-dom';

function PokemonCard({ id, name, sprite }) {
  return (
    <Link to={`/pokemon/${name}`} className="pokemon-card">
      <span className="card-id">No. {String(id).padStart(3, '0')}</span>
      <img src={sprite} alt={name} loading="lazy" />
      <span className="card-name">{name}</span>
    </Link>
  );
}

export default PokemonCard;
