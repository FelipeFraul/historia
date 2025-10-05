import { type User, type UpsertUser, type Onboarding, type InsertOnboarding, type Story, type InsertStory, users, onboarding, stories } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  getOnboardingByUserId(userId: string): Promise<Onboarding | undefined>;
  createOnboarding(onboarding: InsertOnboarding): Promise<Onboarding>;
  updateOnboarding(userId: string, onboarding: Partial<InsertOnboarding>): Promise<Onboarding | undefined>;

  getStoriesByUserId(userId: string): Promise<Story[]>;
  getStory(id: string): Promise<Story | undefined>;
  createStory(story: InsertStory): Promise<Story>;
  updateStoryRating(id: string, rating: number): Promise<Story | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getOnboardingByUserId(userId: string): Promise<Onboarding | undefined> {
    const [result] = await db.select().from(onboarding).where(eq(onboarding.userId, userId));
    return result;
  }

  async createOnboarding(insertOnboarding: InsertOnboarding): Promise<Onboarding> {
    const [result] = await db
      .insert(onboarding)
      .values(insertOnboarding)
      .returning();
    return result;
  }

  async updateOnboarding(userId: string, updates: Partial<InsertOnboarding>): Promise<Onboarding | undefined> {
    const [result] = await db
      .update(onboarding)
      .set(updates)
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
      .values(insertStory)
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
}

export const storage = new DatabaseStorage();
