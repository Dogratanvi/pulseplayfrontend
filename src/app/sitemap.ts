import type { MetadataRoute } from "next";
import { GEO_SERVICES } from "@/lib/geoLocations";
import { fetchSeoGraphQL, SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about-us",
    "/about/line-of-business",
    "/services",
    "/case-studies",
    "/blogs",
    "/products",
    "/ai",
    "/events",
    "/team",
    "/testimonials",
    "/careers",
    "/podcast",
    "/contact",
    "/privacy",
    "/sitemap",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const svc of GEO_SERVICES) {
    const rootSlug = svc.slugPrefix.replace(/-in$/, "");
    entries.push({
      url: `${SITE_URL}/${rootSlug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  const [
    clientsData,
    servicesData,
    blogsData,
    productsData,
    aiServicesData,
    teamData,
  ] = await Promise.all([
    fetchSeoGraphQL<{
      getAllClientsWeb?: { slug?: string | null }[] | null;
    }>(`query SitemapClients { getAllClientsWeb { slug } }`),
    fetchSeoGraphQL<{
      getAllServices?: {
        slug?: string | null;
        status?: boolean | null;
        parentCategory?: { slug?: string | null } | null;
      }[] | null;
    }>(
      `query SitemapServices { getAllServices { slug status parentCategory { slug } } }`
    ),
    fetchSeoGraphQL<{
      getAllPublishedBlog?: { slug?: string | null }[] | null;
    }>(`query SitemapBlogs { getAllPublishedBlog { slug } }`),
    fetchSeoGraphQL<{
      getAllActiveProduct?: { slug?: string | null }[] | null;
    }>(`query SitemapProducts { getAllActiveProduct { slug } }`),
    fetchSeoGraphQL<{
      getAllAiServicesWeb?: { slug?: string | null }[] | null;
    }>(`query SitemapAiServices { getAllAiServicesWeb { slug } }`),
    fetchSeoGraphQL<{
      getAllActiveTeamMember?: { slug?: string | null }[] | null;
    }>(`query SitemapTeam { getAllActiveTeamMember { slug } }`),
  ]);

  for (const c of clientsData?.getAllClientsWeb ?? []) {
    if (c.slug) {
      entries.push({
        url: `${SITE_URL}/case-studies/${c.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const s of servicesData?.getAllServices ?? []) {
    if (!s.slug || s.status === false) continue;
    const path = s.parentCategory?.slug
      ? `/services/${s.parentCategory.slug}/${s.slug}`
      : `/services/${s.slug}`;
    entries.push({
      url: `${SITE_URL}${path}`,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const b of blogsData?.getAllPublishedBlog ?? []) {
    if (b.slug) {
      entries.push({
        url: `${SITE_URL}/blogs/${b.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const p of productsData?.getAllActiveProduct ?? []) {
    if (p.slug) {
      entries.push({
        url: `${SITE_URL}/products/${p.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const a of aiServicesData?.getAllAiServicesWeb ?? []) {
    if (a.slug) {
      entries.push({
        url: `${SITE_URL}/ai/${a.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const t of teamData?.getAllActiveTeamMember ?? []) {
    if (t.slug) {
      entries.push({
        url: `${SITE_URL}/team/${t.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}

