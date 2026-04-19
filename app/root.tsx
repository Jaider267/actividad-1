import { Outlet, Link } from 'react-router-dom';
import { ThemeProvider, useTheme } from '../src/contexts/ThemeContext';
import { useGameStore } from '../src/stores/gameStore';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const playerName = useGameStore(state => state.playerName);

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex space-x-4">
          <Link to="/" className="hover:underline">Inicio</Link>
          {playerName && <Link to="/game" className="hover:underline">Explorar</Link>}
          {playerName && <Link to="/map" className="hover:underline">Mapa</Link>}
        </div>
        <button onClick={toggleTheme} className="bg-gray-600 px-3 py-1 rounded">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
}

export default function Root() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Navbar />
        <main className="container mx-auto p-4">
          <Outlet />
        </main>
      </div>
    </ThemeProvider>
  );
}