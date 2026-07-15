import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PokedexList from './pages/PokedexList';
import PokemonDetail from './pages/PokemonDetail';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<PokedexList />} />
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
