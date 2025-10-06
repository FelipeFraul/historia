import type { Express } from "express";
import { createServer, type Server } from "http";
import passport from "passport";
import { storage } from "./storage";
import { setupLocalAuth, isAuthenticated } from "./auth-local";
import { 
  registerUserSchema,
  loginUserSchema,
  insertOnboardingSchema, 
  insertStorySchema,
  updateStoryRatingSchema,
  generateStorySchema,
  insertStoryAnswersSchema,
  insertStoryWordSchema
} from "@shared/schema";
import { generateStory, generateWordDefinition } from "./groq";
import { generateStoryImagePrompt, generateStoryImage } from "./gemini";
import * as path from "path";
import * as fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  setupLocalAuth(app);

  // Auth routes
  app.post('/api/register', async (req, res) => {
    try {
      const data = registerUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email já cadastrado" });
      }

      // Create user
      const user = await storage.createUser(
        data.email,
        data.password,
        data.firstName,
        data.lastName
      );

      // Create onboarding
      await storage.createOnboarding({
        userId: user.id,
        parentName: data.parentName,
        parentEmail: data.parentEmail,
        childName: data.childName,
        childEmail: data.childEmail || null,
        age: data.age || null,
        readingLevel: data.readingLevel,
        responsible1Name: data.responsible1Name || null,
        responsible1Email: data.responsible1Email || null,
        responsible2Name: data.responsible2Name || null,
        responsible2Email: data.responsible2Email || null,
      });

      // Login the user
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Erro ao fazer login" });
        }
        res.json({ user });
      });
    } catch (error: any) {
      console.error("Error registering user:", error);
      res.status(400).json({ message: error.message || "Erro ao registrar usuário" });
    }
  });

  app.post('/api/login', (req, res, next) => {
    try {
      loginUserSchema.parse(req.body);
    } catch (error: any) {
      return res.status(400).json({ message: error.message || "Dados inválidos" });
    }

    passport.authenticate('local', (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Erro ao fazer login" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Email ou senha incorretos" });
      }
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Erro ao fazer login" });
        }
        res.json({ user });
      });
    })(req, res, next);
  });

  app.get('/api/logout', (req, res) => {
    req.logout(() => {
      req.session.destroy((err) => {
        if (err) {
          console.error("Error destroying session:", err);
        }
        res.redirect('/');
      });
    });
  });

  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      res.json(req.user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Onboarding routes
  app.get('/api/onboarding', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const onboarding = await storage.getOnboardingByUserId(userId);
      res.json(onboarding);
    } catch (error) {
      console.error("Error fetching onboarding:", error);
      res.status(500).json({ message: "Failed to fetch onboarding" });
    }
  });

  app.post('/api/onboarding', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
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
      const userId = req.user.id;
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
        onboarding.age || 10,
        onboarding.readingLevel
      );

      // Generate image for the story
      let imageUrl = null;
      let imageCaption = null;
      try {
        console.log("🎨 Generating image prompt and caption...");
        const imageData = await generateStoryImagePrompt(result.story, theme);
        console.log("📝 Image prompt:", imageData.prompt);
        console.log("📝 Image caption:", imageData.caption);
        
        const imagesDir = path.join(process.cwd(), "public", "story-images");
        if (!fs.existsSync(imagesDir)) {
          fs.mkdirSync(imagesDir, { recursive: true });
        }
        
        const timestamp = Date.now();
        const imagePath = path.join(imagesDir, `story-${timestamp}.png`);
        
        console.log("🖼️ Generating image...");
        await generateStoryImage(imageData.prompt, imagePath);
        
        imageUrl = `/story-images/story-${timestamp}.png`;
        imageCaption = imageData.caption;
        console.log("✅ Image generated successfully:", imageUrl);
      } catch (imageError) {
        console.error("❌ Error generating image:", imageError);
      }

      // Save story with image and caption
      const story = await storage.createStory({
        userId,
        theme,
        genre,
        subject: result.subject,
        story: result.story,
        learning: result.learning,
        questions: result.questions,
        imageUrl,
        imageCaption,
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
      const userId = req.user.id;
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
      const userId = req.user.id;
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
      const userId = req.user.id;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const updatedStory = await storage.updateStoryRating(req.params.id, rating);
      res.json(updatedStory);
    } catch (error: any) {
      console.error("Error updating story rating:", error);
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
      
      const userId = req.user.id;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const answers = await storage.getStoryAnswers(req.params.id);
      res.json(answers);
    } catch (error) {
      console.error("Error fetching story answers:", error);
      res.status(500).json({ message: "Failed to fetch story answers" });
    }
  });

  app.post('/api/stories/:id/answers', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.id;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const data = insertStoryAnswersSchema.parse({
        ...req.body,
        storyId: req.params.id,
      });
      
      const answers = await storage.saveStoryAnswers(data);
      res.json(answers);
    } catch (error: any) {
      console.error("Error saving story answers:", error);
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
      
      const userId = req.user.id;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const words = await storage.getStoryWords(req.params.id);
      res.json(words);
    } catch (error) {
      console.error("Error fetching story words:", error);
      res.status(500).json({ message: "Failed to fetch story words" });
    }
  });

  app.post('/api/stories/:id/words', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.id;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const { word } = req.body;
      if (!word || typeof word !== 'string') {
        return res.status(400).json({ message: "Word is required" });
      }
      
      // Get user's onboarding to get age
      const onboarding = await storage.getOnboardingByUserId(userId);
      if (!onboarding) {
        return res.status(400).json({ message: "Onboarding data not found" });
      }
      
      // Generate definition using Groq
      const definition = await generateWordDefinition(word, onboarding.age || 10);
      
      const data = insertStoryWordSchema.parse({
        storyId: req.params.id,
        word,
        definition,
      });
      
      const wordData = await storage.saveStoryWord(data);
      res.json(wordData);
    } catch (error: any) {
      console.error("Error saving story word:", error);
      
      if (error.message?.includes('503') || error.message?.includes('over capacity')) {
        return res.status(503).json({ 
          message: "O serviço de IA está temporariamente sobrecarregado. Tente novamente em alguns segundos." 
        });
      }
      
      res.status(400).json({ message: error.message });
    }
  });

  app.delete('/api/stories/:id/words/:wordId', isAuthenticated, async (req: any, res) => {
    try {
      const story = await storage.getStory(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      const userId = req.user.id;
      if (story.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      await storage.deleteStoryWord(req.params.wordId);
      res.json({ message: "Word deleted successfully" });
    } catch (error) {
      console.error("Error deleting story word:", error);
      res.status(500).json({ message: "Failed to delete story word" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
