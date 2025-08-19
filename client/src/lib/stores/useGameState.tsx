import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "menu" | "tutorial" | "playing" | "paused";

interface GameState {
  gamePhase: GamePhase;
  currentTurn: number;
  
  // Actions
  startGame: () => void;
  showTutorial: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  returnToMenu: () => void;
  nextTurn: () => void;
}

export const useGameState = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    gamePhase: "menu",
    currentTurn: 1,
    
    startGame: () => {
      set(() => ({ gamePhase: "playing", currentTurn: 1 }));
    },
    
    showTutorial: () => {
      set(() => ({ gamePhase: "tutorial" }));
    },
    
    pauseGame: () => {
      set((state) => {
        if (state.gamePhase === "playing") {
          return { gamePhase: "paused" };
        }
        return {};
      });
    },
    
    resumeGame: () => {
      set((state) => {
        if (state.gamePhase === "paused") {
          return { gamePhase: "playing" };
        }
        return {};
      });
    },
    
    returnToMenu: () => {
      set(() => ({ gamePhase: "menu", currentTurn: 1 }));
    },
    
    nextTurn: () => {
      set((state) => ({ currentTurn: state.currentTurn + 1 }));
    }
  }))
);
