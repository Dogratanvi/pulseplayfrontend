"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAllAiServicesWeb } from "@/apollo/actions";
import {
  DEFAULT_AI_TECH_TABS,
  renderAiTechLogo,
  type TechTabConfig,
} from "@/components/ai/AiTechStackShared";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";

interface SolutionRow {
  number: string;
  title: string;
  description: string;
  href: string;
}

interface DifferenceItem {
  title: string;
  description: string;
  icon: ReactNode;
}

const DIFFERENCE_ITEMS: DifferenceItem[] = [
  {
    title: "Smarter Automation",
    description:
      "Reduce repetitive tasks and streamline complex business workflows.",
    icon: (
      <svg
        className="size-[18px] text-[#111218]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="6" height="6" rx="1.5" />
        <rect x="15" y="15" width="6" height="6" rx="1.5" />
        <path d="M9 6h4a2 2 0 0 1 2 2v7" />
        <path d="M12 18h3" />
      </svg>
    ),
  },
  {
    title: "Faster Decisions",
    description:
      "Turn business data into actionable insights and predictions.",
    icon: (
      <svg
        className="size-[18px] text-[#111218]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <path d="M12 7.5V12m0 0-4.5 4M12 12l4.5 4" />
      </svg>
    ),
  },
  {
    title: "Better Experiences",
    description:
      "Deliver personalized, intelligent customer interactions.",
    icon: (
      <svg
        className="size-[18px] text-[#111218]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="6" width="16" height="12" rx="3" />
        <path d="M12 3v3" />
        <path d="M9 11.5h.01M15 11.5h.01" />
        <path d="M9.5 14.5c.8.7 1.6 1 2.5 1s1.7-.3 2.5-1" />
      </svg>
    ),
  },
  {
    title: "Scalable Operations",
    description:
      "Build systems that adapt and grow alongside your business.",
    icon: (
      <svg
        className="size-[18px] text-[#111218]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </svg>
    ),
  },
];

export function AiPageClient() {
  const { data, loading } = useAllAiServicesWeb();
  const [activeTabId, setActiveTabId] = useState<string>(
    DEFAULT_AI_TECH_TABS[0].id
  );

  // Dynamic "Intelligent Solutions. Real Business Impact." rows from backend AI Service module
  const solutions: SolutionRow[] = useMemo(() => {
    const remote = (data?.getAllAiServicesWeb ?? []).filter(
      (item) => item.status !== false && item.slug && item.title
    );

    return remote.map((item, idx) => ({
      number: String(idx + 1).padStart(2, "0"),
      title: item.badge?.trim() || item.title,
      description:
        item.shortDescription?.trim() || item.heroDescription?.trim() || "",
      href: `/ai/${item.slug}`,
    }));
  }, [data]);

  const techTabs: TechTabConfig[] = useMemo(() => {
    const remoteServices = (data?.getAllAiServicesWeb ?? []).filter(
      (item) => item.status !== false
    );

    const categoryMap = new Map<
      string,
      { label: string; itemsByName: Map<string, { name: string; logo?: string | null }> }
    >();

    for (const service of remoteServices) {
      for (const group of service.techStack ?? []) {
        const label = group?.category?.trim();
        if (!label) continue;
        const catKey = label.toLowerCase();
        if (!categoryMap.has(catKey)) {
          categoryMap.set(catKey, { label, itemsByName: new Map() });
        }
        const entry = categoryMap.get(catKey)!;
        for (const tech of group.items ?? []) {
          const name = tech?.name?.trim();
          if (!name) continue;
          const itemKey = name.toLowerCase();
          const existing = entry.itemsByName.get(itemKey);
          if (!existing || (!existing.logo && tech.logo)) {
            entry.itemsByName.set(itemKey, { name, logo: tech.logo });
          }
        }
      }
    }

    const mergedTabs: TechTabConfig[] = Array.from(categoryMap.entries())
      .map(([catKey, value]) => ({
        id: catKey.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        label: value.label,
        items: Array.from(value.itemsByName.values()),
      }))
      .filter((tab) => tab.items.length > 0);

    if (mergedTabs.length === 0) return DEFAULT_AI_TECH_TABS;
    return mergedTabs;
  }, [data]);

  const activeTab =
    techTabs.find((t) => t.id === activeTabId) ?? techTabs[0];

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Static Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center px-6 pb-16 pt-12 text-center md:pb-20 md:pt-16">
        <span className="mb-5 inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_14px_rgba(0,0,0,0.06)] backdrop-blur-sm">
          AI-POWERED INNOVATION
        </span>

        <h1 className="text-[#111111]">
          <span className="block text-[36px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[52px] xl:text-[60px] xl:leading-[1.12]">
            Intelligence That Works,
          </span>
          <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.15] md:text-[54px] xl:text-[60px] xl:leading-[1.15]">
            Innovation That Scales.
          </span>
        </h1>

        <p className="mt-5 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          We design and build intelligent AI solutions that help businesses
          automate workflows, unlock valuable insights and create smarter
          digital experiences. From custom AI development to generative AI and
          data analytics, we turn complex challenges into opportunities for
          growth.
        </p>

        <div className="mt-7">
          <ActionPill
            href="/contact?service=ai"
            className="h-[46px] px-7 text-[14px] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
          >
            Let&apos;s Build with AI
          </ActionPill>
        </div>

        {/* Hero Visual Banner */}
        <div className="mt-12 w-full max-w-[1040px] overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#040714] shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
          <div className="relative aspect-[16/6.6] w-full">
            <img
              src="/images/ai/hero-brain.jpg"
              alt="Glowing neural network intelligence illustration"
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Dynamic Section: Intelligent Solutions. Real Business Impact. */}
      <section className="relative z-10 mx-auto max-w-[1040px] px-6 py-16 md:py-20">
        <div className="mx-auto mb-12 flex max-w-[720px] flex-col items-center gap-3 text-center">
          <h2 className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[46px]">
              Intelligent Solutions,
            </span>
            <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px] xl:text-[46px]">
              Real Business Impact.
            </span>
          </h2>
          <p className="max-w-[660px] text-[15px] leading-[26px] text-[#6f6f6f] md:text-[16px] md:leading-[27px]">
            We combine advanced AI technologies, intelligent automation and
            data-driven thinking to help businesses solve problems, improve
            efficiency and build for the future.
          </p>
        </div>

        {loading && solutions.length === 0 ? (
          <div className="border-t border-black/[0.08]">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="grid animate-pulse grid-cols-1 items-center gap-4 border-b border-black/[0.08] py-8 md:grid-cols-[72px_250px_1fr_52px] md:gap-6"
              >
                <div className="h-4 w-8 rounded bg-black/[0.06]" />
                <div className="h-6 w-44 rounded bg-black/[0.08]" />
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-black/[0.06]" />
                  <div className="h-4 w-4/5 rounded bg-black/[0.06]" />
                </div>
                <div className="flex md:justify-end">
                  <div className="size-10 rounded-full bg-black/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        ) : solutions.length === 0 ? (
          <div className="rounded-[18px] border border-black/[0.08] bg-white py-12 text-center">
            <p className="text-[16px] font-semibold text-[#111111]">
              No AI services published yet
            </p>
            <p className="mt-1 text-[13.5px] text-[#6f6f6f]">
              Publish an AI service in the admin dashboard to see it here.
            </p>
          </div>
        ) : (
          <div className="border-t border-black/[0.08]">
            {solutions.map((item) => (
              <Link
                key={`${item.number}-${item.href}`}
                href={item.href}
                className="group grid grid-cols-1 items-center gap-4 border-b border-black/[0.08] py-8 transition-colors hover:bg-black/[0.015] md:grid-cols-[72px_250px_1fr_52px] md:gap-6 md:px-2"
              >
                <span className="text-[12.5px] font-medium tracking-[0.04em] text-[#858792]">
                  {item.number}
                </span>

                <h3 className="text-[20px] font-bold tracking-[-0.015em] text-[#111218] md:text-[22px]">
                  {item.title}
                </h3>

                <p className="text-[13.5px] leading-[22px] text-[#6f6f6f] md:text-[14px]">
                  {item.description}
                </p>

                <div className="flex md:justify-end">
                  <span className="flex size-10 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111218] transition-all duration-200 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white">
                    <FaArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 3. Static Section: AI That Makes a Difference. */}
      <section className="relative z-10 overflow-hidden py-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[520px] max-w-[1400px] -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse at 25% 50%, rgba(220,214,244,0.45) 0%, rgba(220,214,244,0) 60%), radial-gradient(ellipse at 75% 50%, rgba(207,232,218,0.45) 0%, rgba(207,232,218,0) 60%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1040px] px-6">
          <div className="mx-auto mb-12 flex max-w-[660px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[46px]">
                Smarter AI,

              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px] xl:text-[46px]">
                Stronger Business.
              </span>
            </h2>
            <p className="max-w-[580px] text-[15px] leading-[26px] text-[#6f6f6f] md:text-[16px] md:leading-[27px]">
              Turning AI innovation into measurable business impact, with smarter workflows, better decisions and more meaningful customer experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENCE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[18px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.025)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.06)]"
              >
                <div className="mb-7 flex size-10 items-center justify-center rounded-full border border-black/[0.06] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                  {item.icon}
                </div>
                <h3 className="text-[15.5px] font-bold leading-[1.3] text-[#111218]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[20px] text-[#6f6f6f]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Static Section: The Technology Behind the Intelligence. */}
      <section className="relative z-10 mx-auto max-w-[1040px] px-6 pb-24 pt-16 md:pt-20">
        <div className="mx-auto mb-10 flex max-w-[700px] flex-col items-center gap-3 text-center">
          <h2 className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[46px]">
              Engineering Intelligence
            </span>
            <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px] xl:text-[46px]">
              Built for What's Next.
            </span>
          </h2>
          <p className="max-w-[640px] text-[15px] leading-[26px] text-[#6f6f6f] md:text-[16px] md:leading-[27px]">
            We leverage modern AI frameworks, powerful foundation models and
            scalable cloud technologies to build intelligent solutions designed
            for performance, flexibility and growth.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="AI technology categories"
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
        >
          {techTabs.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[12.5px] font-medium transition-all ${active
                  ? "border-[#111111] bg-[#111111] text-white shadow-[0_4px_12px_rgba(0,0,0,0.14)]"
                  : "border-black/[0.08] bg-white text-[#494c52] hover:border-black/25 hover:text-[#111111]"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {activeTab.items.map((tech) => (
            <div
              key={tech.name}
              className="flex min-h-[126px] flex-col items-center justify-center gap-3 rounded-[16px] border border-black/[0.06] bg-white px-4 py-6 text-center shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.12] hover:shadow-[0_10px_24px_rgba(0,0,0,0.05)]"
            >
              {renderAiTechLogo(tech.name, tech.logo)}
              <span className="text-[13px] font-semibold text-[#111218]">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
