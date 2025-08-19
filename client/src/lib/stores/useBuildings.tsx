import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export interface Building {
  id: string;
  type: string;
  x: number;
  y: number;
  built: boolean;
}

interface BuildingState {
  buildings: Building[];
  selectedBuildingType: string | null;
  
  // Actions
  selectBuildingType: (type: string) => void;
  clearSelection: () => void;
  placeBuildingAt: (type: string, x: number, y: number) => void;
  removeBuilding: (id: string) => void;
  getBuildingsAt: (x: number, y: number) => Building[];
}

export const useBuildings = create<BuildingState>()(
  subscribeWithSelector((set, get) => ({
    buildings: [],
    selectedBuildingType: null,
    
    selectBuildingType: (type) => {
      set({ selectedBuildingType: type });
    },
    
    clearSelection: () => {
      set({ selectedBuildingType: null });
    },
    
    placeBuildingAt: (type, x, y) => {
      // Check if there's already a building at this position
      const existingBuildings = get().getBuildingsAt(x, y);
      if (existingBuildings.length > 0) {
        console.log("Cannot place building - position occupied");
        return;
      }

      const newBuilding: Building = {
        id: `${type}-${x}-${y}-${Date.now()}`,
        type,
        x,
        y,
        built: true,
      };

      set((state) => ({
        buildings: [...state.buildings, newBuilding],
        selectedBuildingType: null, // Clear selection after placing
      }));
    },
    
    removeBuilding: (id) => {
      set((state) => ({
        buildings: state.buildings.filter(building => building.id !== id),
      }));
    },
    
    getBuildingsAt: (x, y) => {
      return get().buildings.filter(building => building.x === x && building.y === y);
    },
  }))
);
