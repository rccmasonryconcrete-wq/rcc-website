import { users, reviewRequests, ctaClicks, type User, type InsertUser, type ReviewRequest, type InsertReviewRequest, type CtaClick, type InsertCtaClick } from "@shared/schema";
import { randomBytes } from "crypto";
import { db } from "./db";
import { eq, desc, sql, gte } from "drizzle-orm";

export interface CtaClickStats {
  total: number;
  monthToDate: number;
  today: number;
  byPath: { path: string; count: number }[];
  byLabel: { label: string; count: number }[];
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createReviewRequest(data: InsertReviewRequest): Promise<ReviewRequest>;
  getReviewRequestByToken(token: string): Promise<ReviewRequest | undefined>;
  markReviewRequestOpened(token: string): Promise<void>;
  markReviewRequestClicked(token: string): Promise<void>;
  listRecentReviewRequests(limit?: number): Promise<ReviewRequest[]>;
  markReviewReceived(id: number, received: boolean): Promise<ReviewRequest | undefined>;
  recordCtaClick(data: InsertCtaClick): Promise<CtaClick>;
  getCtaClickStats(): Promise<CtaClickStats>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createReviewRequest(data: InsertReviewRequest): Promise<ReviewRequest> {
    const token = randomBytes(16).toString("hex");
    const [record] = await db
      .insert(reviewRequests)
      .values({
        token,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        jobType: data.jobType || "",
        jobId: data.jobId || "",
      })
      .returning();
    return record;
  }

  async getReviewRequestByToken(token: string): Promise<ReviewRequest | undefined> {
    const [record] = await db
      .select()
      .from(reviewRequests)
      .where(eq(reviewRequests.token, token));
    return record;
  }

  async markReviewRequestOpened(token: string): Promise<void> {
    await db
      .update(reviewRequests)
      .set({ openedAt: new Date() })
      .where(sql`${reviewRequests.token} = ${token} and ${reviewRequests.openedAt} is null`);
  }

  async markReviewRequestClicked(token: string): Promise<void> {
    await db
      .update(reviewRequests)
      .set({ clickedAt: new Date() })
      .where(sql`${reviewRequests.token} = ${token} and ${reviewRequests.clickedAt} is null`);
  }

  async listRecentReviewRequests(limit = 100): Promise<ReviewRequest[]> {
    return db
      .select()
      .from(reviewRequests)
      .orderBy(desc(reviewRequests.sentAt))
      .limit(limit);
  }

  async markReviewReceived(id: number, received: boolean): Promise<ReviewRequest | undefined> {
    const [record] = await db
      .update(reviewRequests)
      .set({ reviewReceived: received, reviewReceivedAt: received ? new Date() : null })
      .where(eq(reviewRequests.id, id))
      .returning();
    return record;
  }

  async recordCtaClick(data: InsertCtaClick): Promise<CtaClick> {
    const [record] = await db
      .insert(ctaClicks)
      .values({ path: data.path, label: data.label || "" })
      .returning();
    return record;
  }

  async getCtaClickStats(): Promise<CtaClickStats> {
    const now = new Date();
    const mtdStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const [[{ total }], [{ monthToDate }], [{ today }], byPath, byLabel] = await Promise.all([
      db.select({ total: sql<number>`count(*)::int` }).from(ctaClicks),
      db
        .select({ monthToDate: sql<number>`count(*)::int` })
        .from(ctaClicks)
        .where(gte(ctaClicks.createdAt, mtdStart)),
      db
        .select({ today: sql<number>`count(*)::int` })
        .from(ctaClicks)
        .where(gte(ctaClicks.createdAt, dayStart)),
      db
        .select({ path: ctaClicks.path, count: sql<number>`count(*)::int` })
        .from(ctaClicks)
        .groupBy(ctaClicks.path)
        .orderBy(desc(sql`count(*)`)),
      db
        .select({ label: ctaClicks.label, count: sql<number>`count(*)::int` })
        .from(ctaClicks)
        .groupBy(ctaClicks.label)
        .orderBy(desc(sql`count(*)`)),
    ]);

    return {
      total: total ?? 0,
      monthToDate: monthToDate ?? 0,
      today: today ?? 0,
      byPath,
      byLabel,
    };
  }
}

export const storage = new DbStorage();
