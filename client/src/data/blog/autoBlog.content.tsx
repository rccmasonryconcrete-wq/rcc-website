import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

// Bodies for posts listed in autoBlog.meta.ts, keyed by slug.
// Follow the same markup and class names as concreteFacts.content.tsx.
void Link;
void QUOTE_FORM_URL;

export const autoBlogContent: Record<string, ArticleBody> = {};
