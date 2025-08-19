import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Game save/load endpoints
  app.get("/api/game/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const user = await storage.getUser(parseInt(userId));
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Return user's game state (stored in user record for simplicity)
      res.json({
        gameState: user.gameState || null,
        lastSaved: user.lastSaved || null
      });
    } catch (error) {
      console.error("Error loading game:", error);
      res.status(500).json({ message: "Failed to load game" });
    }
  });

  app.post("/api/game/:userId/save", async (req, res) => {
    try {
      const { userId } = req.params;
      const { gameState } = req.body;
      
      // Update user's game state
      const success = await storage.saveGameState(parseInt(userId), gameState);
      
      if (!success) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ 
        message: "Game saved successfully",
        savedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error saving game:", error);
      res.status(500).json({ message: "Failed to save game" });
    }
  });

  // High scores endpoint
  app.get("/api/scores", async (req, res) => {
    try {
      const scores = await storage.getHighScores();
      res.json(scores);
    } catch (error) {
      console.error("Error fetching scores:", error);
      res.status(500).json({ message: "Failed to fetch scores" });
    }
  });

  app.post("/api/scores", async (req, res) => {
    try {
      const { userId, score, sustainabilityScore } = req.body;
      
      const success = await storage.saveScore(userId, score, sustainabilityScore);
      
      if (!success) {
        return res.status(400).json({ message: "Failed to save score" });
      }

      res.json({ message: "Score saved successfully" });
    } catch (error) {
      console.error("Error saving score:", error);
      res.status(500).json({ message: "Failed to save score" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
