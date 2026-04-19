import { Navigate } from 'react-router-dom';
import { useGameStore } from '../../src/stores/gameStore';
import { mapData } from '../../src/data/mapData';

export default function Map() {
  const { currentLocationId } = useGameStore();
  const playerName = useGameStore(state => state.playerName);

  if (!playerName) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Mapa del Mundo</h1>
      <div className="grid gap-4">
        {mapData.map((location) => (
          <div
            key={location.id}
            className={`p-4 rounded-lg shadow-md ${
              location.id === currentLocationId
                ? 'bg-yellow-200 dark:bg-yellow-800 border-2 border-yellow-500'
                : 'bg-white dark:bg-gray-800'
            }`}
          >
            <h2 className="text-xl font-semibold mb-2">{location.nombre}</h2>
            <p className="text-gray-700 dark:text-gray-300">{location.descripcion}</p>
            {location.id === currentLocationId && (
              <p className="text-yellow-600 dark:text-yellow-400 font-bold mt-2">🚩 ¡Estás aquí!</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}