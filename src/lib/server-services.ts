import { fetchSeoGraphQL } from "@/lib/seo";
import {
  ALL_SERVICES,
  SERVICE_BY_SLUG,
  type GetAllServicesData,
  type GetServiceBySlugData,
  type ServiceItemData,
} from "@/apollo/queries";

const ALL_SERVICES_STR = ALL_SERVICES.loc?.source.body ?? "";
const SERVICE_BY_SLUG_STR = SERVICE_BY_SLUG.loc?.source.body ?? "";

export async function fetchAllServicesServer(): Promise<ServiceItemData[]> {
  "use cache";
  if (!ALL_SERVICES_STR) return [];
  const data = await fetchSeoGraphQL<GetAllServicesData>(ALL_SERVICES_STR);
  return data?.getAllServices ?? [];
}

export async function fetchServiceBySlugServer(
  slug: string
): Promise<ServiceItemData | null> {
  "use cache";
  if (!SERVICE_BY_SLUG_STR || !slug) return null;
  const data = await fetchSeoGraphQL<GetServiceBySlugData>(SERVICE_BY_SLUG_STR, {
    slug,
  });
  return data?.getServicesBySlug ?? null;
}

