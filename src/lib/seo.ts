import type { Metadata } from "next";
import { buildCdnUrl, stripHtml } from "@/lib/media";

export const SITE_URL = "https://pulseplaydigital.com";
export const SITE_NAME = "PulsePlay Digital";
export const TWITTER_HANDLE = "@PulsePlayD";
export const DEFAULT_OG_IMAGE =
  "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/PulsePlay_Website_Sharing_Thumbnail-01.jpg";
export const DEFAULT_TITLE =
  "PulsePlay Digital | Full-Stack Performance Marketing, Creative & Tech Agency";
export const DEFAULT_DESCRIPTION =
  "PulsePlay Digital helps brands, businesses, and enterprises build digital capital through strategy, creative branding, performance marketing, and technology solutions.";

export interface BackendSeoFields {
  metaTitle?: string | null;
  metaDescription?: string | null;
  keyword?: (string | null)[] | string | null;
}

export async function fetchSeoGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T | null> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_URL;
  if (!endpoint) return null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 300 },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json?.data ?? null;
  } catch {
    return null;
  }
}

function normalizeKeywords(
  keyword?: (string | null)[] | string | null
): string[] | undefined {
  if (!keyword) return undefined;
  if (Array.isArray(keyword)) {
    const list = keyword
      .map((k) => k?.trim())
      .filter((k): k is string => Boolean(k));
    return list.length > 0 ? list : undefined;
  }
  const split = keyword
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  return split.length > 0 ? split : undefined;
}

export function buildSeoMetadata({
  seo,
  fallbackTitle,
  fallbackDescription,
  canonical,
  previewImg,
  type = "website",
}: {
  seo?: BackendSeoFields | null;
  fallbackTitle?: string;
  fallbackDescription?: string;
  canonical?: string;
  previewImg?: string | null;
  type?: "website" | "article";
}): Metadata {
  const title = seo?.metaTitle?.trim() || fallbackTitle?.trim() || DEFAULT_TITLE;
  const rawDesc =
    seo?.metaDescription?.trim() ||
    fallbackDescription?.trim() ||
    DEFAULT_DESCRIPTION;
  const description = stripHtml(rawDesc) || DEFAULT_DESCRIPTION;
  const keywords = normalizeKeywords(seo?.keyword);

  const canonicalPath = canonical
    ? canonical.startsWith("/")
      ? canonical
      : `/${canonical}`
    : "/";
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;

  const resolvedImage = previewImg?.trim()
    ? buildCdnUrl(previewImg.trim())
    : DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      siteName: SITE_NAME,
      type,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title,
      description,
      images: [resolvedImage],
    },
  };
}

const SEO_PAGES_QUERY = `
  query SeoPages($name: String) {
    seoPages(name: $name) {
      seo {
        metaTitle
        metaDescription
        keyword
      }
    }
  }
`;

export async function getPageSeoMetadata(
  pageName: string,
  options: {
    canonical: string;
    fallbackTitle?: string;
    fallbackDescription?: string;
    previewImg?: string | null;
  }
): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    seoPages?: { seo?: BackendSeoFields | null } | null;
  }>(SEO_PAGES_QUERY, { name: pageName });

  return buildSeoMetadata({
    seo: data?.seoPages?.seo,
    fallbackTitle: options.fallbackTitle,
    fallbackDescription: options.fallbackDescription,
    canonical: options.canonical,
    previewImg: options.previewImg,
  });
}

export async function getCaseStudySeoMetadata(slug: string): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getSingleClientsBySlug?: {
      projectName?: string | null;
      landingDescription?: string | null;
      projectLogo?: string | null;
      sliderImage?: string | null;
      seo?: BackendSeoFields | null;
    } | null;
  }>(
    `query GetCaseStudySeo($slug: String) {
      getSingleClientsBySlug(slug: $slug) {
        projectName
        landingDescription
        projectLogo
        sliderImage
        seo {
          metaTitle
          metaDescription
          keyword
        }
      }
    }`,
    { slug }
  );

  const item = data?.getSingleClientsBySlug;
  return buildSeoMetadata({
    seo: item?.seo,
    fallbackTitle: item?.projectName
      ? `${item.projectName} Case Study | ${SITE_NAME}`
      : `Case Study | ${SITE_NAME}`,
    fallbackDescription: item?.landingDescription || undefined,
    canonical: `/case-studies/${slug}`,
    previewImg: item?.sliderImage || item?.projectLogo || undefined,
  });
}

export async function getServiceSeoMetadata(
  slug: string,
  canonical: string
): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getServicesBySlug?: {
      servicesName?: string | null;
      heroDescription?: string | null;
      servicesHeading?: string | null;
      servicesCover?: string | null;
      servicesAvatar?: string | null;
      seo?: BackendSeoFields | null;
    } | null;
  }>(
    `query GetServiceSeo($slug: String!) {
      getServicesBySlug(slug: $slug) {
        servicesName
        heroDescription
        servicesHeading
        servicesCover
        servicesAvatar
        seo {
          metaTitle
          metaDescription
          keyword
        }
      }
    }`,
    { slug }
  );

  const item = data?.getServicesBySlug;
  return buildSeoMetadata({
    seo: item?.seo,
    fallbackTitle: item?.servicesName
      ? `${item.servicesName} | ${SITE_NAME}`
      : `Services | ${SITE_NAME}`,
    fallbackDescription:
      item?.heroDescription || item?.servicesHeading || undefined,
    canonical,
    previewImg: item?.servicesCover || item?.servicesAvatar || undefined,
  });
}

export async function getBlogSeoMetadata(slug: string): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getSingleBlogSlug?: {
      blogTitle?: string | null;
      blogSubTitle?: string | null;
      blogAvatar?: string | null;
      seo?: BackendSeoFields | null;
    } | null;
  }>(
    `query GetBlogSeo($slug: String) {
      getSingleBlogSlug(slug: $slug) {
        blogTitle
        blogSubTitle
        blogAvatar
        seo {
          metaTitle
          metaDescription
          keyword
        }
      }
    }`,
    { slug }
  );

  const item = data?.getSingleBlogSlug;
  return buildSeoMetadata({
    seo: item?.seo,
    fallbackTitle: item?.blogTitle
      ? `${item.blogTitle} | ${SITE_NAME}`
      : `Blog | ${SITE_NAME}`,
    fallbackDescription: item?.blogSubTitle || undefined,
    canonical: `/blogs/${slug}`,
    previewImg: item?.blogAvatar || undefined,
    type: "article",
  });
}

export async function getProductSeoMetadata(slug: string): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getProductBySlug?: {
      name?: string | null;
      tagline?: string | null;
      description?: string | null;
      heroImage?: string | null;
      seo?: BackendSeoFields | null;
    } | null;
  }>(
    `query GetProductSeo($slug: String!) {
      getProductBySlug(slug: $slug) {
        name
        tagline
        description
        heroImage
        seo {
          metaTitle
          metaDescription
          keyword
        }
      }
    }`,
    { slug }
  );

  const item = data?.getProductBySlug;
  return buildSeoMetadata({
    seo: item?.seo,
    fallbackTitle: item?.name
      ? `${item.name} | ${SITE_NAME}`
      : `Products | ${SITE_NAME}`,
    fallbackDescription: item?.tagline || item?.description || undefined,
    canonical: `/products/${slug}`,
    previewImg: item?.heroImage || undefined,
  });
}

export async function getAiServiceSeoMetadata(slug: string): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getSingleAiService?: {
      title?: string | null;
      description?: string | null;
      image?: string | null;
      seo?: BackendSeoFields | null;
    } | null;
  }>(
    `query GetAiServiceSeo($slug: String) {
      getSingleAiService(slug: $slug) {
        title
        description
        image
        seo {
          metaTitle
          metaDescription
          keyword
        }
      }
    }`,
    { slug }
  );

  const item = data?.getSingleAiService;
  return buildSeoMetadata({
    seo: item?.seo,
    fallbackTitle: item?.title
      ? `${item.title} | ${SITE_NAME}`
      : `AI Solutions | ${SITE_NAME}`,
    fallbackDescription: item?.description || undefined,
    canonical: `/ai/${slug}`,
    previewImg: item?.image || undefined,
  });
}

export async function getEventSeoMetadata(slug: string): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getSingleEvent?: {
      title?: string | null;
      description?: string | null;
      coverImage?: string | null;
      seo?: BackendSeoFields | null;
    } | null;
  }>(
    `query GetEventSeo($slug: String) {
      getSingleEvent(slug: $slug) {
        title
        description
        coverImage
        seo {
          metaTitle
          metaDescription
          keyword
        }
      }
    }`,
    { slug }
  );

  const item = data?.getSingleEvent;
  return buildSeoMetadata({
    seo: item?.seo,
    fallbackTitle: item?.title
      ? `${item.title} | ${SITE_NAME}`
      : `Events | ${SITE_NAME}`,
    fallbackDescription: item?.description || undefined,
    canonical: `/events/${slug}`,
    previewImg: item?.coverImage || undefined,
  });
}

export async function getTeamMemberSeoMetadata(
  slug: string,
  canonical: string
): Promise<Metadata> {
  const data = await fetchSeoGraphQL<{
    getAllActiveTeamMember?: {
      slug?: string | null;
      memberName?: string | null;
      memberDesignation?: string | null;
      shortDescription?: string | null;
      memberAvatar?: string | null;
    }[] | null;
  }>(
    `query GetTeamSeo {
      getAllActiveTeamMember {
        slug
        memberName
        memberDesignation
        shortDescription
        memberAvatar
      }
    }`
  );

  const member = (data?.getAllActiveTeamMember ?? []).find(
    (m) => m.slug === slug
  );
  return buildSeoMetadata({
    fallbackTitle: member?.memberName
      ? `${member.memberName}${member.memberDesignation ? ` — ${member.memberDesignation}` : ""} | ${SITE_NAME}`
      : `Team Member | ${SITE_NAME}`,
    fallbackDescription: member?.shortDescription || undefined,
    canonical,
    previewImg: member?.memberAvatar || undefined,
  });
}

