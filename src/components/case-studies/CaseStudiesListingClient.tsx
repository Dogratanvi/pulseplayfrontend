"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAllClientsWeb } from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";

function splitMetricValue(val?: string | null): { main: string; suffix: string } {
  const raw = val?.trim() || "";
  const match = raw.match(/^([0-9.,+-]+)\s*([a-zA-Z%+]+)?$/);
  if (!match) return { main: raw, suffix: "" };
  return { main: match[1] ?? raw, suffix: match[2] ?? "" };
}

const FAQS = [
  {
    num: "01",
    question: "What services does PulsePlay Digital offer?",
    answer:
      "PulsePlay Digital offers a range of digital services, including AI solutions, SEO, creative and branding, UI/UX design, website and software development, digital marketing, content production and technology consulting.",
  },
  {
    num: "02",
    question: "How can AI help transform my business?",
    answer:
      "Agentic AI and workflow automation streamline repetitive operations, personalize customer journeys, and connect internal tools so your teams can focus on high-value strategy and creative growth.",
  },
  {
    num: "03",
    question: "Do you develop custom websites and software?",
    answer:
      "Yes. We build AI search-optimized websites, headless CMS platforms, e-commerce storefronts, mobile apps, and bespoke enterprise software tailored to your stack and growth goals.",
  },
  {
    num: "04",
    question: "What digital products does PulsePlay Digital offer?",
    answer:
      "Our product suite includes Thrico (gamified community infrastructure), AI Agents, Event Pulse (event management tech), University Software's, and our Knowledge Management Portal.",
  },
  {
    num: "05",
    question: "How do I get started with a project?",
    answer:
      "Use the contact form on our home page or book a 30-minute strategy call. We'll review your goals, audit your current digital and AI readiness, and propose a clear roadmap.",
  },
];

export function CaseStudiesListingClient() {
  const { data, loading } = useAllClientsWeb();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const clients = useMemo(
    () => (data?.getAllClientsWeb ?? []).filter((c) => c.slug),
    [data]
  );

  const industries = useMemo(() => {
    const set = new Set<string>();
    clients.forEach((c) => {
      c.projectIndustry?.forEach((ind) => {
        const label = ind.label?.trim();
        if (label) set.add(label);
      });
    });
    return ["All", ...Array.from(set)];
  }, [clients]);

  const filteredClients = useMemo(() => {
    if (selectedIndustry === "All") return clients;
    return clients.filter((c) =>
      c.projectIndustry?.some(
        (ind) => ind.label?.trim() === selectedIndustry
      )
    );
  }, [clients, selectedIndustry]);

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-center gap-[20px] px-6 pb-8 pt-10 text-center md:pt-14">
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Real Brands.
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Measurable Impact.
          </span>
        </h1>
        <p className="max-w-[900px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Every partnership starts with a challenge and creates an opportunity.
          Explore the stories, strategies, and outcomes behind the brands
          we&apos;ve helped move forward.
        </p>
      </section>

      {/* Controls + Grid/List */}
      <section className="relative z-10 mx-auto max-w-[1520px] px-6 pb-20 pt-4">
        <div className="mb-6 flex items-center justify-between">
          {/* Icon View Toggle */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode("list")}
              className={`flex size-9 cursor-pointer items-center justify-center rounded-[10px] border transition ${
                viewMode === "list"
                  ? "border-[#111111] bg-[#111111] text-white"
                  : "border-[#e2dcd0] bg-white text-[#6f6f6f] hover:border-black/30 hover:text-[#111111]"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2.5 4h11M2.5 8h11M2.5 12h11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode("grid")}
              className={`flex size-9 cursor-pointer items-center justify-center rounded-[10px] border transition ${
                viewMode === "grid"
                  ? "border-[#111111] bg-[#111111] text-white"
                  : "border-[#e2dcd0] bg-white text-[#6f6f6f] hover:border-black/30 hover:text-[#111111]"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                <rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>

          {/* Filter Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-[#e2dcd0] bg-white px-4 py-2 text-[13px] font-medium text-[#111218] transition hover:border-black/30 hover:bg-[#f4f1ea]/50"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 3.5h12l-4.5 5.2v3.8l-3 1.5V8.7L2 3.5z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                {selectedIndustry === "All"
                  ? "Filter"
                  : selectedIndustry}
              </span>
            </button>

            {filterOpen && (
              <div className="absolute right-0 z-20 mt-2 min-w-[210px] rounded-[14px] border border-[#e2dcd0] bg-white p-1.5 shadow-lg">
                {industries.map((ind) => (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => {
                      setSelectedIndustry(ind);
                      setFilterOpen(false);
                    }}
                    className={`block w-full cursor-pointer rounded-[10px] px-3 py-2 text-left text-[13px] transition-colors ${
                      selectedIndustry === ind
                        ? "bg-[#111111] font-medium text-white"
                        : "text-[#4a4a4a] hover:bg-[#f4f1ea]"
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {loading && clients.length === 0 ? (
          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-[20px] border border-[#e2dcd0] bg-white px-[10px] pb-[20px] pt-[10px]"
              >
                <div className="h-[200px] w-full rounded-[15px] bg-[#eae4d8]" />
                <div className="mt-[18px] px-[8px]">
                  <div className="h-4 w-24 rounded-full bg-black/[0.05]" />
                  <div className="mt-2.5 h-5 w-40 rounded bg-black/[0.07]" />
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="h-8 rounded bg-black/[0.04]" />
                    <div className="h-8 rounded bg-black/[0.04]" />
                    <div className="h-8 rounded bg-black/[0.04]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[20px] border border-[#e2dcd0] bg-white py-16 text-center">
            <p className="text-[16px] font-medium text-[#111111]">
              No case studies found
            </p>
            <p className="mt-1 text-[14px] text-[#6f6f6f]">
              Try selecting a different industry filter.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {filteredClients.map((client) => {
              const cardImg = buildCdnUrl(
                client.sliderImage ||
                  client.projectLogo ||
                  client.projectLogoTransparent
              );
              const industry =
                client.projectIndustry?.[0]?.label?.trim() || "Case Study";
              const cardKpis =
                client.kpi?.kpi !== false
                  ? (client.kpi?.list ?? []).slice(0, 3)
                  : [];
              const rawTags = (
                client.tools && client.tools.length > 0
                  ? client.tools
                  : client.services ?? []
              )
                .map((t) => t.label?.trim())
                .filter((lbl): lbl is string => Boolean(lbl));
              const visibleTags = rawTags.slice(0, 3);
              const extraTags = rawTags.length - visibleTags.length;

              return (
                <Link
                  key={client.id}
                  href={`/case-studies/${client.slug}`}
                  className="group flex flex-col justify-between gap-[16px] rounded-[18px] border border-[#e2dcd0] bg-white p-3.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)]"
                >
                  <div className="flex flex-col gap-[14px]">
                    <div
                      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[12px] bg-[#eae4d8]"
                      style={{
                        backgroundColor: client.clientColorTheme || "#eae4d8",
                      }}
                    >
                      {cardImg ? (
                        <img
                          src={cardImg}
                          alt={client.projectName || "Case study"}
                          className="size-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <span className="text-[18px] font-bold text-[#111218]">
                          {client.projectName}
                        </span>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium leading-[14px] text-[#111218] shadow-2xs backdrop-blur-sm">
                        {industry}
                      </span>
                    </div>

                    <div className="flex flex-col gap-[10px] px-1">
                      <h2 className="line-clamp-2 text-[17px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                        {client.projectName}
                      </h2>

                      {visibleTags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-[#6f6f6f]">
                          {visibleTags.map((tag, tIdx) => (
                            <span key={`${tag}-${tIdx}`}>{tag}</span>
                          ))}
                          {extraTags > 0 && <span>+{extraTags}</span>}
                        </div>
                      )}

                      {cardKpis.length > 0 && (
                        <div className="mt-1 grid grid-cols-3 gap-2 rounded-[12px] border border-black/[0.06] bg-[#fafafa] px-3 py-2.5">
                          {cardKpis.map((k, kIdx) => {
                            const { main, suffix } = splitMetricValue(k.number);
                            return (
                              <div key={`${k.heading}-${kIdx}`}>
                                <div className="text-[20px] font-bold leading-none text-[#111218]">
                                  {main}
                                  {suffix && (
                                    <span className="font-serif-italic font-normal">
                                      {suffix}
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 line-clamp-1 text-[11px] text-[#858792]">
                                  {k.text || k.heading}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-1 pt-1">
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#111218] underline-offset-4 group-hover:underline">
                      View Case Study
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredClients.map((client) => {
              const cardImg = buildCdnUrl(
                client.sliderImage ||
                  client.projectLogo ||
                  client.projectLogoTransparent
              );
              const industry =
                client.projectIndustry?.[0]?.label?.trim() || "Case Study";
              const desc = stripHtml(client.landingDescription);

              return (
                <Link
                  key={client.id}
                  href={`/case-studies/${client.slug}`}
                  className="group flex flex-col items-start justify-between gap-4 rounded-[20px] border border-[#e2dcd0] bg-white p-5 transition-all hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-5">
                    <div
                      className="flex h-[76px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#e2dcd0]/60 p-2"
                      style={{
                        backgroundColor: client.clientColorTheme || "#eae4d8",
                      }}
                    >
                      {cardImg ? (
                        <img
                          src={cardImg}
                          alt={client.projectName || "Case study"}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-[13px] font-bold text-[#111218]">
                          {client.projectName}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-[#f4f1ea] px-3 py-1 text-[12px] font-medium tracking-[0.3px] text-[#111218]">
                        {industry}
                      </span>
                      <h2 className="mt-1.5 text-[18px] font-bold text-[#111218]">
                        {client.projectName}
                      </h2>
                      {desc && (
                        <p className="mt-1 line-clamp-1 max-w-[600px] text-[14px] text-[#858792]">
                          {desc}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-[13px] font-semibold text-[#111218] underline underline-offset-4">
                    View Case Study
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <section className="w-full border-t border-black/[0.06] bg-white py-[80px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-[40px] px-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Everything You Need to Know,
              </span>
              <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                All in One Place.
              </span>
            </h2>
            <p className="max-w-[620px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
              Everything you need to know about our services, products, AI
              capabilities, and how we turn ambitious ideas into meaningful
              outcomes.
            </p>
          </div>

          <div className="flex w-full flex-col">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.num}
                  className={`rounded-[14px] transition-colors ${
                    isOpen
                      ? "bg-[#f6f6f6] px-6 py-5"
                      : "border-b border-black/[0.08] px-4 py-5"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-6">
                      <span className="font-serif-italic text-[14px] text-[#b0b0b0]">
                        {faq.num}
                      </span>
                      <span className="text-[16px] font-medium text-[#111111] md:text-[18px]">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={`flex size-[28px] shrink-0 items-center justify-center rounded-full text-[16px] ${
                        isOpen
                          ? "bg-[#111111] text-white"
                          : "bg-[#f0f0f0] text-[#111111]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pl-10 text-[15px] leading-[24px] text-[#6f6f6f]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
