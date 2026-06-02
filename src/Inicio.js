import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Inicio.css';

function Inicio() {
  const [nombre, setNombre] = useState('');
  const [tam, setTam] = useState('5');
  const navigate = useNavigate();

  const empezar = () => {
    navigate('/juego', {
      state: {
        nombre,
        tam,
      },
    });
  };

  return (
    <div className="home-page">
      <div className="home-card">
        <h1 className="home-title">Buscaminas</h1>
        <p className="home-subtitle">Configura tu partida antes de empezar</p>

        <div className="form-group">
          <label className="form-label">Nombre</label>
          <input
            className="form-input"
            placeholder="Escribe tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Tamano</label>
          <select
            className="form-select"
            value={tam}
            onChange={(e) => setTam(e.target.value)}
          >
            <option value="5">5x5</option>
            <option value="8">8x8</option>
            <option value="10">10x10</option>
          </select>
        </div>

        <button className="play-button" onClick={empezar}>
          Comenzar partida
        </button>
      </div>
    </div>
  );
}

export default Inicio;