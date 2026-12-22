import type {
  BackendTeamMember,
  CaseStudyClient,
  ServiceItemData,
} from "@/apollo/queries";

/**
 * Canonical display order for main services matching the brand hierarchy:
 * 1. Strategy & Data
 * 2. SEO / AEO / GEO (or SEO / ASO / GEO)
 * 3. Social Media Marketing
 * 4. Creative & Branding (or Creative Design, Story Telling & Video Production)
 * 5. Performance Marketing
 * 6. Content Marketing
 * 7. Website Design & Development / Digital, Technology & Growth / Website Maintenance
 * 8. AI / Video Production
 */
const CANONICAL_SERVICE_PATTERNS: RegExp[] = [
  /strategy/i,
  /\bseo\b|\baeo\b|\baso\b|\bgeo\b/i,
  /social\s*media/i,
  /creative|branding/i,
  /performance/i,
  /content\s*marketing/i,
  /digital.*technology|website\s*design|web\s*development/i,
  /website\s*maintenance|security/i,
  /video\s*production/i,
];

function getCanonicalServiceRank(
  service: Pick<ServiceItemData, "servicesName" | "slug">
): number {
  const haystack = `${service.servicesName ?? ""} ${service.slug ?? ""}`;
  for (let i = 0; i < CANONICAL_SERVICE_PATTERNS.length; i++) {
    if (CANONICAL_SERVICE_PATTERNS[i].test(haystack)) {
      return i;
    }
  }
  return CANONICAL_SERVICE_PATTERNS.length;
}

export function sortMainServices<
  T extends Pick<ServiceItemData, "servicesName" | "slug" | "sort">
>(services: T[]): T[] {
  return [...services].sort((a, b) => {
    const rankDiff = getCanonicalServiceRank(a) - getCanonicalServiceRank(b);
    if (rankDiff !== 0) return rankDiff;

    const aNum = Number(a.sort);
    const bNum = Number(b.sort);
    const aValid = a.sort !== null && a.sort !== undefined && !Number.isNaN(aNum);
    const bValid = b.sort !== null && b.sort !== undefined && !Number.isNaN(bNum);
    if (aValid && bValid && aNum !== bNum) return aNum - bNum;
    return 0;
  });
}

function getSeoSubServiceRank(item: Pick<ServiceItemData, "servicesName" | "slug">): number {
  const haystack = `${item.servicesName ?? ""} ${item.slug ?? ""}`.toLowerCase();
  if (/\bseo\b/.test(haystack) && !/\bgeo\b|\bai\s*seo\b|\baso\b|\blink\b|\bpr\b/.test(haystack)) {
    return 0;
  }
  if (/\bgeo\b|\bai\s*seo\b/.test(haystack)) return 1;
  if (/\baso\b/.test(haystack)) return 2;
  return 3;
}

export function sortSubServices<
  T extends Pick<ServiceItemData, "servicesName" | "slug">
>(
  children: T[],
  parent?: Pick<ServiceItemData, "servicesName" | "slug"> | null
): T[] {
  const parentText = `${parent?.servicesName ?? ""} ${parent?.slug ?? ""}`;
  if (!/\bseo\b|\baeo\b|\baso\b|\bgeo\b/i.test(parentText)) {
    return children;
  }
  return [...children].sort((a, b) => getSeoSubServiceRank(a) - getSeoSubServiceRank(b));
}

export function clientMatchesService(
  client: CaseStudyClient,
  serviceId?: string | null,
  serviceName?: string | null
): boolean {
  const nameLower = serviceName?.trim().toLowerCase();
  return Boolean(
    client.services?.some((s) => {
      if (serviceId && s.value && s.value === serviceId) return true;
      if (nameLower && s.label?.trim().toLowerCase() === nameLower) return true;
      return false;
    })
  );
}

const SERVICE_STOP_WORDS = new Set([
  "and",
  "the",
  "for",
  "with",
  "from",
  "into",
  "your",
  "our",
  "service",
  "services",
  "solution",
  "solutions",
  "custom",
  "full",
  "stack",
  "first",
  "api",
  "app",
  "apps",
  "web",
  "digital",
  "marketing",
  "development",
  "engineering",
  "design",
  "production",
  "growth",
  "management",
  "managed",
  "consulting",
  "strategy",
  "building",
  "link",
  "ai",
]);

function extractServiceTokens(text?: string | null): Set<string> {
  if (!text) return new Set();
  const normalized = text
    .toLowerCase()
    .replace(/e-commerce/g, "ecommerce")
    .replace(/optimisation/g, "optimization")
    .replace(/websites/g, "website")
    .replace(/[^a-z0-9]+/g, " ");
  const tokens = new Set<string>();
  for (const word of normalized.split(/\s+/)) {
    if (word.length >= 2 && !SERVICE_STOP_WORDS.has(word)) {
      tokens.add(word);
    }
  }
  return tokens;
}

/**
 * Dynamically matches case studies (clients) for a service card by checking:
 * 1. Exact service ID or normalized name match on the service or any child sub-service
 * 2. Clients linked via `trustedBrands` on the service or any child sub-service
 * 3. Domain-keyword overlap between the service/sub-services and `client.services[].label`
 */
export function matchClientsForServiceCard(
  service: Partial<ServiceItemData>,
  childServices: Partial<ServiceItemData>[],
  allClients: CaseStudyClient[]
): CaseStudyClient[] {
  const targets = [service, ...childServices];
  const matched = new Map<string, CaseStudyClient>();

  // 1. Exact ID or normalized name match
  for (const cl of allClients) {
    if (!cl.slug) continue;
    const isExact = targets.some((t) =>
      clientMatchesService(cl, t.id, t.servicesName)
    );
    if (isExact) {
      matched.set(cl.id, cl);
    }
  }

  // 2. Trusted brands linked on the service or its sub-services
  for (const t of targets) {
    for (const brand of t.trustedBrands ?? []) {
      const bVal = brand?.value?.trim();
      const bLabel = brand?.label?.trim().toLowerCase();
      if (!bVal && !bLabel) continue;
      const found = allClients.find(
        (c) =>
          (bVal && c.id === bVal) ||
          (bLabel && c.projectName?.trim().toLowerCase() === bLabel)
      );
      if (found?.slug) {
        matched.set(found.id, found);
      }
    }
  }

  // 3. Domain keyword overlap (e.g. SEO/GEO/ASO, Content, Video, Creative, Website, Ecommerce, Technology, CRM/Automation)
  const serviceTokens = new Set<string>();
  for (const t of targets) {
    extractServiceTokens(t.servicesName).forEach((tok) => serviceTokens.add(tok));
    for (const cap of t.capabilities ?? []) {
      extractServiceTokens(cap?.label).forEach((tok) => serviceTokens.add(tok));
    }
  }

  if (serviceTokens.size > 0) {
    for (const cl of allClients) {
      if (!cl.slug || matched.has(cl.id)) continue;
      const hasOverlap = cl.services?.some((cs) => {
        const csTokens = extractServiceTokens(cs.label);
        for (const tok of csTokens) {
          if (serviceTokens.has(tok)) return true;
        }
        return false;
      });
      if (hasOverlap) {
        matched.set(cl.id, cl);
      }
    }
  }

  return Array.from(matched.values());
}

type ServiceIdentityRef = {
  id?: string | null;
  servicesName?: string | null;
};

export function resolveMatchedClients(
  directWork: CaseStudyClient[] | null | undefined,
  allClients: CaseStudyClient[],
  service: ServiceIdentityRef | null,
  childServices: ServiceIdentityRef[] = []
): CaseStudyClient[] {
  const map = new Map<string, CaseStudyClient>();

  (directWork ?? []).forEach((c) => {
    if (c.id && c.slug) map.set(c.id, c);
  });

  if (service) {
    allClients.forEach((client) => {
      if (!client.slug) return;
      if (clientMatchesService(client, service.id, service.servicesName)) {
        map.set(client.id, client);
        return;
      }
      if (
        childServices.some((sub) =>
          clientMatchesService(client, sub.id, sub.servicesName)
        )
      ) {
        map.set(client.id, client);
      }
    });
  }

  return Array.from(map.values());
}

export function resolveMatchedExperts(
  directExperts: BackendTeamMember[] | null | undefined,
  allMembers: BackendTeamMember[],
  refs: { value?: string | null; label?: string | null }[] | null | undefined
): BackendTeamMember[] {
  const direct = directExperts ?? [];
  if (direct.length > 0) return direct;

  if (!refs || refs.length === 0) return [];
  return refs
    .map((ref) =>
      allMembers.find(
        (m) =>
          (ref.value && m.id === ref.value) ||
          (ref.label &&
            m.memberName?.toLowerCase() === ref.label.trim().toLowerCase())
      )
    )
    .filter((m): m is BackendTeamMember => Boolean(m));
}

export function splitTwoLineServiceTitle(
  service: Pick<
    ServiceItemData,
    "servicesName" | "servicesHeading" | "servicesHeading1" | "servicesHeading2"
  >,
  fallbackLine2: string
): { line1: string; line2: string } {
  const h1 = service.servicesHeading1?.trim();
  const h2 = service.servicesHeading2?.trim();
  if (h1 && h2) {
    return { line1: h1, line2: h2 };
  }

  const rawHeading = service.servicesHeading?.trim();
  if (rawHeading) {
    const newlineParts = rawHeading
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (newlineParts.length >= 2) {
      return {
        line1: newlineParts[0],
        line2: newlineParts.slice(1).join(" "),
      };
    }

    const commaIdx = rawHeading.indexOf(",");
    if (commaIdx > 6 && commaIdx < rawHeading.length - 4) {
      return {
        line1: rawHeading.slice(0, commaIdx + 1).trim(),
        line2: rawHeading.slice(commaIdx + 1).trim(),
      };
    }
  }

  return {
    line1: h1 || service.servicesName?.trim() || "",
    line2: h2 || fallbackLine2,
  };
}
