import type { BlogCategoryItem, BlogPost } from "@/apollo/queries";
import { parseDateTimestamp } from "@/lib/media";

function objectIdTimestamp(id?: string | null): number {
  const trimmed = id?.trim();
  if (trimmed && /^[0-9a-fA-F]{24}$/.test(trimmed)) {
    return parseInt(trimmed.slice(0, 8), 16) * 1000;
  }
  return Number.MAX_SAFE_INTEGER;
}

export function sortBlogsByDateDesc(blogs: BlogPost[]): BlogPost[] {
  return [...blogs].sort(
    (a, b) =>
      parseDateTimestamp(b.createdAt, b.id) -
      parseDateTimestamp(a.createdAt, a.id)
  );
}

/**
 * Returns blog category labels ordered oldest-first by creation order
 * (the category added first in the backend appears at position #1).
 */
export function orderBlogCategoriesOldestFirst(
  backendCategories: BlogCategoryItem[] | null | undefined,
  blogs: BlogPost[] = []
): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();

  const pushUnique = (raw?: string | null) => {
    const clean = raw?.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    ordered.push(clean);
  };

  const sortedBackend = [...(backendCategories ?? [])].sort(
    (a, b) => objectIdTimestamp(a.id) - objectIdTimestamp(b.id)
  );
  sortedBackend.forEach((cat) => pushUnique(cat.title));

  // Append any legacy labels from blogs (oldest blog first) not in BlogCategory
  const oldestBlogsFirst = [...blogs].sort(
    (a, b) =>
      parseDateTimestamp(a.createdAt, a.id) -
      parseDateTimestamp(b.createdAt, b.id)
  );
  oldestBlogsFirst.forEach((blog) => {
    blog.category?.forEach((c) => pushUnique(c.label));
  });

  return ordered;
}

