import { useRef, useEffect, useCallback } from 'react';
import { useGameState } from '@/lib/stores/useGameState';
import { useResources } from '@/lib/stores/useResources';
import { useBuildings } from '@/lib/stores/useBuildings';
import { GameEngine } from '@/lib/game/GameEngine';

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameEngineRef = useRef<GameEngine | null>(null);
  const { gamePhase } = useGameState();
  const { resources } = useResources();
  const { buildings, selectedBuildingType, placeBuildingAt } = useBuildings();

  // Initialize game engine
  useEffect(() => {
    if (canvasRef.current && !gameEngineRef.current) {
      gameEngineRef.current = new GameEngine(canvasRef.current);
      gameEngineRef.current.start();
    }

    return () => {
      if (gameEngineRef.current) {
        gameEngineRef.current.stop();
      }
    };
  }, []);

  // Handle canvas clicks for building placement
  const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedBuildingType || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Convert screen coordinates to world coordinates
    const worldX = Math.floor(x / 64); // 64px grid size
    const worldY = Math.floor(y / 64);

    placeBuildingAt(selectedBuildingType, worldX, worldY);
  }, [selectedBuildingType, placeBuildingAt]);

  // Update game engine with current state
  useEffect(() => {
    if (gameEngineRef.current) {
      gameEngineRef.current.updateResources(resources);
      gameEngineRef.current.updateBuildings(buildings);
    }
  }, [resources, buildings]);

  return (
    <div className="game-canvas-container">
      <canvas
        ref={canvasRef}
        width={1200}
        height={800}
        onClick={handleCanvasClick}
        className="game-canvas"
      />
      {selectedBuildingType && (
        <div className="building-cursor-hint">
          Click to place {selectedBuildingType}
        </div>
      )}
    </div>
  );
}
