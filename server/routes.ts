import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertOnboardingSchema, 
  insertStorySchema,
  updateStoryRatingSchema,
  generateStorySchema 
} from "@shared/schema";
import { generateStory } from "./groq";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth (from blueprint)
  await setupAuth(app);

  // Auth routes (from Replit Auth blueprint)
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Onboarding routes
  app.get('/api/onboarding', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const onboarding = await storage.getOnboardingByUserId(userId);
      res.json(onboarding);
    } catch (error) {
      console.error("Error fetching onboarding:", error);
      res.status(500).json({ message: "Failed to fetch onboarding" });
    }
  });

  app.post('/api/onboarding', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertOnboardingSchema.parse({ ...req.body, userId });
      
      const existing = await storage.getOnboardingByUserId(userId);
      let result;
      
      if (existing) {
        result = await storage.updateOnboarding(userId, data);
      } else {
        result = await storage.createOnboarding(data);
      }
      
      res.json(result);
    } catch (error: any) {
      console.error("Error saving onboarding:", error);
      res.status(400).json({ message: error.message });
    }
  });

  // Story generation route
  app.post('/api/stories/generate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { theme, genre } = generateStorySchema.parse(req.body);
      
      // Get user's onboarding data
      const onboarding = await storage.getOnboardingByUserId(userId);
      if (!onboarding) {
        return res.status(400).json({ message: "Onboarding not completed" });
      }

      // Generate story with Groq
      const result = await generateStory(
        theme,
        genre,
        onboarding.childName,
        onboarding.age,
        onboarding.readingLevel
      );

      // Save story
      const story = await storage.createStory({
        userId,
        theme,
        genre,
        story: result.story,
        learning: result.learning,
        questions: result.questions,
      });

      res.json(story);
    } catch (error: any) {
      console.error("Error generating story:", error);
      res.status(500).json({ message: error.message });
    }
  });

  // Story routes
  app.get('/api/stories', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stories = await storage.getStoriesByUserId(userId);
      res.json(stories);
    } catch (error) {
      console.error("Error fetching stories:", error);
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  app.get('/api/stories/:id', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      // Ensure user owns this story
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      res.json(story);
    } catch (error) {
      console.error("Error fetching story:", error);
      res.status(500).json({ message: "Failed to fetch story" });
    }
  });

  app.patch('/api/stories/:id/rating', isAuthenticated, async (req: any, res) => {
    try {
      const { rating } = updateStoryRatingSchema.parse(req.body);
      const story = await storage.getStory(req.params.id);
      
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      // Ensure user owns this story
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const updated = await storage.updateStoryRating(req.params.id, rating);
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating rating:", error);
      res.status(400).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
