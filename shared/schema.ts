import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const reviewRequests = pgTable("review_requests", {
  id: serial("id").primaryKey(),
  token: text("token").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  jobType: text("job_type").notNull().default(""),
  jobId: text("job_id").notNull().default(""),
  sentAt: timestamp("sent_at").defaultNow().notNull(),
  openedAt: timestamp("opened_at"),
  clickedAt: timestamp("clicked_at"),
  reviewReceived: boolean("review_received").notNull().default(false),
  reviewReceivedAt: timestamp("review_received_at"),
});

export const insertReviewRequestSchema = createInsertSchema(reviewRequests)
  .omit({
    id: true,
    token: true,
    sentAt: true,
    openedAt: true,
    clickedAt: true,
    reviewReceived: true,
    reviewReceivedAt: true,
  })
  .extend({
    customerName: z.string().min(1).max(200),
    customerEmail: z.string().email().max(320),
    jobType: z.string().max(200).optional(),
    jobId: z.string().max(200).optional(),
  });

export type InsertReviewRequest = z.infer<typeof insertReviewRequestSchema>;
export type ReviewRequest = typeof reviewRequests.$inferSelect;

export const ctaClicks = pgTable("cta_clicks", {
  id: serial("id").primaryKey(),
  path: text("path").notNull().default("/"),
  label: text("label").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCtaClickSchema = createInsertSchema(ctaClicks)
  .omit({
    id: true,
    createdAt: true,
  })
  .extend({
    path: z.string().min(1).max(512),
    label: z.string().max(120).optional(),
  });

export type InsertCtaClick = z.infer<typeof insertCtaClickSchema>;
export type CtaClick = typeof ctaClicks.$inferSelect;
