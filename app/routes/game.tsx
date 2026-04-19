import { Navigate } from 'react-router-dom';
import { useGameStore } from '../../src/stores/gameStore';
import { mapData } from '../../src/data/mapData';

export default function Game() {
  const { playerName, currentLocationId, move } = useGameStore();

  if (!playerName) {
    return <Navigate to="/" replace />;
  }

  const currentLocation = mapData.find(loc => loc.id === currentLocationId);

  if (!currentLocation) return <div>Cargando...</div>;

  const directions = [
    { key: 'norte', label: 'Norte' },
    { key: 'sur', label: 'Sur' },
    { key: 'este', label: 'Este' },
    { key: 'oeste', label: 'Oeste' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">¡Hola, {playerName}!</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-2xl font-semibold mb-2">{currentLocation.nombre}</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">{currentLocation.descripcion}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {directions.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => move(key as 'norte' | 'sur' | 'este' | 'oeste')}
            disabled={!currentLocation.direcciones[key as keyof typeof currentLocation.direcciones]}
            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg text-lg font-medium"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}