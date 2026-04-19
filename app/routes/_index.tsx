import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../../src/stores/gameStore';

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
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-4xl font-bold mb-8">Bienvenido a la Aventura RPG</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-md">
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Ingresa tu nombre de aventurero:
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded mb-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          placeholder="Tu nombre..."
        />
        <button
          onClick={handleStart}
          disabled={!name.trim()}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-2 px-4 rounded"
        >
          Comenzar Aventura
        </button>
      </div>
    </div>
  );
}