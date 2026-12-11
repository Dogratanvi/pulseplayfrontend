import type {
  BackendTeamMember,
  CaseStudyClient,
  ServiceItemData,
} from "@/apollo/queries";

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
