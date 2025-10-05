import { type User, type UpsertUser, type Onboarding, type InsertOnboarding, type Story, type InsertStory } from "@shared/schema";
import { randomUUID } from "crypto";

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

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private onboardings: Map<string, Onboarding>;
  private stories: Map<string, Story>;

  constructor() {
    this.users = new Map();
    this.onboardings = new Map();
    this.stories = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existing = this.users.get(userData.id);
    const user: User = {
      ...userData,
      email: userData.email ?? null,
      firstName: userData.firstName ?? null,
      lastName: userData.lastName ?? null,
      profileImageUrl: userData.profileImageUrl ?? null,
      createdAt: existing?.createdAt ?? new Date(),
      updatedAt: new Date(),
    };
    this.users.set(userData.id, user);
    return user;
  }

  async getOnboardingByUserId(userId: string): Promise<Onboarding | undefined> {
    return Array.from(this.onboardings.values()).find(
      (onboarding) => onboarding.userId === userId,
    );
  }

  async createOnboarding(insertOnboarding: InsertOnboarding): Promise<Onboarding> {
    const id = randomUUID();
    const onboarding: Onboarding = {
      ...insertOnboarding,
      favoriteSubjects: insertOnboarding.favoriteSubjects as any as string[],
      id,
      createdAt: new Date(),
    };
    this.onboardings.set(id, onboarding);
    return onboarding;
  }

  async updateOnboarding(userId: string, updates: Partial<InsertOnboarding>): Promise<Onboarding | undefined> {
    const existing = await this.getOnboardingByUserId(userId);
    if (!existing) return undefined;
    
    const updated: Onboarding = { 
      ...existing, 
      ...updates,
      favoriteSubjects: (updates.favoriteSubjects ?? existing.favoriteSubjects) as any as string[]
    };
    this.onboardings.set(existing.id, updated);
    return updated;
  }

  async getStoriesByUserId(userId: string): Promise<Story[]> {
    return Array.from(this.stories.values())
      .filter((story) => story.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getStory(id: string): Promise<Story | undefined> {
    return this.stories.get(id);
  }

  async createStory(insertStory: InsertStory): Promise<Story> {
    const id = randomUUID();
    const story: Story = {
      ...insertStory,
      questions: insertStory.questions as any as string[],
      id,
      rating: 0,
      createdAt: new Date(),
    };
    this.stories.set(id, story);
    return story;
  }

  async updateStoryRating(id: string, rating: number): Promise<Story | undefined> {
    const story = this.stories.get(id);
    if (!story) return undefined;
    
    const updated: Story = { ...story, rating };
    this.stories.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
