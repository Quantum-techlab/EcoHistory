import { useGameState } from "@/lib/stores/useGameState";
import { Button } from "@/components/ui/button";
import ResourcePanel from "./ResourcePanel";
import BuildingPanel from "./BuildingPanel";
import HistoryPanel from "./HistoryPanel";
import { Pause, Play, Settings, Home } from "lucide-react";

export default function GameUI() {
  const { gamePhase, pauseGame, resumeGame, returnToMenu } = useGameState();

  return (
    <div className="game-ui">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="game-controls">
          <Button
            onClick={gamePhase === 'paused' ? resumeGame : pauseGame}
            className="control-button"
            size="sm"
          >
            {gamePhase === 'paused' ? <Play size={16} /> : <Pause size={16} />}
          </Button>
          <Button
            onClick={returnToMenu}
            className="control-button"
            size="sm"
            variant="outline"
          >
            <Home size={16} />
          </Button>
        </div>
        <div className="game-title-small">Chronicle Builders</div>
      </div>

      {/* Left Panel - Resources */}
      <div className="left-panel">
        <ResourcePanel />
      </div>

      {/* Right Panel - Buildings */}
      <div className="right-panel">
        <BuildingPanel />
      </div>

      {/* Bottom Panel - History */}
      <div className="bottom-panel">
        <HistoryPanel />
      </div>
    </div>
  );
}
