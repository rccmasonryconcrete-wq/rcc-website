import type { BlogArticleMeta, ArticleBody } from "@/data/blog/types";
import { isRetiredBlogSlug } from "@shared/redirects";
import { existingMeta } from "@/data/blog/existing.meta";
import { concreteBlogMeta } from "@/data/blog/concreteBlog.meta";
import { howToCaseStudyMeta } from "@/data/blog/howToCaseStudy.meta";
import { questionBlogMeta } from "@/data/blog/questionBlog.meta";
import { concreteFactsMeta } from "@/data/blog/concreteFacts.meta";
import { autoBlogMeta } from "@/data/blog/autoBlog.meta";

export type { BlogArticleMeta, ArticleBody, BlogArticleFull, FaqItem } from "@/data/blog/types";

// Retired near-me posts stay in the data files (for history) but are hidden
// everywhere; their URLs 301 via shared/redirects.ts.
export const blogMeta: BlogArticleMeta[] = [
  ...autoBlogMeta,
  ...existingMeta,
  ...concreteBlogMeta.filter((m) => !isRetiredBlogSlug(m.slug)),
  ...howToCaseStudyMeta,
  ...questionBlogMeta,
  ...concreteFactsMeta,
];

type Group = "autoBlog" | "existing" | "concreteBlog" | "howToCaseStudy" | "questionBlog" | "concreteFacts";

const groupLoaders: Record<Group, () => Promise<Record<string, ArticleBody>>> = {
  autoBlog: () => import("@/data/blog/autoBlog.content").then((m) => m.autoBlogContent),
  existing: () => import("@/data/blog/existing.content").then((m) => m.existingContent),
  concreteBlog: () => import("@/data/blog/concreteBlog.content").then((m) => m.concreteBlogContent),
  howToCaseStudy: () => import("@/data/blog/howToCaseStudy.content").then((m) => m.howToCaseStudyContent),
  questionBlog: () => import("@/data/blog/questionBlog.content").then((m) => m.questionBlogContent),
  concreteFacts: () => import("@/data/blog/concreteFacts.content").then((m) => m.concreteFactsContent),
};

const slugToGroup: Record<string, Group> = {};
for (const m of autoBlogMeta) slugToGroup[m.slug] = "autoBlog";
for (const m of existingMeta) slugToGroup[m.slug] = "existing";
for (const m of concreteBlogMeta) slugToGroup[m.slug] = "concreteBlog";
for (const m of howToCaseStudyMeta) slugToGroup[m.slug] = "howToCaseStudy";
for (const m of questionBlogMeta) slugToGroup[m.slug] = "questionBlog";
for (const m of concreteFactsMeta) slugToGroup[m.slug] = "concreteFacts";

const bodyCache = new Map<string, ArticleBody>();

export function getArticleMeta(slug: string): BlogArticleMeta | undefined {
  return blogMeta.find((m) => m.slug === slug);
}

export function getArticleBody(slug: string): ArticleBody | undefined {
  return bodyCache.get(slug);
}

export async function preloadArticle(slug: string): Promise<void> {
  if (bodyCache.has(slug)) return;
  const group = slugToGroup[slug];
  if (!group) return;
  const content = await groupLoaders[group]();
  for (const [s, body] of Object.entries(content)) {
    if (!bodyCache.has(s)) bodyCache.set(s, body);
  }
}
