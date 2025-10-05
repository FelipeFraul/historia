import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertOnboardingSchema, 
  insertStorySchema,
  updateStoryRatingSchema,
  generateStorySchema,
  insertStoryAnswersSchema,
  insertStoryWordSchema
} from "@shared/schema";
import { generateStory, generateWordDefinition } from "./groq";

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

  // Story answers routes
  app.get('/api/stories/:id/answers', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const answers = await storage.getStoryAnswers(req.params.id);
      res.json(answers);
    } catch (error) {
      console.error("Error fetching answers:", error);
      res.status(500).json({ message: "Failed to fetch answers" });
    }
  });

  app.post('/api/stories/:id/answers', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const data = insertStoryAnswersSchema.parse({ 
        ...req.body, 
        storyId: req.params.id 
      });
      
      const result = await storage.saveStoryAnswers(data);
      res.json(result);
    } catch (error: any) {
      console.error("Error saving answers:", error);
      res.status(400).json({ message: error.message });
    }
  });

  // Story words routes
  app.get('/api/stories/:id/words', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const words = await storage.getStoryWords(req.params.id);
      res.json(words);
    } catch (error) {
      console.error("Error fetching words:", error);
      res.status(500).json({ message: "Failed to fetch words" });
    }
  });

  app.post('/api/stories/:id/words', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const { word } = req.body;
      if (!word || typeof word !== 'string') {
        return res.status(400).json({ message: "Word is required" });
      }
      
      // Get user's onboarding for age
      const onboarding = await storage.getOnboardingByUserId(userId);
      const age = onboarding?.age || 10;
      
      // Generate definition
      const definition = await generateWordDefinition(word, age);
      
      const data = insertStoryWordSchema.parse({
        storyId: req.params.id,
        word,
        definition,
      });
      
      const result = await storage.saveStoryWord(data);
      res.json(result);
    } catch (error: any) {
      console.error("Error saving word:", error);
      res.status(400).json({ message: error.message });
    }
  });

  app.delete('/api/stories/:storyId/words/:wordId', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.storyId);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.claims.sub;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      await storage.deleteStoryWord(req.params.wordId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting word:", error);
      res.status(500).json({ message: "Failed to delete word" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
