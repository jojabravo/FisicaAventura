import { useState } from "react";
import { World } from "./components/World";
import { TitleScreen } from "./components/TitleScreen";
import { MapView } from "./components/MapView";

type GameState = 'TITLE' | 'MAP' | 'GAME';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  const handleStart = () => setGameState('MAP');
  const handleSelectLevel = (levelId: number) => {
    setSelectedLevel(levelId);
    setGameState('GAME');
  };

  return (
    <main className="w-full h-screen bg-black overflow-hidden font-sans">
      {gameState === 'TITLE' && <TitleScreen onStart={handleStart} />}
      
      {gameState === 'MAP' && <MapView onSelectLevel={handleSelectLevel} />}
      
      {gameState === 'GAME' && (
        <div className="relative w-full h-full">
          <World />
          {/* Botón para volver al mapa */}
          <button 
            onClick={() => setGameState('MAP')}
            className="absolute top-4 right-4 z-[100] px-4 py-2 bg-black/60 hover:bg-black/80 text-white text-xs font-bold rounded-lg border border-white/20 backdrop-blur-md transition-all cursor-pointer"
          >
            VOLVER AL MAPA
          </button>
        </div>
      )}
    </main>
  );
}
