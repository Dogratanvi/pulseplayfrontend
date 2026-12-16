"use client";

import type { ReactNode } from "react";
import { buildCdnUrl } from "@/lib/media";

export interface TechCardItem {
  name: string;
  logo?: string | null;
}

export interface TechTabConfig {
  id: string;
  label: string;
  items: TechCardItem[];
}

function TextBadgeLogo({
  short,
  accent,
  bg,
}: {
  short: string;
  accent: string;
  bg: string;
}) {
  return (
    <span
      style={{ backgroundColor: bg, color: accent }}
      className="flex size-11 items-center justify-center rounded-xl text-[14px] font-bold tracking-[-0.02em]"
    >
      {short}
    </span>
  );
}

const KNOWN_BADGE_MAP: Record<string, { short: string; accent: string; bg: string }> = {
  elasticsearch: { short: "ES", accent: "#005571", bg: "#E6F4F8" },
  algolia: { short: "AG", accent: "#003DFF", bg: "#EBF0FF" },
  "cohere rerank": { short: "CO", accent: "#39594D", bg: "#EAF3EF" },
  "azure ai search": { short: "AZ", accent: "#0078D4", bg: "#E8F4FC" },
  "perplexity api": { short: "PX", accent: "#1F7A8C", bg: "#E8F6F8" },
  pinecone: { short: "PC", accent: "#111111", bg: "#F2F2F5" },
  weaviate: { short: "WV", accent: "#0FA958", bg: "#E9F9F0" },
  qdrant: { short: "QD", accent: "#DC244C", bg: "#FCEBEF" },
  milvus: { short: "MV", accent: "#00A1EA", bg: "#E6F6FD" },
  pgvector: { short: "PG", accent: "#336791", bg: "#EBF2F7" },
  langchain: { short: "LC", accent: "#1C3C3C", bg: "#EAF2F2" },
  llamaindex: { short: "LI", accent: "#7C3AED", bg: "#F3EEFF" },
  crewai: { short: "CR", accent: "#E14D2A", bg: "#FDEEEB" },
  autogen: { short: "AG", accent: "#0067B8", bg: "#E8F3FC" },
  "vercel ai sdk": { short: "AI", accent: "#111111", bg: "#F2F2F5" },
  aws: { short: "AWS", accent: "#FF9900", bg: "#FFF6E8" },
  "google cloud": { short: "GCP", accent: "#4285F4", bg: "#EBF2FE" },
  "microsoft azure": { short: "AZ", accent: "#0078D4", bg: "#E8F4FC" },
  snowflake: { short: "SF", accent: "#29B5E8", bg: "#EAF8FD" },
  databricks: { short: "DB", accent: "#FF3621", bg: "#FFECEA" },
};

export function renderAiTechLogo(name: string, logoUrl?: string | null): ReactNode {
  const customLogo = buildCdnUrl(logoUrl);
  if (customLogo) {
    return (
      <img
        src={customLogo}
        alt={name}
        className="h-11 w-auto max-w-[110px] object-contain"
      />
    );
  }

  const key = name.trim().toLowerCase();

  if (key.includes("openai")) {
    return (
      <svg
        className="size-11 text-[#111111]"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
      </svg>
    );
  }

  if (key.includes("claude") || key.includes("anthropic")) {
    return (
      <svg
        className="size-11 text-[#D97757]"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <line x1="24" y1="6" x2="24" y2="42" />
        <line x1="6" y1="24" x2="42" y2="24" />
        <line x1="11.3" y1="11.3" x2="36.7" y2="36.7" />
        <line x1="36.7" y1="11.3" x2="11.3" y2="36.7" />
        <line x1="17" y1="7.5" x2="31" y2="40.5" />
        <line x1="31" y1="7.5" x2="17" y2="40.5" />
        <line x1="7.5" y1="17" x2="40.5" y2="31" />
        <line x1="7.5" y1="31" x2="40.5" y2="17" />
      </svg>
    );
  }

  if (key === "llama" || key.startsWith("llama ")) {
    return (
      <div className="flex h-11 items-center gap-1.5">
        <svg
          className="size-7 text-[#C5A888]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 2.5c.6 0 1 .5 1 1.2v2.1l1.2-1.8c.4-.5 1.1-.4 1.3.2l.4 2.4c.1.7.1 1.4.1 2.1v2.8h4.5c1.4 0 2.5 1.1 2.5 2.5v6.5c0 .6-.4 1-1 1s-1-.4-1-1v-3h-1.5v3c0 .6-.4 1-1 1s-1-.4-1-1v-3H11v3c0 .6-.4 1-1 1s-1-.4-1-1v-3H8v3c0 .6-.4 1-1 1s-1-.4-1-1V9.5c0-1.1.4-2.1 1-2.9V3.7c0-.7.4-1.2 1-1.2Z" />
        </svg>
        <span className="font-serif text-[26px] font-bold tracking-[-0.02em] text-[#111111]">
          llama
        </span>
      </div>
    );
  }

  if (key.includes("gemini")) {
    return (
      <div className="relative flex h-11 items-center">
        <span className="bg-gradient-to-r from-[#4285F4] via-[#7B61FF] to-[#34A8FA] bg-clip-text text-[26px] font-semibold tracking-[-0.02em] text-transparent">
          Gemini
        </span>
        <svg
          className="-mt-4 ml-0.5 size-4 text-[#4285F4]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
        </svg>
      </div>
    );
  }

  if (key.includes("bedrock")) {
    return (
      <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-[#23326B] via-[#2B499B] to-[#1D9BF0] text-white shadow-[0_6px_16px_rgba(35,50,107,0.22)]">
        <svg
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 4a4 4 0 0 0-4 4v.5A3.5 3.5 0 0 0 6 15a3.5 3.5 0 0 0 3 3.45V20h6v-1.55A3.5 3.5 0 0 0 18 15a3.5 3.5 0 0 0-2-6.5V8a4 4 0 0 0-4-4Z" />
          <path d="M12 4v16" />
          <path d="M9 10h6M8.5 14h7" />
        </svg>
      </div>
    );
  }

  const badge = KNOWN_BADGE_MAP[key];
  if (badge) {
    return (
      <TextBadgeLogo
        short={badge.short}
        accent={badge.accent}
        bg={badge.bg}
      />
    );
  }

  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return <TextBadgeLogo short={initials || "AI"} accent="#111218" bg="#F2F2F6" />;
}

export const DEFAULT_AI_TECH_TABS: TechTabConfig[] = [
  {
    id: "foundational-models",
    label: "Foundational Models",
    items: [
      { name: "OpenAI" },
      { name: "Claude" },
      { name: "Llama" },
      { name: "Gemini" },
      { name: "Amazon Bedrock" },
    ],
  },
  {
    id: "ai-search",
    label: "AI Search & Retrieval",
    items: [
      { name: "Elasticsearch" },
      { name: "Algolia" },
      { name: "Cohere Rerank" },
      { name: "Azure AI Search" },
      { name: "Perplexity API" },
    ],
  },
  {
    id: "vector-databases",
    label: "Vector Databases",
    items: [
      { name: "Pinecone" },
      { name: "Weaviate" },
      { name: "Qdrant" },
      { name: "Milvus" },
      { name: "pgvector" },
    ],
  },
  {
    id: "llm-frameworks",
    label: "LLM Frameworks",
    items: [
      { name: "LangChain" },
      { name: "LlamaIndex" },
      { name: "CrewAI" },
      { name: "AutoGen" },
      { name: "Vercel AI SDK" },
    ],
  },
  {
    id: "cloud-data",
    label: "Cloud & Data Platforms",
    items: [
      { name: "AWS" },
      { name: "Google Cloud" },
      { name: "Microsoft Azure" },
      { name: "Snowflake" },
      { name: "Databricks" },
    ],
  },
];

