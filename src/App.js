import { Routes, Route } from 'react-router-dom';
import './App.css';
import Tablero from './Tablero';
import Inicio from './Inicio';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/juego" element={<Tablero />} />
    </Routes>
  );
}

export default App;
