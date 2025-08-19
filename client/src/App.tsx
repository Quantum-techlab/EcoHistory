import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useGameState } from "./lib/stores/useGameState";
import { useAudio } from "./lib/stores/useAudio";
import MainMenu from "./components/game/MainMenu";
import GameCanvas from "./components/game/GameCanvas";
import GameUI from "./components/game/GameUI";
import Tutorial from "./components/game/Tutorial";
import "@fontsource/inter";
import "./styles/handdrawn.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function App() {
  const { gamePhase } = useGameState();
  const [showCanvas, setShowCanvas] = useState(false);

  // Initialize audio
  useEffect(() => {
    setShowCanvas(true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div 
        className="app-container"
        style={{ 
          width: '100vw', 
          height: '100vh', 
          position: 'relative', 
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #8B4513 0%, #D2B48C 50%, #90EE90 100%)'
        }}
      >
        {showCanvas && (
          <>
            {gamePhase === 'menu' && <MainMenu />}
            
            {gamePhase === 'tutorial' && <Tutorial />}
            
            {(gamePhase === 'playing' || gamePhase === 'paused') && (
              <>
                <GameCanvas />
                <GameUI />
              </>
            )}
          </>
        )}
      </div>
    </QueryClientProvider>
  );
}

export default App;
