import { Navigate } from 'react-router-dom';
import { useGameStore } from '../stores/gameStore';
import { mapData } from '../data/mapData';
import './Map.css';

export default function Map() {
  const { currentLocationId } = useGameStore();
  const playerName = useGameStore(state => state.playerName);

  if (!playerName) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="map-page">
      <div className="map-panel">
        <div className="map-header">
          <p className="map-label">Mapa del Mundo</p>
          <h1 className="map-title">Explora cada sala</h1>
        </div>

        <div className="map-grid">
          {mapData.map((location) => (
            <div
              key={location.id}
              className={`map-location ${location.id === currentLocationId ? 'active' : ''}`}
            >
              <div className="map-location-header">
                <h2 className="map-location-title">{location.nombre}</h2>
                {location.id === currentLocationId && (
                  <span className="location-badge">🚩 Aquí</span>
                )}
              </div>
              <p className="map-location-copy">{location.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}