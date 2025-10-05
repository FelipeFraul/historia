import { type User, type Onboarding, type InsertOnboarding, type Story, type InsertStory, type StoryAnswers, type InsertStoryAnswers, type StoryWord, type InsertStoryWord, users, onboarding, stories, storyAnswers, storyWords } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import bcrypt from "bcryptjs";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(email: string, password: string, firstName: string, lastName: string): Promise<User>;
  validateUser(email: string, password: string): Promise<User | null>;
  upsertUser(user: Partial<User> & { id: string }): Promise<User>;

  getOnboardingByUserId(userId: string): Promise<Onboarding | undefined>;
  createOnboarding(onboarding: InsertOnboarding): Promise<Onboarding>;
  updateOnboarding(userId: string, onboarding: Partial<InsertOnboarding>): Promise<Onboarding | undefined>;

  getStoriesByUserId(userId: string): Promise<Story[]>;
  getStory(id: string): Promise<Story | undefined>;
  createStory(story: InsertStory): Promise<Story>;
  updateStoryRating(id: string, rating: number): Promise<Story | undefined>;

  getStoryAnswers(storyId: string): Promise<StoryAnswers | undefined>;
  saveStoryAnswers(answers: InsertStoryAnswers): Promise<StoryAnswers>;
  
  getStoryWords(storyId: string): Promise<StoryWord[]>;
  saveStoryWord(word: InsertStoryWord): Promise<StoryWord>;
  deleteStoryWord(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(email: string, password: string, firstName: string, lastName: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [user] = await db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
        firstName,
        lastName,
      })
      .returning();
    return user;
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;
    
    return user;
  }

  async upsertUser(userData: Partial<User> & { id: string }): Promise<User> {
    const existingUser = await this.getUser(userData.id);
    
    if (existingUser) {
      const [updated] = await db
        .update(users)
        .set({
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          profileImageUrl: userData.profileImageUrl,
          updatedAt: new Date(),
        })
        .where(eq(users.id, userData.id))
        .returning();
      return updated;
    }
    
    const [created] = await db
      .insert(users)
      .values({
        id: userData.id,
        email: userData.email!,
        password: "",
        firstName: userData.firstName,
        lastName: userData.lastName,
        profileImageUrl: userData.profileImageUrl,
      })
      .returning();
    return created;
  }

  async getOnboardingByUserId(userId: string): Promise<Onboarding | undefined> {
    const [result] = await db.select().from(onboarding).where(eq(onboarding.userId, userId));
    return result;
  }

  async createOnboarding(insertOnboarding: InsertOnboarding): Promise<Onboarding> {
    const [result] = await db
      .insert(onboarding)
      .values({
        ...insertOnboarding,
        favoriteSubjects: insertOnboarding.favoriteSubjects as string[],
      })
      .returning();
    return result;
  }

  async updateOnboarding(userId: string, updates: Partial<InsertOnboarding>): Promise<Onboarding | undefined> {
    const updateData: any = { ...updates };
    if (updates.favoriteSubjects) {
      updateData.favoriteSubjects = updates.favoriteSubjects as string[];
    }
    const [result] = await db
      .update(onboarding)
      .set(updateData)
      .where(eq(onboarding.userId, userId))
      .returning();
    return result;
  }

  async getStoriesByUserId(userId: string): Promise<Story[]> {
    return await db
      .select()
      .from(stories)
      .where(eq(stories.userId, userId))
      .orderBy(desc(stories.createdAt));
  }

  async getStory(id: string): Promise<Story | undefined> {
    const [story] = await db.select().from(stories).where(eq(stories.id, id));
    return story;
  }

  async createStory(insertStory: InsertStory): Promise<Story> {
    const [story] = await db
      .insert(stories)
      .values({
        ...insertStory,
        questions: insertStory.questions as string[],
      })
      .returning();
    return story;
  }

  async updateStoryRating(id: string, rating: number): Promise<Story | undefined> {
    const [story] = await db
      .update(stories)
      .set({ rating })
      .where(eq(stories.id, id))
      .returning();
    return story;
  }

  async getStoryAnswers(storyId: string): Promise<StoryAnswers | undefined> {
    const [result] = await db.select().from(storyAnswers).where(eq(storyAnswers.storyId, storyId));
    return result;
  }

  async saveStoryAnswers(insertAnswers: InsertStoryAnswers): Promise<StoryAnswers> {
    const existing = await this.getStoryAnswers(insertAnswers.storyId);
    
    if (existing) {
      const [updated] = await db
        .update(storyAnswers)
        .set({ answers: insertAnswers.answers as string[] })
        .where(eq(storyAnswers.storyId, insertAnswers.storyId))
        .returning();
      return updated;
    }
    
    const [result] = await db
      .insert(storyAnswers)
      .values({
        ...insertAnswers,
        answers: insertAnswers.answers as string[],
      })
      .returning();
    return result;
  }

  async getStoryWords(storyId: string): Promise<StoryWord[]> {
    return await db
      .select()
      .from(storyWords)
      .where(eq(storyWords.storyId, storyId))
      .orderBy(desc(storyWords.createdAt));
  }

  async saveStoryWord(insertWord: InsertStoryWord): Promise<StoryWord> {
    const [result] = await db
      .insert(storyWords)
      .values(insertWord)
      .returning();
    return result;
  }

  async deleteStoryWord(id: string): Promise<void> {
    await db.delete(storyWords).where(eq(storyWords.id, id));
  }
}

export const storage = new DatabaseStorage();
