import { create } from 'zustand';
import { mapData } from '../data/mapData';

interface GameState {
  playerName: string;
  currentLocationId: string;
  setPlayerName: (name: string) => void;
  move: (direction: 'norte' | 'sur' | 'este' | 'oeste') => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  playerName: '',
  currentLocationId: 'entrada',
  setPlayerName: (name) => set({ playerName: name }),
  move: (direction) => {
    const { currentLocationId } = get();
    const currentLocation = mapData.find(loc => loc.id === currentLocationId);
    if (currentLocation && currentLocation.direcciones[direction]) {
      set({ currentLocationId: currentLocation.direcciones[direction] });
    }
  },
}));