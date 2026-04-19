import { Navigate } from 'react-router-dom';
import { useGameStore } from '../stores/gameStore';
import { mapData } from '../data/mapData';
import './Game.css';

export default function Game() {
  const { playerName, currentLocationId, move } = useGameStore();

  if (!playerName) {
    return <Navigate to="/" replace />;
  }

  const currentLocation = mapData.find(loc => loc.id === currentLocationId);

  if (!currentLocation) return <div>Cargando...</div>;

  const directions = [
    { key: 'norte', label: 'N' },
    { key: 'sur', label: 'S' },
    { key: 'este', label: 'E' },
    { key: 'oeste', label: 'O' },
  ];

  return (
    <section className="game-page">
      <div className="game-panel">
        <div className="game-hero">
          <p className="game-hero-label">Exploración</p>
          <h1 className="game-hero-title">¡Hola, {playerName}!</h1>
          <div className="location-card">
            <h2 className="location-title">{currentLocation.nombre}</h2>
            <p className="location-copy">{currentLocation.descripcion}</p>
          </div>
        </div>

        <div className="direction-grid">
          {directions.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => move(key as 'norte' | 'sur' | 'este' | 'oeste')}
              disabled={!currentLocation.direcciones[key as keyof typeof currentLocation.direcciones]}
              className="direction-button"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}