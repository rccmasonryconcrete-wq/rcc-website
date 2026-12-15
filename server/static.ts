import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { injectMeta } from "./meta";
import { SSR_FALLBACK_HTML } from "./ssr-fallback";
let ssrRender: ((url: string) => Promise<string> | string) | null = null;

try {
  const ssrModule = require(path.resolve(__dirname, "entry-server.cjs"));
  ssrRender = ssrModule.render;
} catch {
  console.warn("[SSR] No SSR bundle found, falling back to client-only rendering");
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  const indexHtml = fs.readFileSync(
    path.resolve(distPath, "index.html"),
    "utf-8",
  );

  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain");
    res.sendFile(path.resolve(distPath, "robots.txt"));
  });

  app.get("/llms.txt", (_req, res) => {
    res.type("text/plain");
    res.sendFile(path.resolve(distPath, "llms.txt"));
  });

  app.get("/llms-full.txt", (_req, res) => {
    res.type("text/plain");
    res.sendFile(path.resolve(distPath, "llms-full.txt"));
  });

  app.use(
    "/assets",
    express.static(path.join(distPath, "assets"), {
      maxAge: "1y",
      immutable: true,
    })
  );

  app.use(
    express.static(distPath, {
      index: false,
      maxAge: "1d",
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        } else if (
          filePath.endsWith(".js") ||
          filePath.endsWith(".css") ||
          filePath.endsWith(".woff2") ||
          filePath.endsWith(".woff")
        ) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (
          filePath.endsWith(".png") ||
          filePath.endsWith(".jpg") ||
          filePath.endsWith(".jpeg") ||
          filePath.endsWith(".webp") ||
          filePath.endsWith(".svg")
        ) {
          res.setHeader("Cache-Control", "public, max-age=86400");
        }
      },
    })
  );

  app.use("/{*path}", async (req, res) => {
    const url = req.originalUrl;
    let page = injectMeta(indexHtml, url);

    let appHtml = "";
    if (ssrRender) {
      try {
        appHtml = await ssrRender(url);
      } catch (err) {
        console.error(`[SSR] Production render error for ${url}:`, (err as Error).message);
      }
    }

    page = page.replace("<!--SSR_BODY-->", appHtml || SSR_FALLBACK_HTML);

    // Unknown URLs render the friendly Not Found page; send a real 404 so
    // Google doesn't index them as thin "soft 404" pages.
    if (appHtml.includes('data-testid="page-not-found"')) {
      res.status(404);
      page = page.replace("<!-- SSR_META -->", "").replace("</head>", '<meta name="robots" content="noindex" />\n</head>');
    }

    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Content-Type", "text/html");
    res.send(page);
  });
}
