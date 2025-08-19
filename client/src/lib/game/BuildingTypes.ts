export enum BuildingTypes {
  HUT = "hut",
  HOUSE = "house",
  LONGHOUSE = "longhouse",
  LUMBER_MILL = "lumber_mill",
  QUARRY = "quarry",
  FARM = "farm",
  WIND_MILL = "wind_mill",
  SOLAR_PANEL = "solar_panel",
  RECYCLING_CENTER = "recycling_center",
}

export interface BuildingInfo {
  name: string;
  description: string;
  cost: {
    wood?: number;
    stone?: number;
    food?: number;
    population?: number;
  };
  produces: {
    wood?: number;
    stone?: number;
    food?: number;
    population?: number;
  };
  sustainabilityImpact: number; // -10 to +10 scale
  historicalPeriod: string[];
}

const buildingData: Record<BuildingTypes, BuildingInfo> = {
  [BuildingTypes.HUT]: {
    name: "Hut",
    description: "Basic shelter for your people",
    cost: { wood: 10, stone: 5 },
    produces: { population: 2 },
    sustainabilityImpact: 0,
    historicalPeriod: ["Stone Age", "Bronze Age"],
  },
  
  [BuildingTypes.HOUSE]: {
    name: "House",
    description: "Comfortable dwelling for families",
    cost: { wood: 20, stone: 15 },
    produces: { population: 4 },
    sustainabilityImpact: -2,
    historicalPeriod: ["Medieval", "Renaissance"],
  },
  
  [BuildingTypes.LONGHOUSE]: {
    name: "Longhouse",
    description: "Large communal dwelling",
    cost: { wood: 35, stone: 10 },
    produces: { population: 8 },
    sustainabilityImpact: 3,
    historicalPeriod: ["Medieval", "Viking Age"],
  },
  
  [BuildingTypes.LUMBER_MILL]: {
    name: "Lumber Mill",
    description: "Processes wood efficiently",
    cost: { wood: 25, stone: 20 },
    produces: { wood: 5 },
    sustainabilityImpact: -3,
    historicalPeriod: ["Medieval", "Industrial"],
  },
  
  [BuildingTypes.QUARRY]: {
    name: "Quarry",
    description: "Extracts stone from the earth",
    cost: { wood: 15, stone: 10 },
    produces: { stone: 3 },
    sustainabilityImpact: -5,
    historicalPeriod: ["Bronze Age", "Medieval", "Industrial"],
  },
  
  [BuildingTypes.FARM]: {
    name: "Farm",
    description: "Grows food sustainably",
    cost: { wood: 20, stone: 5 },
    produces: { food: 8 },
    sustainabilityImpact: 5,
    historicalPeriod: ["Neolithic", "Medieval", "Modern"],
  },
  
  [BuildingTypes.WIND_MILL]: {
    name: "Windmill",
    description: "Harnesses wind power",
    cost: { wood: 30, stone: 25 },
    produces: { food: 3 },
    sustainabilityImpact: 8,
    historicalPeriod: ["Medieval", "Renaissance", "Modern"],
  },
  
  [BuildingTypes.SOLAR_PANEL]: {
    name: "Solar Panel",
    description: "Converts sunlight to energy",
    cost: { stone: 40, population: 2 },
    produces: {},
    sustainabilityImpact: 10,
    historicalPeriod: ["Modern"],
  },
  
  [BuildingTypes.RECYCLING_CENTER]: {
    name: "Recycling Center",
    description: "Processes waste into resources",
    cost: { wood: 25, stone: 35 },
    produces: { wood: 2, stone: 1 },
    sustainabilityImpact: 9,
    historicalPeriod: ["Modern"],
  },
};

export function getBuildingInfo(buildingType: BuildingTypes): BuildingInfo {
  return buildingData[buildingType];
}

export function getBuildingsForPeriod(period: string): BuildingTypes[] {
  return Object.entries(buildingData)
    .filter(([_, info]) => info.historicalPeriod.includes(period))
    .map(([type, _]) => type as BuildingTypes);
}
