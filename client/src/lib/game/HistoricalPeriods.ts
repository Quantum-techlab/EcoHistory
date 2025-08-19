export interface HistoricalPeriod {
  name: string;
  years: string;
  description: string;
  facts: string[];
  sustainablePractices: string[];
  goals: string[];
  availableBuildings: string[];
}

const historicalPeriods: HistoricalPeriod[] = [
  {
    name: "Stone Age",
    years: "3.3M - 3300 BCE",
    description: "The dawn of human civilization, when our ancestors first learned to work with stone tools and live in harmony with nature.",
    facts: [
      "First tools were made from stone, wood, and bone",
      "Hunter-gatherer societies lived sustainably within their means",
      "Cave paintings show early human creativity and communication",
      "Controlled use of fire revolutionized cooking and protection"
    ],
    sustainablePractices: [
      "Nomadic lifestyle",
      "Seasonal migration",
      "Minimal waste",
      "Natural materials only"
    ],
    goals: [
      "Build your first shelter",
      "Gather 50 food units",
      "Maintain population of 15",
      "Create sustainable hunting grounds"
    ],
    availableBuildings: ["hut", "farm"]
  },
  
  {
    name: "Bronze Age", 
    years: "3300 - 1200 BCE",
    description: "The age of metal working and the first permanent settlements. Communities learned to work together and specialize their skills.",
    facts: [
      "Bronze tools were stronger and more durable than stone",
      "First permanent settlements and agricultural communities",
      "Development of writing systems for record keeping",
      "Trade networks connected distant communities"
    ],
    sustainablePractices: [
      "Crop rotation",
      "Animal husbandry", 
      "Water management",
      "Community cooperation"
    ],
    goals: [
      "Build 5 houses",
      "Establish trade routes", 
      "Develop bronze working",
      "Maintain stable food supply"
    ],
    availableBuildings: ["hut", "house", "farm", "quarry"]
  },

  {
    name: "Medieval Period",
    years: "500 - 1500 CE", 
    description: "The age of castles, guilds, and agricultural innovation. Communities became more complex and learned to harness natural power.",
    facts: [
      "Windmills and watermills harnessed renewable energy",
      "Three-field crop rotation improved soil fertility", 
      "Monasteries preserved knowledge and promoted learning",
      "Guild system encouraged skilled craftsmanship"
    ],
    sustainablePractices: [
      "Wind and water power",
      "Crop rotation systems",
      "Waste recycling",
      "Local production"
    ],
    goals: [
      "Build a windmill",
      "Establish craft guilds",
      "Create sustainable agriculture",
      "Build a thriving market town"
    ],
    availableBuildings: ["house", "longhouse", "farm", "wind_mill", "lumber_mill", "quarry"]
  },

  {
    name: "Industrial Revolution",
    years: "1760 - 1840 CE",
    description: "A period of rapid technological advancement that transformed society, but also brought new environmental challenges.",
    facts: [
      "Steam power revolutionized manufacturing and transportation",
      "Mass production made goods more affordable",
      "Urbanization changed how people lived and worked", 
      "New inventions improved quality of life"
    ],
    sustainablePractices: [
      "Efficiency improvements",
      "Resource optimization",
      "Infrastructure development",
      "Scientific method"
    ],
    goals: [
      "Balance growth with sustainability",
      "Manage urban expansion",
      "Develop cleaner technologies",
      "Maintain worker welfare"
    ],
    availableBuildings: ["house", "lumber_mill", "quarry", "farm"]
  },

  {
    name: "Modern Era",
    years: "1950 - Present",
    description: "The age of environmental awareness, where we're learning to use technology to live more sustainably and protect our planet.",
    facts: [
      "Solar and wind power provide clean renewable energy",
      "Recycling reduces waste and conserves resources",
      "Environmental science helps us understand ecosystems",
      "Green building practices minimize environmental impact"
    ],
    sustainablePractices: [
      "Renewable energy",
      "Waste recycling", 
      "Sustainable architecture",
      "Environmental conservation"
    ],
    goals: [
      "Achieve 80% renewable energy",
      "Implement comprehensive recycling",
      "Build carbon-neutral community",
      "Protect local ecosystems"
    ],
    availableBuildings: ["house", "farm", "solar_panel", "wind_mill", "recycling_center"]
  }
];

export function getHistoricalPeriods(): HistoricalPeriod[] {
  return historicalPeriods;
}

export function getCurrentPeriodInfo(periodIndex: number): HistoricalPeriod {
  return historicalPeriods[periodIndex] || historicalPeriods[0];
}

export function getPeriodByName(name: string): HistoricalPeriod | undefined {
  return historicalPeriods.find(period => period.name === name);
}
