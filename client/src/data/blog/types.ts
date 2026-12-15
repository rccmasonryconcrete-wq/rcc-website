import type { ReactElement } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export type BlogCategory =
  | "tuckpointing"
  | "concrete"
  | "chimney"
  | "masonry"
  | "cost-guides"
  | "how-to"
  | "case-studies";

export interface BlogArticleMeta {
  slug: string;
  category: BlogCategory;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  dateISO: string;
  readTime: string;
  heroImage: string;
}

export interface ArticleBody {
  faqItems: FaqItem[];
  content: () => ReactElement;
}

export interface BlogArticleFull extends BlogArticleMeta, ArticleBody {}
