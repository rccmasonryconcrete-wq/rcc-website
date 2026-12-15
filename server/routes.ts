import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewRequestSchema, insertCtaClickSchema } from "@shared/schema";
import { sendReviewRequestEmail } from "./email";
import { timingSafeEqual } from "crypto";

const PUBLIC_BASE_URL = process.env.PUBLIC_BASE_URL || "https://rccmasonryconcrete.com";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // ---------- Review request workflow ----------
  const GOOGLE_REVIEW_URL =
    "https://www.google.com/maps/place/RCC+Masonry+%26+Concrete/@42.328919,-88.1972363,17z/data=!3m1!4b1!4m6!3m5!1s0x880fc7ebbf39b2ff:0x8a734f3f0956b2c6!8m2!3d42.328919!4d-88.1972363!16s%2Fg%2F11vx0zcncc?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D";

  function constantTimeEqual(a: string, b: string): boolean {
    const ab = Buffer.from(a);
    const bb = Buffer.from(b);
    if (ab.length !== bb.length) return false;
    return timingSafeEqual(ab, bb);
  }

  function checkAdminPin(req: Request): boolean {
    const pin = process.env.CRM_ADMIN_PIN;
    if (!pin) return false;
    const supplied = (req.header("x-admin-pin") || "").trim();
    if (!supplied) return false;
    return constantTimeEqual(supplied, pin);
  }

  // CRM → site: send a review-request email
  app.post("/api/review-requests", async (req, res) => {
    const secret = process.env.REVIEW_REQUEST_SECRET;
    if (!secret) {
      return res.status(500).json({
        error:
          "REVIEW_REQUEST_SECRET is not configured on the server; cannot send review requests.",
      });
    }
    const supplied = (req.header("x-review-request-secret") || "").trim();
    if (!supplied || !constantTimeEqual(supplied, secret)) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const parsed = insertReviewRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: "Invalid payload. Required: customerName, customerEmail." });
    }

    try {
      const record = await storage.createReviewRequest(parsed.data);
      const reviewUrl = `${PUBLIC_BASE_URL}/review/${record.token}`;
      const pixelUrl = `${PUBLIC_BASE_URL}/review/${record.token}/pixel.gif`;

      await sendReviewRequestEmail({
        to: record.customerEmail,
        customerName: record.customerName,
        jobType: record.jobType || undefined,
        reviewUrl,
        pixelUrl,
      });

      res.json({ success: true, token: record.token, id: record.id });
    } catch (err) {
      console.error("Review request send failed:", err);
      res.status(500).json({ error: "Failed to send review request email." });
    }
  });

  // 1x1 GIF for open tracking
  const TRACKING_GIF = Buffer.from(
    "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
    "base64",
  );
  app.get("/review/:token/pixel.gif", async (req, res) => {
    try {
      await storage.markReviewRequestOpened(req.params.token);
    } catch (err) {
      console.error("Pixel tracking error:", err);
    }
    res.setHeader("Content-Type", "image/gif");
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
    res.setHeader("Pragma", "no-cache");
    res.end(TRACKING_GIF);
  });

  // Click → Google redirect
  app.get("/review/:token/go", async (req, res) => {
    try {
      await storage.markReviewRequestClicked(req.params.token);
    } catch (err) {
      console.error("Click tracking error:", err);
    }
    res.redirect(302, GOOGLE_REVIEW_URL);
  });

  // JSON for landing page (token lookup)
  app.get("/api/review-requests/:token", async (req, res) => {
    const r = await storage.getReviewRequestByToken(req.params.token);
    if (!r) return res.status(404).json({ error: "Not found" });
    const firstName = (r.customerName || "").trim().split(/\s+/)[0] || "";
    res.json({ firstName, jobType: r.jobType || "" });
  });

  // Admin: verify PIN
  app.post("/api/admin/verify-pin", (req, res) => {
    const pin = process.env.CRM_ADMIN_PIN;
    if (!pin) {
      return res.status(500).json({ error: "Admin PIN is not configured on the server." });
    }
    const supplied = ((req.body && req.body.pin) || "").toString().trim();
    if (!supplied || !constantTimeEqual(supplied, pin)) {
      return res.status(401).json({ error: "Invalid PIN" });
    }
    res.json({ success: true });
  });

  // Admin: list review requests + stats
  app.get("/api/admin/review-requests", async (req, res) => {
    if (!checkAdminPin(req)) return res.status(401).json({ error: "Unauthorized" });
    const rows = await storage.listRecentReviewRequests(200);
    const now = new Date();
    const mtdStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const mtd = rows.filter((r) => r.sentAt >= mtdStart);
    const stats = {
      monthToDateSent: mtd.length,
      monthToDateClicked: mtd.filter((r) => !!r.clickedAt).length,
      monthToDateReceived: mtd.filter((r) => r.reviewReceived).length,
      target: 5,
    };
    res.json({ requests: rows, stats });
  });

  // Admin: mark received
  app.patch("/api/admin/review-requests/:id", async (req, res) => {
    if (!checkAdminPin(req)) return res.status(401).json({ error: "Unauthorized" });
    const id = parseInt(req.params.id, 10);
    if (!Number.isFinite(id)) return res.status(400).json({ error: "Invalid id" });
    const received = !!(req.body && req.body.reviewReceived);
    const updated = await storage.markReviewReceived(id, received);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json({ success: true, record: updated });
  });
  // ---------- end review request workflow ----------

  // ---------- Quote CTA click tracking ----------
  // Public: log a click on a "Request a Quote" CTA (fire-and-forget from the browser)
  app.post("/api/cta-click", async (req, res) => {
    const parsed = insertCtaClickSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid payload. Required: path." });
    }
    try {
      await storage.recordCtaClick(parsed.data);
    } catch (err) {
      console.error("CTA click logging error:", err);
    }
    // Always 204 so the beacon never blocks the user's navigation
    res.status(204).end();
  });

  // Admin: CTA click totals + per-page breakdown
  app.get("/api/admin/cta-clicks", async (req, res) => {
    if (!checkAdminPin(req)) return res.status(401).json({ error: "Unauthorized" });
    const stats = await storage.getCtaClickStats();
    res.json(stats);
  });
  // ---------- end quote CTA click tracking ----------

  app.get("/concrete", (req, res) => {
    res.redirect(301, "/concrete-services");
  });

  app.get("/", (req, res, next) => {
    if (req.query.attachment_id) {
      return res.redirect(301, "/");
    }
    next();
  });

  app.get([
    "/quality-masonry-in-downers-grove-il",
    "/quality-masonry-in-elmhurst-il",
    "/quality-masonry-in-naperville-il",
    "/quality-masonry-in-glenview",
  ], (req, res) => {
    res.redirect(301, "/service-area");
  });

  return httpServer;
}
