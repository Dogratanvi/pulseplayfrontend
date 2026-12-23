import { buildCdnUrl } from "@/lib/media";
import { sortMainServices, sortSubServices } from "@/lib/services";
import type {
  AiServiceItemData,
  ProductItemData,
  ServiceItemData,
} from "@/apollo/queries";

export type NavMenuKey = "ai" | "services" | "products" | "customers" | "about" | "resources";

export interface TopNavItem {
  key: NavMenuKey;
  label: string;
  href: string;
  isDirectLink?: boolean;
}

export const TOP_NAV_ITEMS: TopNavItem[] = [
  { key: "ai", label: "AI", href: "/ai" },
  { key: "services", label: "Services", href: "/services" },
  { key: "products", label: "Products", href: "/products" },
  { key: "customers", label: "Customers", href: "/case-studies", isDirectLink: true },
  { key: "about", label: "About Us", href: "/about" },
  { key: "resources", label: "Resources", href: "/blogs" },
];

export interface SimpleMenuItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export const AI_MENU_ITEMS: SimpleMenuItem[] = [
  { label: "AI Agents & Copilots", href: "/ai" },
  { label: "Business Process Automation", href: "/ai" },
  { label: "AI Chatbots & Virtual Assistants", href: "/ai" },
  { label: "Workflow Automation", href: "/ai" },
  { label: "RAG & Knowledge Assistants", href: "/ai" },
  { label: "AI Integrations & API Automation", href: "/ai" },
];

export interface ProductMenuItem {
  title: string;
  subtitle: string;
  href: string;
  image?: string;
  tag?: string;
  matchKeys: string[];
}

export const PRODUCT_MENU_ITEMS: ProductMenuItem[] = [
  {
    title: "Thrico - Thriving Communities",
    subtitle: "Gamified Community Infrastructure",
    href: "/products",
    matchKeys: ["thrico"],
  },
  {
    title: "Event Management Software",
    subtitle: "Portals for running events",
    href: "/products",
    matchKeys: ["event", "event tech pulse", "event management", "event pulse"],
  },
  {
    title: "University Softwares",
    subtitle: "Software for universities",
    href: "/products",
    matchKeys: ["university"],
  },
  {
    title: "Knowledge Management Portal",
    subtitle: "Find what your organisation knows",
    href: "/products",
    matchKeys: ["knowledge management", "knowledge"],
  },
  {
    title: "AI Chat Bot",
    subtitle: "A conversational assistant",
    href: "/products",
    matchKeys: ["ai chat", "chatbot", "ai agents"],
  },
];

export const ABOUT_MENU_ITEMS: SimpleMenuItem[] = [
  { label: "Overview", href: "/about" },
  { label: "Lines of Business", href: "/about/line-of-business" },
  { label: "Team", href: "/team" },
  { label: "Advisors", href: "/about-us/advisors" },
  { label: "Career", href: "/careers" },
];

export const RESOURCE_MENU_ITEMS: SimpleMenuItem[] = [
  { label: "Blog", href: "/blogs" },
  { label: "Podcast", href: "/podcast" },
  { label: "Events", href: "/events" },
  { label: "Testimonials", href: "/testimonials" },
];

export interface ServiceMenuConfig {
  label: string;
  href: string;
  matchKeys: string[];
}

export const SERVICE_MENU_ITEMS: ServiceMenuConfig[] = [
  {
    label: "AI Services",
    href: "/#ai-capability",
    matchKeys: ["ai services", "artificial intelligence", "ai"],
  },
  {
    label: "Strategy & Data",
    href: "/services",
    matchKeys: ["strategy and data", "strategy data"],
  },
  {
    label: "SEO AEO GEO",
    href: "/services",
    matchKeys: ["seo aeo geo", "seo / aeo / geo", "search engine optimization", "seo"],
  },
  {
    label: "Social Media Marketing",
    href: "/services",
    matchKeys: ["social media marketing", "social media"],
  },
  {
    label: "Creative & Branding",
    href: "/services",
    matchKeys: ["creative and branding", "creative branding"],
  },
  {
    label: "Performance Marketing",
    href: "/services",
    matchKeys: ["performance marketing"],
  },
  {
    label: "Content Marketing",
    href: "/services",
    matchKeys: ["content marketing"],
  },
  {
    label: "AI / Video Production",
    href: "/services",
    matchKeys: ["ai video production", "video production"],
  },
  {
    label: "Website Design & Development",
    href: "/services",
    matchKeys: ["website design and development", "website design development"],
  },
  {
    label: "Technology, CRM & MarTech",
    href: "/services",
    matchKeys: ["technology crm and martech", "technology crm martech", "martech"],
  },
];

export interface ServiceSubItem {
  label: string;
  href: string;
}

export interface ServiceCategoryGroup {
  id: string;
  title: string;
  href: string;
  items: ServiceSubItem[];
}

export const SERVICE_MENU_CATEGORIES: ServiceCategoryGroup[] = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    href: "/services",
    items: [
      { label: "SEO Services", href: "/services" },
      { label: "SEO Audit", href: "/services" },
      { label: "GEO / AI SEO", href: "/services" },
      { label: "LLM Optimization", href: "/services" },
      { label: "E-commerce SEO", href: "/services" },
      { label: "ASO Services", href: "/services" },
      { label: "Technical SEO", href: "/services" },
      { label: "Local SEO", href: "/services" },
      { label: "Link Building", href: "/services" },
      { label: "Digital PR", href: "/services" },
      { label: "Enterprise SEO", href: "/services" },
    ],
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    href: "/services",
    items: [
      { label: "Content Writing Services", href: "/services" },
      { label: "Content Marketing Services", href: "/services" },
      { label: "Guest Posting", href: "/services" },
      { label: "SEO Copywriting", href: "/services" },
    ],
  },
  {
    id: "creative-branding",
    title: "Creative & Branding",
    href: "/services",
    items: [
      { label: "UI/UX", href: "/services" },
      { label: "Brand Book", href: "/services" },
      { label: "Pitch Decks", href: "/services" },
      { label: "Logo Designs", href: "/services" },
      { label: "Product Packaging Design", href: "/services" },
    ],
  },
  {
    id: "ai-video-production",
    title: "AI / Video Production",
    href: "/services",
    items: [
      { label: "AI Brand Films", href: "/services" },
      { label: "Corporate Films", href: "/services" },
      { label: "Brand Stories", href: "/services" },
      { label: "Product Advertisements", href: "/services" },
      { label: "Youtube Marketing", href: "/services" },
      { label: "Employee Engagement Videos", href: "/services" },
      { label: "Training & Tutorial Videos", href: "/services" },
      { label: "Company Credentials Package", href: "/services" },
      { label: "Dubbing and Voice Overs", href: "/services" },
      { label: "Micro Dramas", href: "/services" },
    ],
  },
  {
    id: "website-design-dev",
    title: "Website Design & Development",
    href: "/services",
    items: [
      { label: "Shopify", href: "/services" },
      { label: "Wordpress", href: "/services" },
      { label: "WooCommerce", href: "/services" },
      { label: "BigCommerce", href: "/services" },
      { label: "Wix", href: "/services" },
      { label: "Webflow", href: "/services" },
      { label: "React", href: "/services" },
      { label: "PHP Laravel", href: "/services" },
      { label: "Headless CMS", href: "/services" },
    ],
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    href: "/services",
    items: [
      { label: "Social Media Retainer", href: "/services" },
      { label: "Social Content Creation", href: "/services" },
      { label: "Community Management", href: "/services" },
      { label: "Influencer Marketing", href: "/services" },
      { label: "Analytics & Reporting", href: "/services" },
    ],
  },
  {
    id: "strategy-data",
    title: "Strategy & Data",
    href: "/services",
    items: [
      { label: "Community As A Service", href: "/services" },
      { label: "Data Analytics", href: "/services" },
    ],
  },
  {
    id: "technology-crm-martech",
    title: "Technology, CRM & MarTech",
    href: "/services",
    items: [
      { label: "Fractional CMO", href: "/services" },
      { label: "Bespoke Software Development", href: "/services" },
      { label: "Mobile App Development", href: "/services" },
      { label: "MarTech Implementation", href: "/services" },
      { label: "CRM Implementation", href: "/services" },
    ],
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    href: "/services",
    items: [
      { label: "Chat GPT Ads", href: "/services" },
      { label: "Google Ads", href: "/services" },
      { label: "Youtube Ads", href: "/services" },
      { label: "Meta Ads", href: "/services" },
      { label: "LinkedIn Ads", href: "/services" },
      { label: "Reddit Ads", href: "/services" },
      { label: "Pinterest Ads", href: "/services" },
    ],
  },
];

function normalizeText(value?: string | null): string {
  return (value ?? "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function findMatchingService(
  services: ServiceItemData[],
  targetLabel: string
): ServiceItemData | undefined {
  const targetNorm = normalizeText(targetLabel);
  if (!targetNorm) return undefined;

  return (
    services.find((s) => normalizeText(s.servicesName) === targetNorm) ??
    services.find((s) => normalizeText(s.slug) === targetNorm) ??
    services.find((s) => {
      const nameNorm = normalizeText(s.servicesName);
      return (
        Boolean(nameNorm) &&
        (nameNorm.includes(targetNorm) || targetNorm.includes(nameNorm))
      );
    })
  );
}

function sortByOrder<T extends { sort?: string | number | null }>(
  items: T[]
): T[] {
  return [...items].sort((a, b) => {
    const aNum = Number(a.sort);
    const bNum = Number(b.sort);
    const aValid = a.sort !== null && a.sort !== undefined && !Number.isNaN(aNum);
    const bValid = b.sort !== null && b.sort !== undefined && !Number.isNaN(bNum);
    if (aValid && bValid) return aNum - bNum;
    if (aValid) return -1;
    if (bValid) return 1;
    return 0;
  });
}

export function resolveAiMenuItems(
  apiAiServices: AiServiceItemData[] = []
): SimpleMenuItem[] {
  const active = sortByOrder(
    apiAiServices.filter(
      (item) =>
        item.status !== false &&
        item.slug &&
        (item.badge?.trim() || item.title?.trim())
    )
  );

  return active.map((item) => ({
    label: item.badge?.trim() || item.title.trim(),
    href: `/ai/${item.slug}`,
    description:
      item.shortDescription?.trim() ||
      item.heroDescription?.trim() ||
      undefined,
  }));
}

export function resolveServiceCategories(
  apiServices: ServiceItemData[] = []
): ServiceCategoryGroup[] {
  const activeServices = sortByOrder(
    apiServices.filter(
      (s) => s.status !== false && s.slug && s.servicesName?.trim()
    )
  );
  if (activeServices.length === 0) return [];

  const mains = sortMainServices(
    activeServices.filter((s) => !s.parentCategory?.id)
  );
  if (mains.length === 0) return [];

  return mains.map((parent) => {
    const children = sortSubServices(
      activeServices.filter((s) => s.parentCategory?.id === parent.id),
      parent
    );
    return {
      id: parent.slug || parent.id,
      title: parent.servicesName!.trim(),
      href: `/services/${parent.slug}`,
      items: children.map((child) => ({
        label: child.servicesName!.trim(),
        href: `/services/${parent.slug}/${child.slug}`,
      })),
    };
  });
}

export function resolveServiceMenuItems(
  apiServices: ServiceItemData[] = []
): SimpleMenuItem[] {
  const activeServices = sortByOrder(
    apiServices.filter(
      (s) => s.status !== false && s.slug && s.servicesName?.trim()
    )
  );
  const mains = sortMainServices(
    activeServices.filter((s) => !s.parentCategory?.id)
  );

  return mains.map((s) => ({
    label: s.servicesName!.trim(),
    href: `/services/${s.slug}`,
  }));
}

export function resolveProductMenuItems(
  apiProducts: ProductItemData[] = []
): ProductMenuItem[] {
  const activeProducts = sortByOrder(
    apiProducts.filter(
      (p) => p.status !== false && p.slug && p.productName?.trim()
    )
  );
  if (activeProducts.length === 0) return [];

  return activeProducts.map((p) => {
    const rawSub =
      p.builtFor?.trim() ||
      p.para?.trim() ||
      p.platform?.trim() ||
      "Explore product";
    const rawImg =
      p.image?.dashBoard?.trim() ||
      p.image?.laptop?.trim() ||
      p.image?.mobile?.trim() ||
      "";
    const firstTag =
      (p.tags ?? []).find((t) => t?.trim())?.trim() ||
      p.platform?.trim() ||
      undefined;

    return {
      title: p.productName!.trim(),
      subtitle: rawSub.replace(/<[^>]*>/g, "").trim(),
      href: `/products/${p.slug}`,
      image: rawImg ? buildCdnUrl(rawImg) : undefined,
      tag: firstTag,
      matchKeys: [normalizeText(p.productName)],
    };
  });
}
