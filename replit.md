# Chronicle Builders - Replit Configuration

## Overview

Chronicle Builders is a historical community management game that teaches sustainability through civilization building. Players build and manage settlements across different historical periods, learning from past practices while making sustainable choices for the future. The game features a React-based frontend with 3D graphics, Express backend, PostgreSQL database, and focuses on educational gameplay around environmental responsibility.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client is built with React and TypeScript, using Vite as the build tool. The application features:

- **Component Structure**: Game-specific components organized under `client/src/components/game/` including MainMenu, GameCanvas, Tutorial, and UI panels
- **State Management**: Custom Zustand stores for game state, resources, buildings, and audio management
- **3D Graphics**: React Three Fiber integration for 3D rendering with support for GLTF models and shaders
- **UI Framework**: Radix UI components with Tailwind CSS for styling, providing a comprehensive design system
- **Styling Approach**: Hand-drawn aesthetic with custom CSS variables and Comic Sans MS font for a friendly, educational feel

### Backend Architecture
The server uses Express.js with TypeScript in ESM format:

- **API Design**: RESTful endpoints for game save/load operations and high scores
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Development Setup**: Vite integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage Solutions
The application uses Drizzle ORM with PostgreSQL:

- **Schema Design**: Users, game scores, and achievements tables with JSONB fields for flexible game state storage
- **Database Provider**: Neon serverless PostgreSQL for cloud hosting
- **Migration Strategy**: Drizzle Kit for schema migrations and database management
- **Data Validation**: Zod schemas for type-safe data validation

### Game Engine Architecture
The core game logic is built around:

- **Canvas Rendering**: HTML5 Canvas-based 2D game engine with grid-based building placement
- **Resource Management**: Four core resources (wood, stone, food, population) with sustainability metrics
- **Building System**: Type-safe building definitions with cost/production calculations and historical period restrictions
- **Historical Progression**: Educational content organized by historical periods (Stone Age, Bronze Age, etc.)

### External Dependencies

- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Radix UI primitive components for accessible interface elements
- **3D Graphics**: React Three Fiber ecosystem for WebGL rendering
- **Development Tools**: Vite for build tooling and hot reloading
- **Styling**: Tailwind CSS for utility-first styling approach
- **Font Loading**: Fontsource for web font management
- **Query Management**: TanStack Query for server state synchronization

The architecture prioritizes educational value, sustainability themes, and accessible gameplay while maintaining code organization and type safety throughout the application stack.