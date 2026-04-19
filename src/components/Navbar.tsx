import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useGameStore } from '../stores/gameStore';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const playerName = useGameStore(state => state.playerName);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">Dungeon Navigator</div>

        <nav className="navbar-links">
          <Link to="/" className="navbar-link">Inicio</Link>
          {playerName && <Link to="/game" className="navbar-link">Game</Link>}
          {playerName && <Link to="/map" className="navbar-link">Map</Link>}
        </nav>

        <div className="navbar-actions">
          <span>{playerName ? `Héroe: ${playerName}` : 'Ingresar nombre para comenzar'}</span>
          <button onClick={toggleTheme} className="navbar-theme" type="button">
            {theme === 'light' ? 'Calabozo 🌙' : 'Pergamino ☀️'}
          </button>
        </div>
      </div>
    </header>
  );
}