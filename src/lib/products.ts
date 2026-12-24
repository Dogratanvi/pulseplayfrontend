import type { ProductItemData } from "@/apollo/queries";

function pushUnique(target: string[], seen: Set<string>, raw?: string | null) {
  if (!raw) return;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 42) return;
  const key = trimmed.toLowerCase();
  if (seen.has(key)) return;
  seen.add(key);
  target.push(trimmed);
}

/**
 * Resolves display tags for a product card.
 * Priority:
 * 1. Explicit top-level `product.tags`
 * 2. Fallback to `builtFor`, `cardsSection.list` titles/tags, `infrastructureSection.list` tags, and `keyFeatures` titles
 */
export function resolveProductCardTags(
  product: ProductItemData,
  maxVisible = 6
): string[] {
  const seen = new Set<string>();
  const collected: string[] = [];

  // 1. Explicit top-level tags
  for (const tag of product.tags ?? []) {
    if (!tag) continue;
    for (const part of tag.split(",")) {
      pushUnique(collected, seen, part);
    }
  }

  // 2. Fallback to builtFor + section tags/titles when top-level tags are empty
  if (collected.length === 0) {
    if (product.builtFor?.trim()) {
      for (const part of product.builtFor.split(",")) {
        pushUnique(collected, seen, part);
      }
    }

    for (const card of product.cardsSection?.list ?? []) {
      pushUnique(collected, seen, card?.title);
      for (const t of card?.tags ?? []) {
        pushUnique(collected, seen, t);
      }
    }

    for (const infra of product.infrastructureSection?.list ?? []) {
      for (const t of infra?.tags ?? []) {
        pushUnique(collected, seen, t);
      }
    }

    for (const feat of product.keyFeatures ?? []) {
      pushUnique(collected, seen, feat?.title);
    }
  }

  const visible = collected.slice(0, maxVisible);
  const extra = collected.length - visible.length;
  return extra > 0 ? [...visible, `+${extra}`] : visible;
}

/**
 * Resolves a short tagline displayed directly below the product name
 * on product cards (Home & Products index).
 */
export function resolveProductTagline(
  product: Pick<ProductItemData, "productName" | "slug">
): string {
  const nameKey = `${product.productName ?? ""} ${product.slug ?? ""}`.toLowerCase();
  if (nameKey.includes("thrico")) {
    return "Community as a Service (CaaS)";
  }
  return "";
}

