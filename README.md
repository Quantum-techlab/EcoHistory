# EcoHistory - Chronicle Builders

A resource management and community building game for history enthusiasts that teaches sustainability through civilization building.

## 🎮 Game Overview

Chronicle Builders is an educational game where players build and manage settlements across different historical periods, learning from past practices while making sustainable choices for the future. The game features a beautiful hand-drawn aesthetic and focuses on environmental responsibility.

## ✨ Features

### Core Gameplay
- **Resource Management**: Manage four key resources (wood, stone, food, population)
- **Building System**: Place various buildings with different costs and benefits
- **Historical Periods**: Explore different eras from Stone Age to Modern times
- **Sustainability Metrics**: Track renewable energy, waste recycling, and forest coverage

### Educational Content
- **Historical Context**: Learn about different time periods and their innovations
- **Sustainable Practices**: Discover how past civilizations lived sustainably
- **Period Goals**: Complete specific objectives for each historical era
- **Achievement System**: Unlock rewards for sustainable building practices

### Visual Design
- **Hand-drawn Aesthetic**: Beautiful, organic art style with Comic Sans MS font
- **Earth-tone Color Palette**: Warm browns, forest greens, and natural colors
- **Animated Elements**: Subtle rotations and wiggle effects for charm

## 🏗️ Architecture

### Frontend
- **React + TypeScript**: Modern component-based architecture
- **Zustand**: State management for game logic and resources
- **Vite**: Fast development and build tooling
- **Tailwind CSS**: Utility-first styling with custom hand-drawn components
- **Canvas API**: 2D game rendering with grid-based building placement

### Backend
- **Express.js**: RESTful API for game data
- **TypeScript ESM**: Type-safe server development
- **PostgreSQL + Drizzle**: Database with type-safe ORM
- **Neon**: Serverless PostgreSQL hosting

### Game Engine
- **HTML5 Canvas**: 2D rendering with hand-drawn aesthetic
- **Grid-based Building**: 64px grid system for precise placement
- **Resource Economics**: Balanced cost/production calculations
- **Historical Progression**: Period-locked buildings and technologies

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database (or Neon account)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Quantum-techlab/EcoHistory.git
cd EcoHistory
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Add your database URL and other config
DATABASE_URL=your_postgresql_url
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser to `http://localhost:5000`

## 🎯 How to Play

1. **Start the Tutorial**: Click "Learn to Build" to understand game mechanics
2. **Begin Building**: Start with basic huts and farms in the Stone Age
3. **Manage Resources**: Keep an eye on your wood, stone, food, and population
4. **Progress Through History**: Unlock new buildings as you advance through periods
5. **Focus on Sustainability**: Choose renewable energy and recycling for higher scores

### Building Categories

#### Housing
- **Hut**: Basic Stone Age shelter
- **House**: Medieval family dwelling
- **Longhouse**: Viking-era communal living

#### Resources
- **Lumber Mill**: Process wood efficiently
- **Quarry**: Extract stone from earth
- **Farm**: Sustainable food production

#### Sustainable
- **Windmill**: Renewable wind power
- **Solar Panel**: Modern clean energy
- **Recycling Center**: Turn waste into resources

## 📚 Educational Goals

Chronicle Builders teaches players about:
- **Historical Innovation**: How different eras solved challenges
- **Sustainable Practices**: Traditional and modern eco-friendly methods
- **Resource Management**: Understanding scarcity and renewable resources
- **Community Building**: Cooperation and long-term planning
- **Environmental Impact**: Making choices that protect ecosystems

## 🌱 Sustainability Features

- **Renewable Energy Tracking**: Monitor clean energy percentage
- **Waste Management**: See recycling efficiency
- **Forest Conservation**: Maintain biodiversity and carbon sequestration
- **Sustainable Building**: Choose materials and methods with low environmental impact

## 🛠️ Development

### Project Structure
```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── lib/         # Game logic and stores
│   │   └── styles/      # Hand-drawn CSS styling
├── server/          # Express backend
├── shared/          # Type definitions
└── docs/           # Documentation
```

### Key Technologies
- **React Three Fiber**: For future 3D enhancements
- **Framer Motion**: Smooth animations
- **Radix UI**: Accessible component primitives
- **Zod**: Runtime type validation

## 🤝 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Follow the existing code style
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Historical data sourced from educational institutions
- Sustainable practices research from environmental organizations
- Hand-drawn aesthetic inspired by traditional illustrated books

---

Built with ❤️ for history buffs and sustainability advocates