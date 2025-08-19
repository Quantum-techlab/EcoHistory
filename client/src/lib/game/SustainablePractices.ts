export interface SustainablePractice {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  requirements: {
    buildings?: string[];
    resources?: Record<string, number>;
    population?: number;
  };
  sustainabilityScore: number;
}

const sustainablePractices: Record<string, SustainablePractice> = {
  renewable_energy: {
    id: "renewable_energy",
    name: "Renewable Energy",
    description: "Harness the power of wind and sun for clean energy",
    benefits: [
      "Reduces environmental impact",
      "Provides long-term energy security", 
      "Creates sustainable jobs",
      "Improves air quality"
    ],
    requirements: {
      buildings: ["wind_mill", "solar_panel"],
      population: 20
    },
    sustainabilityScore: 25
  },

  waste_recycling: {
    id: "waste_recycling", 
    name: "Comprehensive Recycling",
    description: "Turn waste into valuable resources",
    benefits: [
      "Reduces landfill waste",
      "Conserves natural resources",
      "Creates circular economy",
      "Generates additional resources"
    ],
    requirements: {
      buildings: ["recycling_center"],
      population: 15
    },
    sustainabilityScore: 20
  },

  sustainable_agriculture: {
    id: "sustainable_agriculture",
    name: "Sustainable Farming",
    description: "Farm in harmony with natural cycles",
    benefits: [
      "Maintains soil health",
      "Supports biodiversity",
      "Provides stable food supply",
      "Reduces water usage"
    ],
    requirements: {
      buildings: ["farm"],
      population: 10
    },
    sustainabilityScore: 15
  },

  community_cooperation: {
    id: "community_cooperation",
    name: "Community Cooperation", 
    description: "Work together for shared prosperity",
    benefits: [
      "Increases efficiency",
      "Builds social cohesion",
      "Shares resources fairly",
      "Preserves knowledge"
    ],
    requirements: {
      buildings: ["longhouse"],
      population: 25
    },
    sustainabilityScore: 18
  },

  forest_conservation: {
    id: "forest_conservation",
    name: "Forest Conservation",
    description: "Manage forests for long-term sustainability",
    benefits: [
      "Maintains biodiversity",
      "Prevents soil erosion",
      "Provides renewable resources",
      "Supports carbon sequestration"
    ],
    requirements: {
      buildings: ["lumber_mill"],
      resources: { wood: 100 }
    },
    sustainabilityScore: 22
  },

  water_management: {
    id: "water_management",
    name: "Water Management",
    description: "Use water resources wisely and efficiently",
    benefits: [
      "Ensures water security",
      "Prevents contamination",
      "Supports agriculture", 
      "Maintains ecosystems"
    ],
    requirements: {
      buildings: ["wind_mill", "farm"],
      population: 30
    },
    sustainabilityScore: 20
  }
};

export function getSustainablePractices(): Record<string, SustainablePractice> {
  return sustainablePractices;
}

export function checkPracticeRequirements(
  practiceId: string,
  buildings: string[],
  resources: Record<string, number>,
  population: number
): boolean {
  const practice = sustainablePractices[practiceId];
  if (!practice) return false;

  const { requirements } = practice;

  // Check building requirements
  if (requirements.buildings) {
    const hasRequiredBuildings = requirements.buildings.every(
      requiredBuilding => buildings.includes(requiredBuilding)
    );
    if (!hasRequiredBuildings) return false;
  }

  // Check resource requirements
  if (requirements.resources) {
    const hasRequiredResources = Object.entries(requirements.resources).every(
      ([resource, amount]) => (resources[resource] || 0) >= amount
    );
    if (!hasRequiredResources) return false;
  }

  // Check population requirement
  if (requirements.population && population < requirements.population) {
    return false;
  }

  return true;
}

export function calculateSustainabilityScore(activePractices: string[]): number {
  return activePractices.reduce((total, practiceId) => {
    const practice = sustainablePractices[practiceId];
    return total + (practice?.sustainabilityScore || 0);
  }, 0);
}
