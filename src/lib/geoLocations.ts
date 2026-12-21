export interface GeoLocationConfig {
  slug: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  aliases: string[];
  officeNote: string;
  localContext: string;
  industriesHighlight: string;
}

export interface GeoServiceCapability {
  title: string;
  description: string;
}

export interface GeoServiceConfig {
  slug: string;
  slugPrefix: string;
  shortName: string;
  titlePrefix: string;
  badge: string;
  coreServiceHref: string;
  apiMatchPattern: RegExp;
  heroSummary: (city: string, region: string) => string;
  stats: { value: string; label: string }[];
  capabilities: GeoServiceCapability[];
  whyChoose: (city: string, officeNote: string) => {
    title: string;
    description: string;
  }[];
  faqs: (city: string) => { question: string; answer: string }[];
}

export const GEO_LOCATIONS: GeoLocationConfig[] = [
  {
    slug: "delhi",
    name: "Delhi",
    region: "Delhi NCR",
    country: "India",
    lat: 28.6139,
    lng: 77.209,
    aliases: [
      "delhi",
      "new delhi",
      "ncr",
      "gurugram",
      "gurgaon",
      "noida",
      "faridabad",
      "ghaziabad",
    ],
    officeNote:
      "Serving enterprise, D2C, and high-growth startups across Delhi, Gurugram, and Noida with dedicated strategists and rapid execution.",
    localContext:
      "From fast-scaling D2C brands in South Delhi to SaaS and enterprise teams across Gurugram and Noida, we help Delhi NCR businesses stand out in hyper-competitive digital markets.",
    industriesHighlight: "SaaS, D2C, FinTech, Real Estate, Healthcare & Enterprise",
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    region: "Chandigarh Tricity",
    country: "India",
    lat: 30.7333,
    lng: 76.7794,
    aliases: [
      "chandigarh",
      "mohali",
      "panchkula",
      "zirakpur",
      "tricity",
      "punjab",
      "haryana",
    ],
    officeNote:
      "Close proximity from our Himalayan HQ in Dharamshala enables seamless in-person workshops and fast collaboration across Chandigarh, Mohali, and Panchkula.",
    localContext:
      "Supporting IT parks in Mohali, retail & hospitality leaders in Chandigarh, and emerging startups across the Tricity with AI-first digital growth.",
    industriesHighlight: "IT & ITES, Education, Hospitality, Healthcare & Startups",
  },
  {
    slug: "pune",
    name: "Pune",
    region: "Maharashtra",
    country: "India",
    lat: 18.5204,
    lng: 73.8567,
    aliases: ["pune", "pimpri", "chinchwad", "mumbai", "maharashtra", "hinjewadi"],
    officeNote:
      "Backed by our Pune office at 9 Yugm Advent, Lulla Nagar (Pune 411040) — Tel: +91 98346 62720 for direct local collaboration.",
    localContext:
      "With an on-ground presence in Pune, we partner with B2B SaaS, manufacturing, automotive, EdTech, and consumer brands across Pune and Maharashtra.",
    industriesHighlight: "B2B SaaS, Manufacturing, EdTech, Automotive & D2C",
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "Dharamshala & Himachal Pradesh",
    country: "India",
    lat: 32.219,
    lng: 76.3234,
    aliases: [
      "himachal",
      "himachal pradesh",
      "dharamshala",
      "dharamsala",
      "shimla",
      "kangra",
      "manali",
      "solan",
      "baddi",
      "mandi",
    ],
    officeNote:
      "Headquartered at Sushma Cottage, Ram Nagar, Dharamshala 176215, Himachal Pradesh — Tel: +91 91751 00108.",
    localContext:
      "Born in the Himalayas, PulsePlay Digital brings global-grade AI, engineering, and marketing capabilities right from Dharamshala to businesses across Himachal Pradesh and beyond.",
    industriesHighlight: "Hospitality, Tourism, Pharma, Education & Local Brands",
  },
  {
    slug: "dubai",
    name: "Dubai",
    region: "UAE",
    country: "UAE",
    lat: 25.2048,
    lng: 55.2708,
    aliases: ["dubai", "uae", "abu dhabi", "sharjah", "united arab emirates"],
    officeNote:
      "Operated from our Dubai office at BCB2 511-SD01, Fifth Floor, Business Cluster, Building 2, Dubai CommerCity — Tel: +971 54 379 6055.",
    localContext:
      "Helping luxury, real estate, e-commerce, and enterprise organizations across Dubai and the GCC accelerate digital growth and AI adoption.",
    industriesHighlight: "Real Estate, Luxury Retail, E-Commerce, FinTech & Enterprise",
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    region: "USA",
    country: "USA",
    lat: 40.3798,
    lng: -74.5446,
    aliases: ["new jersey", "nj", "new york", "usa", "united states", "monmouth"],
    officeNote:
      "Supported by our US office at 1100 Cornwall Road, Suite 114, Monmouth Junction, NJ 08852 — Tel: +1 732 645 1250.",
    localContext:
      "Delivering enterprise AI engineering, SEO/GEO visibility, and full-funnel digital transformation for businesses in New Jersey and across North America.",
    industriesHighlight: "Healthcare, Enterprise SaaS, FinTech, Pharma & B2B",
  },
];

export const GEO_SERVICES: GeoServiceConfig[] = [
  {
    slug: "digital-marketing",
    slugPrefix: "best-digital-marketing-company-in",
    shortName: "Digital Marketing",
    titlePrefix: "Best Digital Marketing Company",
    badge: "FULL-FUNNEL DIGITAL GROWTH",
    coreServiceHref: "/services",
    apiMatchPattern: /digital|marketing|growth|performance|social|seo/i,
    heroSummary: (city, region) =>
      `Partner with PulsePlay Digital — a full-funnel digital marketing company in ${city} combining SEO, AEO/GEO, performance ads, content, social media, and AI automation to drive measurable revenue across ${region}.`,
    stats: [
      { value: "100+", label: "Brands Scaled Globally" },
      { value: "3.5x", label: "Average ROAS Growth" },
      { value: "60+", label: "Verified Case Studies" },
    ],
    capabilities: [
      {
        title: "SEO, AEO & Generative Engine Optimization (GEO)",
        description:
          "Rank across Google Search, AI Overviews, ChatGPT, and Perplexity with technical SEO, schema markup, and authority content.",
      },
      {
        title: "Performance Marketing & Paid Media",
        description:
          "ROI-focused Google Ads, Meta Ads, LinkedIn Ads, and YouTube campaigns engineered for qualified leads and lower CAC.",
      },
      {
        title: "Social Media Marketing & Community Growth",
        description:
          "Platform-native reels, brand storytelling, creator partnerships, and consistent community engagement that builds loyalty.",
      },
      {
        title: "Content Marketing & Conversion Copywriting",
        description:
          "Search-intelligent blogs, landing pages, thought leadership, and digital PR built to earn trust and convert traffic.",
      },
      {
        title: "Conversion Rate Optimization (CRO) & Analytics",
        description:
          "GA4 tracking, funnel audits, heatmaps, and A/B experiments that turn existing visitors into paying customers.",
      },
      {
        title: "AI Marketing Automation & CRM Integration",
        description:
          "Automated lead nurturing, AI chat assistants, and CRM workflows that connect marketing spend directly to pipeline.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Local Market Expertise in ${city}`,
        description: officeNote,
      },
      {
        title: "AI-First Strategy & Execution",
        description:
          "We pair human creative strategy with modern AI tools for faster testing, sharper targeting, and stronger search visibility.",
      },
      {
        title: "Transparent KPIs & Live Reporting",
        description:
          "Every campaign is tied to real business metrics — qualified leads, pipeline velocity, organic share of voice, and ROAS.",
      },
      {
        title: "Single Partner from Strategy to Scale",
        description:
          "No fragmented freelancers — our strategists, designers, engineers, and media buyers work as one integrated growth pod.",
      },
    ],
    faqs: (city) => [
      {
        question: `Why choose PulsePlay Digital as your digital marketing company in ${city}?`,
        answer: `PulsePlay Digital combines data-backed strategy, SEO/AEO/GEO, paid media, creative storytelling, and AI automation under one roof. We work closely with brands in ${city} to deliver measurable leads, revenue, and long-term organic growth.`,
      },
      {
        question: `What digital marketing services do you offer in ${city}?`,
        answer: `We offer SEO, AEO & GEO (AI Search Optimization), Performance Marketing (Google, Meta, LinkedIn & YouTube Ads), Social Media Marketing, Content Marketing, Website Design & Development, Creative Branding, Video Production, and AI Automation.`,
      },
      {
        question: `How quickly can we see results from digital marketing in ${city}?`,
        answer: `Paid media and performance campaigns typically start generating qualified leads within the first 2–4 weeks, while SEO, AEO/GEO, and organic content compound strongly over 3–6 months for sustainable, lower-cost acquisition.`,
      },
      {
        question: `Do you work with both startups and enterprise companies in ${city}?`,
        answer: `Yes. We tailor our engagement models for high-growth startups, D2C brands, B2B SaaS companies, and established enterprises in ${city} and globally.`,
      },
    ],
  },
  {
    slug: "seo-aeo-geo",
    slugPrefix: "best-seo-aeo-geo-company-in",
    shortName: "SEO / AEO / GEO",
    titlePrefix: "Best SEO, AEO & GEO Company",
    badge: "SEARCH & AI VISIBILITY",
    coreServiceHref: "/services/seo-aso-geo",
    apiMatchPattern: /\bseo\b|\baeo\b|\baso\b|\bgeo\b/i,
    heroSummary: (city, region) =>
      `Get discovered everywhere your customers search in ${city} — from Google Page 1 and Local Maps to AI answers in ChatGPT, Perplexity, and Google AI Overviews across ${region}.`,
    stats: [
      { value: "4x", label: "Organic Traffic Lift" },
      { value: "AI-Ready", label: "AEO & GEO Framework" },
      { value: "100%", label: "White-Hat Technical SEO" },
    ],
    capabilities: [
      {
        title: "Technical SEO & Core Web Vitals",
        description:
          "Site architecture, crawl optimization, structured JSON-LD schema, and speed tuning for top search performance.",
      },
      {
        title: "Answer Engine Optimization (AEO)",
        description:
          "Structure content for featured snippets, voice search, and zero-click answers so your brand becomes the direct answer.",
      },
      {
        title: "Generative Engine Optimization (GEO / AI SEO)",
        description:
          "Optimize entity authority, citations, and topical depth so LLMs like ChatGPT, Gemini, and Perplexity recommend your brand.",
      },
      {
        title: "Local SEO & Google Business Profile Growth",
        description:
          "Dominate local map packs and 'near me' searches with localized landing pages, citations, and review strategies.",
      },
      {
        title: "Digital PR & High-Authority Link Building",
        description:
          "Editorial placements, brand mentions, and quality backlinks that strengthen domain authority and AI trust signals.",
      },
      {
        title: "App Store Optimization (ASO)",
        description:
          "Boost mobile app rankings and organic installs across Google Play and the Apple App Store.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Hyper-Local & National SEO for ${city}`,
        description: officeNote,
      },
      {
        title: "Built for Both Google & AI Search",
        description:
          "Traditional SEO alone isn't enough anymore. Our SEO + AEO + GEO playbook captures clicks across search engines and LLM answers.",
      },
      {
        title: "Revenue-Focused Keyword Strategy",
        description:
          "We target high-intent commercial queries that drive pipeline and demos — not vanity traffic.",
      },
      {
        title: "Full Technical & Content Execution",
        description:
          "Our engineers and editorial team implement schema, Core Web Vitals fixes, and authority content directly.",
      },
    ],
    faqs: (city) => [
      {
        question: `What is the difference between SEO, AEO, and GEO for businesses in ${city}?`,
        answer: `SEO improves your rankings in traditional search engines like Google, AEO (Answer Engine Optimization) structures content for featured snippets and voice answers, and GEO (Generative Engine Optimization) helps AI platforms like ChatGPT, Gemini, and Perplexity cite and recommend your brand in ${city}.`,
      },
      {
        question: `How does PulsePlay Digital improve local rankings in ${city}?`,
        answer: `We combine technical SEO audits, localized landing pages, Google Business Profile optimization, structured schema markup, and high-authority local & industry backlinks tailored to ${city}.`,
      },
      {
        question: `How long does SEO, AEO & GEO take to show measurable impact?`,
        answer: `Technical fixes and local optimizations often show early movement within 30–60 days, while competitive organic and AI search authority compounds significantly over 3–6 months.`,
      },
    ],
  },
  {
    slug: "website-design-development",
    slugPrefix: "best-website-design-development-company-in",
    shortName: "Website Design & Development",
    titlePrefix: "Best Website Design & Development Company",
    badge: "WEB & E-COMMERCE ENGINEERING",
    coreServiceHref: "/services/digital-technology-and-growth-services",
    apiMatchPattern: /website|web|ecommerce|digital.*technology|development/i,
    heroSummary: (city, region) =>
      `We design and engineer fast, conversion-focused, AI-search-ready websites and e-commerce platforms for ambitious brands in ${city} and across ${region}.`,
    stats: [
      { value: "95+", label: "Lighthouse Speed Targets" },
      { value: "2.4x", label: "Higher Lead Conversions" },
      { value: "24/7", label: "Security & Maintenance" },
    ],
    capabilities: [
      {
        title: "Custom Next.js, React & Full-Stack Web Apps",
        description:
          "Blazing-fast, scalable web applications engineered with modern architecture and clean APIs.",
      },
      {
        title: "Shopify, WooCommerce & Headless E-Commerce",
        description:
          "High-converting storefronts with seamless checkout, payment gateways, and ERP/CRM integrations.",
      },
      {
        title: "UI/UX Design & Design Systems",
        description:
          "Research-led wireframes, interactive Figma prototypes, and responsive interfaces built for clarity and conversion.",
      },
      {
        title: "CMS & Headless Content Platforms",
        description:
          "Flexible WordPress, Sanity, Strapi, and custom CMS setups so your marketing team publishes effortlessly.",
      },
      {
        title: "Mobile App & PWA Development",
        description:
          "Cross-platform iOS, Android, and Progressive Web Apps engineered for smooth everyday use.",
      },
      {
        title: "Website Maintenance, Security & Optimization",
        description:
          "Ongoing uptime monitoring, security hardening, Core Web Vitals optimization, and feature updates.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Trusted Web Engineering Partner in ${city}`,
        description: officeNote,
      },
      {
        title: "SEO & AI-Discovery Built into Code",
        description:
          "Every site ships with semantic HTML, structured metadata, fast SSR/SSG rendering, and clean crawlability.",
      },
      {
        title: "Design + Engineering Under One Roof",
        description:
          "Pixel-accurate implementation straight from Figma to production without handoff friction.",
      },
      {
        title: "Post-Launch Growth & Support",
        description:
          "We stay with you after launch for analytics, CRO iterations, security updates, and scaling.",
      },
    ],
    faqs: (city) => [
      {
        question: `What types of websites do you build for clients in ${city}?`,
        answer: `We build custom corporate websites, SaaS marketing sites, Shopify & WooCommerce e-commerce stores, headless Next.js web applications, and custom portals for businesses in ${city}.`,
      },
      {
        question: `Will my new website be SEO-friendly and mobile responsive?`,
        answer: `Yes. Every website is built mobile-first with clean technical SEO, structured schema, fast loading speeds, and conversion-focused UX from day one.`,
      },
      {
        question: `Do you also provide website redesign and ongoing maintenance?`,
        answer: `Yes, we handle complete website revamps, platform migrations, speed optimization, and ongoing security & maintenance retainers.`,
      },
    ],
  },
  {
    slug: "performance-marketing",
    slugPrefix: "best-performance-marketing-agency-in",
    shortName: "Performance Marketing",
    titlePrefix: "Best Performance Marketing Agency",
    badge: "ROI-DRIVEN PAID MEDIA",
    coreServiceHref: "/services/performance-marketing",
    apiMatchPattern: /performance|paid/i,
    heroSummary: (city, region) =>
      `Scale qualified leads, sales, and ROAS in ${city} with precision-targeted Google Ads, Meta Ads, LinkedIn Ads, and conversion-engineered landing pages across ${region}.`,
    stats: [
      { value: "3.5x+", label: "Target ROAS Scaling" },
      { value: "40%", label: "Lower Cost Per Lead" },
      { value: "100%", label: "Attribution Clarity" },
    ],
    capabilities: [
      {
        title: "Google Search, Shopping & Performance Max",
        description:
          "Capture high-intent demand across Google Search, Shopping feeds, and Display with granular bid control.",
      },
      {
        title: "Meta (Instagram & Facebook) Paid Social",
        description:
          "Scroll-stopping creatives, audience segmentation, and retargeting funnels built for D2C and lead generation.",
      },
      {
        title: "LinkedIn B2B Demand Generation",
        description:
          "Account-based targeting for decision-makers, CXOs, and enterprise buyers across high-value verticals.",
      },
      {
        title: "YouTube & Video Advertising",
        description:
          "High-impact video ad campaigns that build brand recall and drive measurable conversions.",
      },
      {
        title: "Landing Page Design & CRO Testing",
        description:
          "Dedicated ad-matched landing pages and continuous split testing to maximize every ad rupee spent.",
      },
      {
        title: "Server-Side Tracking & Attribution",
        description:
          "GA4, Meta CAPI, Google Tag Manager, and CRM offline conversion tracking for accurate optimization.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Performance Specialists for ${city} Markets`,
        description: officeNote,
      },
      {
        title: "Creative + Media Buying Together",
        description:
          "Winning paid ads rely on fresh creative testing — our in-house designers and video team ship winning ad variants fast.",
      },
      {
        title: "Zero Vanity Metrics",
        description:
          "We optimize for qualified pipeline, CAC, LTV, and net revenue — not just cheap clicks.",
      },
      {
        title: "Weekly Optimization & Live Dashboards",
        description:
          "Clear visibility into spend, leads, cost per acquisition, and next-week scaling actions.",
      },
    ],
    faqs: (city) => [
      {
        question: `Which ad platforms do you manage for businesses in ${city}?`,
        answer: `We manage Google Search, Shopping, Performance Max, YouTube Ads, Meta (Instagram & Facebook) Ads, LinkedIn Ads, and emerging AI ad formats for brands in ${city}.`,
      },
      {
        question: `How do you track ROI on our ad spend?`,
        answer: `We set up end-to-end GA4, conversion APIs (CAPI), call/form tracking, and CRM attribution so you can see exactly which campaigns and creatives drive real revenue.`,
      },
    ],
  },
  {
    slug: "social-media-marketing",
    slugPrefix: "best-social-media-marketing-agency-in",
    shortName: "Social Media Marketing",
    titlePrefix: "Best Social Media Marketing Agency",
    badge: "SOCIAL & COMMUNITY GROWTH",
    coreServiceHref: "/services/social-media-marketing",
    apiMatchPattern: /social\s*media/i,
    heroSummary: (city, region) =>
      `Build an unforgettable brand presence in ${city} with strategic social media management, short-form reels, creator collaborations, and engaged communities across ${region}.`,
    stats: [
      { value: "10M+", label: "Organic & Paid Reach" },
      { value: "3x", label: "Engagement Growth" },
      { value: "360°", label: "Content to Community" },
    ],
    capabilities: [
      {
        title: "Social Media Strategy & Content Calendars",
        description:
          "Channel-specific positioning, monthly editorial calendars, and brand voice guidelines across Instagram, LinkedIn, YouTube, and X.",
      },
      {
        title: "Reels, Shorts & Video-First Storytelling",
        description:
          "Hook-driven short-form videos, founder-led content, and motion graphics designed for organic discovery.",
      },
      {
        title: "LinkedIn Executive & B2B Branding",
        description:
          "Thought-leadership content for founders and leadership teams that generates inbound B2B conversations.",
      },
      {
        title: "Influencer & Creator Partnerships",
        description:
          "End-to-end creator sourcing, campaign briefs, and ROI tracking with authentic regional and national voices.",
      },
      {
        title: "Community Management & ORM",
        description:
          "Proactive engagement, DM workflows, and reputation management that turn followers into brand advocates.",
      },
      {
        title: "Social Analytics & Trend Agility",
        description:
          "Monthly performance insights and rapid-response content tailored to cultural moments.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Culturally Tuned Social Campaigns for ${city}`,
        description: officeNote,
      },
      {
        title: "In-House Creative & Video Production",
        description:
          "No stock-template feeds — our designers, editors, and PulsePlay Films studio craft standout visual content.",
      },
      {
        title: "Consistency That Compounds",
        description:
          "Structured approval workflows and dependable publishing schedules that keep your brand top of mind.",
      },
      {
        title: "Organic + Paid Synergy",
        description:
          "Top-performing organic posts are amplified with targeted paid social to drive real inquiries and sales.",
      },
    ],
    faqs: (city) => [
      {
        question: `Which social platforms should my business in ${city} focus on?`,
        answer: `We recommend channels based on your audience — Instagram and YouTube Shorts for D2C, lifestyle, and local consumer brands, and LinkedIn + YouTube for B2B, SaaS, and enterprise companies in ${city}.`,
      },
      {
        question: `Do you handle shooting, editing, and copywriting for social media?`,
        answer: `Yes, our team handles end-to-end creative direction, graphic design, video editing, AI-assisted visual production, captions, and community management.`,
      },
    ],
  },
  {
    slug: "creative-branding-video",
    slugPrefix: "best-creative-branding-video-agency-in",
    shortName: "Creative, Branding & Video",
    titlePrefix: "Best Creative Branding & Video Production Agency",
    badge: "BRANDING, UI/UX & VIDEO",
    coreServiceHref: "/services/creative-design-story-telling-and-video-production",
    apiMatchPattern: /creative|branding|video|ui\/ux/i,
    heroSummary: (city, region) =>
      `Elevate how audiences perceive your brand in ${city} with distinctive visual identity, UI/UX design, brand storytelling, and AI-powered cinematic video production across ${region}.`,
    stats: [
      { value: "100+", label: "Brand Identities & Films" },
      { value: "AI + Human", label: "Next-Gen Video Studio" },
      { value: "End-to-End", label: "Concept to Final Cut" },
    ],
    capabilities: [
      {
        title: "Brand Identity & Brand Books",
        description:
          "Logos, typography, color systems, and comprehensive brand guidelines that create instant recognition.",
      },
      {
        title: "UI/UX & Product Interface Design",
        description:
          "Intuitive websites, SaaS dashboards, and mobile app experiences rooted in user research and usability.",
      },
      {
        title: "AI Brand Films & Commercial Videos",
        description:
          "Cinematic brand stories, product commercials, and AI-enhanced visual production powered by PulsePlay Films.",
      },
      {
        title: "Campaign Design & Ad Creatives",
        description:
          "High-impact visual systems for product launches, seasonal campaigns, and performance marketing.",
      },
      {
        title: "Pitch Decks & Corporate Collateral",
        description:
          "Investor-ready pitch decks, sales presentations, and executive communication assets.",
      },
      {
        title: "Product Packaging & Visual Storytelling",
        description:
          "Shelf-ready packaging design and 3D/motion visuals that make your product impossible to ignore.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Creative & Video Partner for ${city} Brands`,
        description: officeNote,
      },
      {
        title: "Strategy-Backed Creativity",
        description:
          "Every visual and film is anchored in clear positioning and audience psychology, not just aesthetics.",
      },
      {
        title: "Faster Production with AI Workflows",
        description:
          "Blend traditional filmmaking with generative AI to produce studio-grade brand films at startup speed.",
      },
      {
        title: "Consistent Across Every Touchpoint",
        description:
          "Seamless visual language from your website and packaging to social feeds and investor decks.",
      },
    ],
    faqs: (city) => [
      {
        question: `Can PulsePlay Digital handle both brand identity and video production in ${city}?`,
        answer: `Yes. Our creative studio and PulsePlay Films team collaborate seamlessly to deliver brand strategy, visual identity, UI/UX design, corporate films, and AI brand videos for clients in ${city}.`,
      },
      {
        question: `Do you design pitch decks and packaging as well?`,
        answer: `Yes, we design investor pitch decks, brand guidelines, campaign visuals, and product packaging for startups and established brands.`,
      },
    ],
  },
  {
    slug: "content-marketing",
    slugPrefix: "best-content-marketing-agency-in",
    shortName: "Content Marketing",
    titlePrefix: "Best Content Marketing Agency",
    badge: "AUTHORITY & EDITORIAL GROWTH",
    coreServiceHref: "/services/content-marketing",
    apiMatchPattern: /content\s*marketing/i,
    heroSummary: (city, region) =>
      `Turn your expertise into organic authority and inbound leads in ${city} with search-intelligent content marketing, SEO copywriting, and thought leadership across ${region}.`,
    stats: [
      { value: "3x", label: "Inbound Lead Velocity" },
      { value: "SEO + GEO", label: "Citation-Ready Copy" },
      { value: "100%", label: "Brand-Voice Aligned" },
    ],
    capabilities: [
      {
        title: "Content Strategy & Editorial Roadmaps",
        description:
          "Topic clusters, competitor gap analysis, and funnel-mapped content plans built around buyer intent.",
      },
      {
        title: "SEO & AI-Search Blog Writing",
        description:
          "Long-form articles, guides, and comparisons engineered to rank on Google and get cited by AI engines.",
      },
      {
        title: "Website & Landing Page Copywriting",
        description:
          "Clear, persuasive messaging that communicates your value proposition and lifts conversion rates.",
      },
      {
        title: "Case Studies, Whitepapers & B2B Assets",
        description:
          "Proof-driven customer stories and research assets that shorten B2B sales cycles.",
      },
      {
        title: "Email Newsletters & Lifecycle Flows",
        description:
          "Engaging nurture sequences and newsletters that keep prospects and customers coming back.",
      },
      {
        title: "Guest Posting & Digital PR Content",
        description:
          "Authoritative contributed articles and PR narratives that expand reach and domain authority.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Editorial Excellence for ${city} Businesses`,
        description: officeNote,
      },
      {
        title: "Written for Humans, Structured for AI",
        description:
          "Compelling storytelling combined with clear structure, facts, and schema that search engines reward.",
      },
      {
        title: "Subject-Matter Research",
        description:
          "Deep domain research across SaaS, tech, healthcare, D2C, and enterprise sectors — never generic filler.",
      },
      {
        title: "Full Distribution & Repurposing",
        description:
          "Every pillar piece is repurposed into social posts, newsletters, and video scripts for maximum ROI.",
      },
    ],
    faqs: (city) => [
      {
        question: `How does content marketing help businesses in ${city} grow?`,
        answer: `Strategic content builds brand authority, captures high-intent search traffic on Google and AI platforms, nurtures buyers through the funnel, and lowers long-term acquisition costs for businesses in ${city}.`,
      },
      {
        question: `Do you handle both strategy and writing?`,
        answer: `Yes — from keyword and topic research to writing, editing, SEO optimization, publishing, and performance tracking.`,
      },
    ],
  },
  {
    slug: "ai-automation-solutions",
    slugPrefix: "best-ai-automation-agency-in",
    shortName: "AI & Automation",
    titlePrefix: "Best AI & Automation Agency",
    badge: "AGENTIC AI & WORKFLOWS",
    coreServiceHref: "/ai",
    apiMatchPattern: /ai|automation|martech|crm/i,
    heroSummary: (city, region) =>
      `Transform operations and customer experiences in ${city} with custom AI agents, LLM applications, RAG knowledge assistants, and intelligent workflow automation across ${region}.`,
    stats: [
      { value: "70%", label: "Faster Workflow Execution" },
      { value: "24/7", label: "Autonomous AI Agents" },
      { value: "Enterprise", label: "Secure & Scalable" },
    ],
    capabilities: [
      {
        title: "AI Agents & Custom Copilots",
        description:
          "Autonomous agents that qualify leads, answer customer queries, update CRMs, and execute multi-step workflows.",
      },
      {
        title: "Generative AI & LLM App Development",
        description:
          "Production-ready applications built on OpenAI, Claude, Gemini, and open-source models tailored to your business.",
      },
      {
        title: "RAG & Enterprise Knowledge Assistants",
        description:
          "Connect LLMs securely to your internal docs, databases, and SOPs for instant, grounded answers.",
      },
      {
        title: "Business Process & MarTech Automation",
        description:
          "Connect CRM, ERP, email, Slack, and marketing tools to eliminate repetitive manual operations.",
      },
      {
        title: "MCP & External Tool Integrations",
        description:
          "Safely bridge AI assistants with your live software stack using Model Context Protocol and role-based permissions.",
      },
      {
        title: "AI Strategy, Audits & Implementation",
        description:
          "Identify high-ROI automation opportunities and move from pilot to reliable production fast.",
      },
    ],
    whyChoose: (city, officeNote) => [
      {
        title: `Practical AI Engineering for ${city} Teams`,
        description: officeNote,
      },
      {
        title: "Built Around Real Business Processes",
        description:
          "We focus on measurable time savings, accuracy, and revenue impact — not hype demos.",
      },
      {
        title: "Security, Controls & Human-in-the-Loop",
        description:
          "Clear guardrails, approval workflows, and enterprise data privacy built into every deployment.",
      },
      {
        title: "Full-Stack Delivery & Monitoring",
        description:
          "From architecture and integrations to ongoing evaluation and optimization.",
      },
    ],
    faqs: (city) => [
      {
        question: `What AI solutions can PulsePlay Digital build for companies in ${city}?`,
        answer: `We build custom AI agents, customer support & sales copilots, RAG knowledge bases, CRM/marketing workflow automations, and generative AI web applications for businesses in ${city}.`,
      },
      {
        question: `Can AI agents integrate with our existing CRM and software tools?`,
        answer: `Yes. We integrate cleanly with HubSpot, Salesforce, Zoho, Shopify, Slack, Google Workspace, databases, and custom REST/GraphQL APIs.`,
      },
    ],
  },
];

export function buildLocationServiceSlug(
  service: GeoServiceConfig,
  location: GeoLocationConfig
): string {
  return `${service.slugPrefix}-${location.slug}`;
}

export function getAllLocationServiceParams(): {
  slug: string;
  service: GeoServiceConfig;
  location: GeoLocationConfig;
}[] {
  const result: {
    slug: string;
    service: GeoServiceConfig;
    location: GeoLocationConfig;
  }[] = [];

  for (const service of GEO_SERVICES) {
    for (const location of GEO_LOCATIONS) {
      result.push({
        slug: buildLocationServiceSlug(service, location),
        service,
        location,
      });
    }
  }

  return result;
}

export function parseLocationServiceSlug(slug: string): {
  service: GeoServiceConfig;
  location: GeoLocationConfig;
} | null {
  const normalized = slug.trim().toLowerCase();
  for (const service of GEO_SERVICES) {
    const prefix = `${service.slugPrefix}-`;
    if (normalized.startsWith(prefix)) {
      const locSlug = normalized.slice(prefix.length);
      const location = GEO_LOCATIONS.find((l) => l.slug === locSlug);
      if (location) {
        return { service, location };
      }
    }
  }
  return null;
}

/**
 * Computes Haversine distance (km) and returns the nearest supported PulsePlay location.
 */
export function findNearestLocation(lat: number, lng: number): GeoLocationConfig {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  let nearest = GEO_LOCATIONS[0];
  let bestDist = Infinity;

  for (const loc of GEO_LOCATIONS) {
    const dLat = toRad(loc.lat - lat);
    const dLng = toRad(loc.lng - lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat)) * Math.cos(toRad(loc.lat)) * Math.sin(dLng / 2) ** 2;
    const dist = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (dist < bestDist) {
      bestDist = dist;
      nearest = loc;
    }
  }

  return nearest;
}

/**
 * Matches a detected city/region string (e.g. from IP geolocation) to one of our supported locations.
 */
export function matchLocationByName(
  city?: string | null,
  region?: string | null,
  country?: string | null
): GeoLocationConfig | null {
  const hay = [city, region, country]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (!hay) return null;

  for (const loc of GEO_LOCATIONS) {
    if (loc.aliases.some((alias) => hay.includes(alias))) {
      return loc;
    }
  }
  return null;
}

