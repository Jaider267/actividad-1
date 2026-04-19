import { Navigate } from 'react-router-dom';
import { useGameStore } from '../stores/gameStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const playerName = useGameStore(state => state.playerName);

  if (!playerName) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}