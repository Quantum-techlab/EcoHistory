import { users, type User, type InsertUser, type GameScore } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  saveGameState(userId: number, gameState: any): Promise<boolean>;
  getHighScores(): Promise<GameScore[]>;
  saveScore(userId: number, score: number, sustainabilityScore: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  currentId: number;

  constructor() {
    this.users = new Map();
    this.currentId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { 
      ...insertUser, 
      id,
      gameState: null,
      lastSaved: null,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async saveGameState(userId: number, gameState: any): Promise<boolean> {
    const user = this.users.get(userId);
    if (!user) return false;
    
    const updatedUser: User = {
      ...user,
      gameState,
      lastSaved: new Date()
    };
    this.users.set(userId, updatedUser);
    return true;
  }

  async getHighScores(): Promise<GameScore[]> {
    // For demo purposes, return empty array or mock data
    return [];
  }

  async saveScore(userId: number, score: number, sustainabilityScore: number): Promise<boolean> {
    // For demo purposes, just return true
    return true;
  }
}

export const storage = new MemStorage();
