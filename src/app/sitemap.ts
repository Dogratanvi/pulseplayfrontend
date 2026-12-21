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

  const dynamicData = await fetchSeoGraphQL<{
    getAllClientsWeb?: { slug?: string | null }[] | null;
    getAllServices?: {
      slug?: string | null;
      status?: boolean | null;
      parentCategory?: { slug?: string | null } | null;
    }[] | null;
    getAllPublishedBlog?: { slug?: string | null }[] | null;
    getAllActiveProduct?: { slug?: string | null }[] | null;
    getAllAiServicesWeb?: { slug?: string | null }[] | null;
    getAllActiveTeamMember?: { slug?: string | null }[] | null;
  }>(`
    query SitemapSlugs {
      getAllClientsWeb { slug }
      getAllServices { slug status parentCategory { slug } }
      getAllPublishedBlog { slug }
      getAllActiveProduct { slug }
      getAllAiServicesWeb { slug }
      getAllActiveTeamMember { slug }
    }
  `);

  if (dynamicData) {
    for (const c of dynamicData.getAllClientsWeb ?? []) {
      if (c.slug) {
        entries.push({
          url: `${SITE_URL}/case-studies/${c.slug}`,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }

    for (const s of dynamicData.getAllServices ?? []) {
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

    for (const b of dynamicData.getAllPublishedBlog ?? []) {
      if (b.slug) {
        entries.push({
          url: `${SITE_URL}/blogs/${b.slug}`,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }

    for (const p of dynamicData.getAllActiveProduct ?? []) {
      if (p.slug) {
        entries.push({
          url: `${SITE_URL}/products/${p.slug}`,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }

    for (const a of dynamicData.getAllAiServicesWeb ?? []) {
      if (a.slug) {
        entries.push({
          url: `${SITE_URL}/ai/${a.slug}`,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }

    for (const t of dynamicData.getAllActiveTeamMember ?? []) {
      if (t.slug) {
        entries.push({
          url: `${SITE_URL}/team/${t.slug}`,
          changeFrequency: "monthly",
          priority: 0.6,
        });
      }
    }
  }

  return entries;
}

