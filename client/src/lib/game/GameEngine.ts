interface Resources {
  wood: number;
  stone: number;
  food: number;
  population: number;
}

interface Building {
  id: string;
  type: string;
  x: number;
  y: number;
  built: boolean;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private resources: Resources;
  private buildings: Building[];
  private animationId: number | null = null;
  private gridSize = 64;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.resources = { wood: 50, stone: 30, food: 100, population: 10 };
    this.buildings = [];
    
    // Set canvas size
    this.canvas.width = 1200;
    this.canvas.height = 800;
  }

  start() {
    this.gameLoop();
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  updateResources(resources: Resources) {
    this.resources = resources;
  }

  updateBuildings(buildings: Building[]) {
    this.buildings = buildings;
  }

  private gameLoop = () => {
    this.render();
    this.animationId = requestAnimationFrame(this.gameLoop);
  };

  private render() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw background - hand-drawn grass texture
    this.drawBackground();
    
    // Draw grid
    this.drawGrid();
    
    // Draw buildings
    this.buildings.forEach(building => this.drawBuilding(building));
    
    // Draw natural elements
    this.drawNaturalElements();
  }

  private drawBackground() {
    // Create a natural, hand-drawn background
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    gradient.addColorStop(0, '#87CEEB'); // Sky blue
    gradient.addColorStop(0.7, '#90EE90'); // Light green
    gradient.addColorStop(1, '#228B22'); // Forest green

    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Add some texture with organic shapes
    this.ctx.globalAlpha = 0.1;
    for (let i = 0; i < 50; i++) {
      this.ctx.fillStyle = '#006400';
      this.ctx.beginPath();
      const x = Math.random() * this.canvas.width;
      const y = Math.random() * this.canvas.height;
      const radius = Math.random() * 30 + 10;
      this.ctx.arc(x, y, radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.globalAlpha = 1;
  }

  private drawGrid() {
    this.ctx.strokeStyle = 'rgba(139, 69, 19, 0.2)'; // Semi-transparent brown
    this.ctx.lineWidth = 1;
    this.ctx.setLineDash([5, 5]); // Dashed lines for hand-drawn feel

    // Vertical lines
    for (let x = 0; x <= this.canvas.width; x += this.gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= this.canvas.height; y += this.gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }

    this.ctx.setLineDash([]); // Reset line dash
  }

  private drawBuilding(building: Building) {
    const x = building.x * this.gridSize + 5;
    const y = building.y * this.gridSize + 5;
    const size = this.gridSize - 10;

    // Hand-drawn style with slight irregularity
    this.ctx.save();
    
    // Add slight rotation for hand-drawn feel
    this.ctx.translate(x + size/2, y + size/2);
    this.ctx.rotate((Math.random() - 0.5) * 0.1);
    this.ctx.translate(-size/2, -size/2);

    switch (building.type) {
      case 'hut':
        this.drawHut(0, 0, size);
        break;
      case 'house':
        this.drawHouse(0, 0, size);
        break;
      case 'farm':
        this.drawFarm(0, 0, size);
        break;
      case 'lumber_mill':
        this.drawLumberMill(0, 0, size);
        break;
      case 'wind_mill':
        this.drawWindMill(0, 0, size);
        break;
      default:
        this.drawGenericBuilding(0, 0, size);
        break;
    }

    this.ctx.restore();
  }

  private drawHut(x: number, y: number, size: number) {
    // Draw thatched roof hut
    this.ctx.fillStyle = '#8B4513'; // Saddle brown
    this.ctx.strokeStyle = '#654321';
    this.ctx.lineWidth = 2;

    // Main structure
    this.ctx.fillRect(x + 10, y + 20, size - 20, size - 30);
    this.ctx.strokeRect(x + 10, y + 20, size - 20, size - 30);

    // Thatched roof
    this.ctx.fillStyle = '#DAA520'; // Goldenrod
    this.ctx.beginPath();
    this.ctx.moveTo(x + 5, y + 25);
    this.ctx.lineTo(x + size/2, y + 5);
    this.ctx.lineTo(x + size - 5, y + 25);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.stroke();

    // Door
    this.ctx.fillStyle = '#654321';
    this.ctx.fillRect(x + size/2 - 5, y + size - 25, 10, 15);
  }

  private drawHouse(x: number, y: number, size: number) {
    // Draw stone house
    this.ctx.fillStyle = '#A9A9A9'; // Dark gray
    this.ctx.strokeStyle = '#696969';
    this.ctx.lineWidth = 2;

    // Main structure
    this.ctx.fillRect(x + 5, y + 15, size - 10, size - 25);
    this.ctx.strokeRect(x + 5, y + 15, size - 10, size - 25);

    // Roof
    this.ctx.fillStyle = '#8B0000'; // Dark red
    this.ctx.beginPath();
    this.ctx.moveTo(x, y + 20);
    this.ctx.lineTo(x + size/2, y);
    this.ctx.lineTo(x + size, y + 20);
    this.ctx.closePath();
    this.ctx.fill();
    this.ctx.stroke();

    // Chimney
    this.ctx.fillStyle = '#A9A9A9';
    this.ctx.fillRect(x + size - 15, y + 5, 8, 20);
    this.ctx.strokeRect(x + size - 15, y + 5, 8, 20);
  }

  private drawFarm(x: number, y: number, size: number) {
    // Draw farmland with crops
    this.ctx.fillStyle = '#DEB887'; // Burlywood (soil)
    this.ctx.fillRect(x, y, size, size);
    this.ctx.strokeStyle = '#8B7355';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(x, y, size, size);

    // Crop rows
    this.ctx.strokeStyle = '#32CD32'; // Lime green
    this.ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const rowY = y + (size / 4) * i;
      this.ctx.setLineDash([3, 3]);
      this.ctx.beginPath();
      this.ctx.moveTo(x + 5, rowY);
      this.ctx.lineTo(x + size - 5, rowY);
      this.ctx.stroke();
    }
    this.ctx.setLineDash([]);

    // Small plants
    this.ctx.fillStyle = '#228B22';
    for (let i = 0; i < 8; i++) {
      const plantX = x + (i % 4) * (size / 4) + size / 8;
      const plantY = y + Math.floor(i / 4) * (size / 2) + size / 4;
      this.ctx.beginPath();
      this.ctx.arc(plantX, plantY, 3, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  private drawLumberMill(x: number, y: number, size: number) {
    // Draw lumber mill
    this.ctx.fillStyle = '#8B4513';
    this.ctx.fillRect(x + 5, y + 10, size - 10, size - 20);
    this.ctx.strokeStyle = '#654321';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(x + 5, y + 10, size - 10, size - 20);

    // Water wheel
    this.ctx.strokeStyle = '#654321';
    this.ctx.lineWidth = 3;
    this.ctx.beginPath();
    this.ctx.arc(x + size - 15, y + size/2, 12, 0, Math.PI * 2);
    this.ctx.stroke();

    // Wheel spokes
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      const startX = x + size - 15 + Math.cos(angle) * 5;
      const startY = y + size/2 + Math.sin(angle) * 5;
      const endX = x + size - 15 + Math.cos(angle) * 12;
      const endY = y + size/2 + Math.sin(angle) * 12;
      
      this.ctx.beginPath();
      this.ctx.moveTo(startX, startY);
      this.ctx.lineTo(endX, endY);
      this.ctx.stroke();
    }
  }

  private drawWindMill(x: number, y: number, size: number) {
    // Draw windmill
    this.ctx.fillStyle = '#F5F5DC'; // Beige
    this.ctx.fillRect(x + size/2 - 8, y + 15, 16, size - 20);
    this.ctx.strokeStyle = '#D2B48C';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(x + size/2 - 8, y + 15, 16, size - 20);

    // Windmill blades
    this.ctx.save();
    this.ctx.translate(x + size/2, y + 20);
    this.ctx.strokeStyle = '#8B4513';
    this.ctx.lineWidth = 3;
    
    for (let i = 0; i < 4; i++) {
      this.ctx.save();
      this.ctx.rotate((i * Math.PI) / 2);
      this.ctx.beginPath();
      this.ctx.moveTo(0, 0);
      this.ctx.lineTo(0, -15);
      this.ctx.lineTo(-5, -12);
      this.ctx.lineTo(0, -15);
      this.ctx.lineTo(5, -12);
      this.ctx.stroke();
      this.ctx.restore();
    }
    
    this.ctx.restore();
  }

  private drawGenericBuilding(x: number, y: number, size: number) {
    // Default building
    this.ctx.fillStyle = '#D3D3D3';
    this.ctx.fillRect(x + 5, y + 5, size - 10, size - 10);
    this.ctx.strokeStyle = '#A9A9A9';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(x + 5, y + 5, size - 10, size - 10);
  }

  private drawNaturalElements() {
    // Add some trees and natural elements for atmosphere
    const treePositions = [
      { x: 100, y: 50 },
      { x: 300, y: 150 },
      { x: 800, y: 100 },
      { x: 1000, y: 200 },
    ];

    treePositions.forEach(pos => this.drawTree(pos.x, pos.y));
  }

  private drawTree(x: number, y: number) {
    // Tree trunk
    this.ctx.fillStyle = '#8B4513';
    this.ctx.fillRect(x - 5, y, 10, 30);

    // Tree foliage
    this.ctx.fillStyle = '#228B22';
    this.ctx.beginPath();
    this.ctx.arc(x, y - 5, 15, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.beginPath();
    this.ctx.arc(x - 8, y + 5, 12, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.beginPath();
    this.ctx.arc(x + 8, y + 5, 12, 0, Math.PI * 2);
    this.ctx.fill();
  }
}
