import type { CaseStudyClient } from "@/apollo/queries";

export function getClientIndustries(
  client: Pick<CaseStudyClient, "projectIndustry" | "areas"> | null | undefined
): string[] {
  if (!client) return [];
  const results: string[] = [];
  const seen = new Set<string>();

  const pushUnique = (raw?: string | null) => {
    const clean = raw?.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    results.push(clean);
  };

  (client.projectIndustry ?? []).forEach((ind) => pushUnique(ind.label));

  if (client.areas?.trim()) {
    client.areas
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .forEach((part) => pushUnique(part));
  }

  return results;
}
