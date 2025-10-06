import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password").notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const onboarding = pgTable("onboarding", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  childName: text("child_name").notNull(),
  childEmail: varchar("child_email").notNull(),
  age: integer("age").notNull(),
  favoriteSubjects: jsonb("favorite_subjects").notNull().$type<string[]>(),
  readingLevel: text("reading_level").notNull(),
  parentEmail1: varchar("parent_email_1"),
  parentEmail2: varchar("parent_email_2"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const stories = pgTable("stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  theme: text("theme").notNull(),
  genre: text("genre").notNull(),
  subject: text("subject").notNull(),
  story: text("story").notNull(),
  learning: text("learning").notNull(),
  questions: jsonb("questions").notNull().$type<string[]>(),
  imageUrl: text("image_url"),
  imageCaption: text("image_caption"),
  rating: integer("rating").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const storyAnswers = pgTable("story_answers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  storyId: varchar("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
  answers: jsonb("answers").notNull().$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const storyWords = pgTable("story_words", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  storyId: varchar("story_id").notNull().references(() => stories.id, { onDelete: "cascade" }),
  word: text("word").notNull(),
  definition: text("definition").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const registerUserSchema = z.object({
  email: z.string().email("Email deve ser válido"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
  firstName: z.string().min(1, "Nome é obrigatório"),
  lastName: z.string().min(1, "Sobrenome é obrigatório"),
  childName: z.string().min(1, "Nome da criança é obrigatório"),
  childEmail: z.string().email("Email da criança deve ser válido"),
  age: z.number().min(8).max(12),
  favoriteSubjects: z.array(z.string()).min(1, "Selecione pelo menos um assunto favorito"),
  readingLevel: z.string().min(1, "Selecione um nível de leitura"),
  parentEmail1: z.string().email("Email deve ser válido").optional().or(z.literal("")),
  parentEmail2: z.string().email("Email deve ser válido").optional().or(z.literal("")),
}).refine(
  (data) => {
    const hasParentEmail1 = data.parentEmail1 && data.parentEmail1.trim().length > 0;
    const hasParentEmail2 = data.parentEmail2 && data.parentEmail2.trim().length > 0;
    return hasParentEmail1 || hasParentEmail2;
  },
  {
    message: "Pelo menos um email de pai ou mãe deve ser fornecido",
    path: ["parentEmail1"],
  }
);

export const loginUserSchema = z.object({
  email: z.string().email("Email deve ser válido"),
  password: z.string().min(1, "Senha é obrigatória"),
});

export const insertOnboardingSchema = createInsertSchema(onboarding)
  .omit({
    id: true,
    createdAt: true,
  })
  .extend({
    childEmail: z.string().email("Email da criança deve ser válido"),
    parentEmail1: z.string().email("Email deve ser válido").optional().or(z.literal("")),
    parentEmail2: z.string().email("Email deve ser válido").optional().or(z.literal("")),
  })
  .refine(
    (data) => {
      const hasParentEmail1 = data.parentEmail1 && data.parentEmail1.trim().length > 0;
      const hasParentEmail2 = data.parentEmail2 && data.parentEmail2.trim().length > 0;
      return hasParentEmail1 || hasParentEmail2;
    },
    {
      message: "Pelo menos um email de pai ou mãe deve ser fornecido",
      path: ["parentEmail1"],
    }
  );

export const insertStorySchema = createInsertSchema(stories).omit({
  id: true,
  createdAt: true,
});

export const updateStoryRatingSchema = z.object({
  rating: z.number().min(0).max(5),
});

export const generateStorySchema = z.object({
  theme: z.string().min(1),
  genre: z.string(),
});

export const insertStoryAnswersSchema = createInsertSchema(storyAnswers).omit({
  id: true,
  createdAt: true,
});

export const insertStoryWordSchema = createInsertSchema(storyWords).omit({
  id: true,
  createdAt: true,
});

export type RegisterUser = z.infer<typeof registerUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertOnboarding = z.infer<typeof insertOnboardingSchema>;
export type Onboarding = typeof onboarding.$inferSelect;

export type InsertStory = z.infer<typeof insertStorySchema>;
export type Story = typeof stories.$inferSelect;

export type InsertStoryAnswers = z.infer<typeof insertStoryAnswersSchema>;
export type StoryAnswers = typeof storyAnswers.$inferSelect;

export type InsertStoryWord = z.infer<typeof insertStoryWordSchema>;
export type StoryWord = typeof storyWords.$inferSelect;
