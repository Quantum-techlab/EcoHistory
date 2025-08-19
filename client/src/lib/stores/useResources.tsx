import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface Resources {
  wood: number;
  stone: number;
  food: number;
  population: number;
}

interface ResourceState {
  resources: Resources;
  
  // Actions
  addResources: (resources: Partial<Resources>) => void;
  spendResources: (resources: Partial<Resources>) => boolean;
  canAfford: (cost: Partial<Resources>) => boolean;
  setResources: (resources: Resources) => void;
  
  // Resource generation
  generateResources: () => void;
}

const initialResources: Resources = {
  wood: 50,
  stone: 30,
  food: 100,
  population: 10,
};

export const useResources = create<ResourceState>()(
  subscribeWithSelector((set, get) => ({
    resources: initialResources,
    
    addResources: (newResources) => {
      set((state) => ({
        resources: {
          ...state.resources,
          wood: state.resources.wood + (newResources.wood || 0),
          stone: state.resources.stone + (newResources.stone || 0),
          food: state.resources.food + (newResources.food || 0),
          population: state.resources.population + (newResources.population || 0),
        }
      }));
    },
    
    spendResources: (cost) => {
      const { resources } = get();
      
      // Check if we can afford the cost
      if (!get().canAfford(cost)) {
        return false;
      }
      
      // Spend the resources
      set((state) => ({
        resources: {
          ...state.resources,
          wood: state.resources.wood - (cost.wood || 0),
          stone: state.resources.stone - (cost.stone || 0),
          food: state.resources.food - (cost.food || 0),
          population: state.resources.population - (cost.population || 0),
        }
      }));
      
      return true;
    },
    
    canAfford: (cost) => {
      const { resources } = get();
      return (
        (cost.wood || 0) <= resources.wood &&
        (cost.stone || 0) <= resources.stone &&
        (cost.food || 0) <= resources.food &&
        (cost.population || 0) <= resources.population
      );
    },
    
    setResources: (resources) => {
      set({ resources });
    },
    
    generateResources: () => {
      // This will be called each turn to generate resources from buildings
      set((state) => ({
        resources: {
          ...state.resources,
          wood: Math.min(500, state.resources.wood + 5),
          stone: Math.min(500, state.resources.stone + 2),
          food: Math.min(500, state.resources.food + 10),
        }
      }));
    }
  }))
);
