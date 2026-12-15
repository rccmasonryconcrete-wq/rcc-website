import type { BlogArticleMeta } from "@/data/blog/types";

// Posts added by the every-other-day blog task. Newest post goes FIRST in this
// list so it shows at the top of /blog. Each slug here also needs:
//   - a matching body in autoBlog.content.tsx
//   - a title in shared/pageTitles.ts (blogTitles) so the page is prerendered
//   - an entry in questionBlogMeta in server/meta.ts (title, description, date)
export const autoBlogMeta: BlogArticleMeta[] = [];
