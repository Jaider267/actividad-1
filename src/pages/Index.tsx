import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../stores/gameStore';
import './Index.css';

export default function Index() {
  const [name, setName] = useState('');
  const setPlayerName = useGameStore(state => state.setPlayerName);
  const navigate = useNavigate();

  const handleStart = () => {
    if (name.trim()) {
      setPlayerName(name.trim());
      navigate('/game');
    }
  };

  return (
    <section className="home-page">
      <div className="home-page-card">
        <div className="home-page-hero">
          <p className="home-page-label">Aventura de rol</p>
          <h1 className="home-page-title">Bienvenido a la Aventura RPG</h1>
          <p className="home-page-copy">Escribe tu nombre para comenzar la exploración, avanzar por las salas y descubrir el mapa del calabozo.</p>
        </div>

        <div className="home-page-form">
          <div className="home-page-field">
            <label htmlFor="name" className="home-page-label-field">Nombre del Héroe:</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="home-page-input"
              placeholder="Tu nombre..."
            />
          </div>
          <button
            onClick={handleStart}
            disabled={!name.trim()}
            className="home-page-button"
          >
            Comenzar Aventura
          </button>
        </div>
      </div>
    </section>
  );
}