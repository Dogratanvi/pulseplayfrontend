"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAllClientsWeb } from "@/apollo/actions";
import { buildCdnUrl } from "@/lib/media";

const KPI_CARDS = [
  { main: "2000", suffix: "+", label: "Project Delivered" },
  { main: "30", suffix: "+", label: "Industries" },
  { main: "2.5", suffix: "x", label: "Average Growth" },
  { main: "100", suffix: "%", label: "Outcome Focused" },
];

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
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="mx-auto flex max-w-[1520px] flex-col items-center px-6 pb-10 pt-14 text-center md:pt-20">
        <h1 className="text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] xl:text-[56px]">
            Real Brands.
          </span>
          <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.1] md:text-[50px] xl:text-[58px]">
            Measurable Impact.
          </span>
        </h1>
        <p className="mt-5 max-w-[640px] text-[15px] font-normal leading-[1.6] text-[#6f6f6f] md:text-[16px]">
          Every partnership starts with a challenge and creates an opportunity.
          Explore the stories, strategies, and outcomes behind the brands
          we&apos;ve helped move forward.
        </p>

        {/* 4 KPI Cards */}
        <div className="mt-10 grid w-full max-w-[1520px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {KPI_CARDS.map((card) => (
            <div
              key={card.label}
              className="flex flex-col items-start rounded-[16px] border border-black/[0.06] bg-white px-6 py-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
            >
              <div className="text-[32px] font-bold leading-none tracking-[-0.02em] text-[#111111] md:text-[38px]">
                {card.main}
                <span className="font-serif-italic font-normal">
                  {card.suffix}
                </span>
              </div>
              <p className="mt-2.5 text-[12px] font-normal text-[#6f6f6f]">
                {card.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Controls + Grid/List */}
      <section className="mx-auto max-w-[1520px] px-6 pb-20 pt-6">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[1.2px]">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`cursor-pointer uppercase transition-colors ${
                viewMode === "list"
                  ? "font-semibold text-[#111111]"
                  : "text-[#9a9a9a] hover:text-[#111111]"
              }`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`cursor-pointer uppercase transition-colors ${
                viewMode === "grid"
                  ? "font-semibold text-[#111111]"
                  : "text-[#9a9a9a] hover:text-[#111111]"
              }`}
            >
              Grid
            </button>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              className="flex cursor-pointer items-center gap-2 text-[11px] font-medium tracking-[1.2px] text-[#6f6f6f] uppercase transition-colors hover:text-[#111111]"
            >
              <span>
                {selectedIndustry === "All"
                  ? "Filter"
                  : `Filter: ${selectedIndustry}`}
              </span>
              <span className="text-[10px]">{filterOpen ? "▲" : "▼"}</span>
            </button>

            {filterOpen && (
              <div className="absolute right-0 z-20 mt-2 min-w-[210px] rounded-[12px] border border-black/[0.08] bg-white p-1.5 shadow-lg">
                {industries.map((ind) => (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => {
                      setSelectedIndustry(ind);
                      setFilterOpen(false);
                    }}
                    className={`block w-full cursor-pointer rounded-[8px] px-3 py-2 text-left text-[13px] transition-colors ${
                      selectedIndustry === ind
                        ? "bg-[#111111] font-medium text-white"
                        : "text-[#4a4a4a] hover:bg-black/[0.04]"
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
          <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="animate-pulse">
                <div className="aspect-[4/3] w-full rounded-[18px] bg-black/[0.05]" />
                <div className="mt-3 h-3 w-20 rounded bg-black/[0.05]" />
                <div className="mt-2 h-4 w-36 rounded bg-black/[0.07]" />
                <div className="mt-1.5 h-3 w-24 rounded bg-black/[0.04]" />
              </div>
            ))}
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[20px] border border-black/[0.06] py-16 text-center">
            <p className="text-[16px] font-medium text-[#111111]">
              No case studies found
            </p>
            <p className="mt-1 text-[14px] text-[#6f6f6f]">
              Try selecting a different industry filter.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {filteredClients.map((client) => {
              const logoSrc = buildCdnUrl(
                client.projectLogo || client.projectLogoTransparent
              );
              const industry =
                client.projectIndustry
                  ?.map((i) => i.label?.trim())
                  .filter(Boolean)
                  .join(", ") || "Digital Growth";

              return (
                <Link
                  key={client.id}
                  href={`/case-studies/${client.slug}`}
                  className="group flex flex-col"
                >
                  <div
                    className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[18px] border border-black/[0.06] p-8 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
                    style={{
                      backgroundColor: client.clientColorTheme || "#ffffff",
                    }}
                  >
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={client.projectName || "Client logo"}
                        className="max-h-[70%] max-w-[75%] object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-[18px] font-semibold text-[#111111]">
                        {client.projectName}
                      </span>
                    )}
                  </div>

                  <div className="mt-3.5 flex flex-col">
                    <span className="text-[11px] font-normal text-[#888888]">
                      {industry}
                    </span>
                    <h2 className="mt-0.5 text-[15px] font-medium leading-[1.3] text-[#111111] transition-colors group-hover:text-black/70">
                      {client.projectName}
                    </h2>
                    {client.location && (
                      <span className="mt-0.5 text-[11px] font-normal text-[#888888]">
                        {client.location}
                      </span>
                    )}
                    <div className="mt-4 h-px w-full bg-black/[0.08]" />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredClients.map((client) => {
              const logoSrc = buildCdnUrl(
                client.projectLogo || client.projectLogoTransparent
              );
              const industry =
                client.projectIndustry
                  ?.map((i) => i.label?.trim())
                  .filter(Boolean)
                  .join(", ") || "Digital Growth";

              return (
                <Link
                  key={client.id}
                  href={`/case-studies/${client.slug}`}
                  className="group flex flex-col items-start justify-between gap-4 rounded-[18px] border border-black/[0.06] bg-white p-5 transition-all hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-5">
                    <div
                      className="flex h-[72px] w-[104px] shrink-0 items-center justify-center rounded-[12px] border border-black/[0.06] p-3"
                      style={{
                        backgroundColor: client.clientColorTheme || "#ffffff",
                      }}
                    >
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={client.projectName || "Client logo"}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span className="text-[13px] font-semibold text-[#111111]">
                          {client.projectName}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="text-[11px] text-[#888888]">
                        {industry}
                        {client.location ? ` · ${client.location}` : ""}
                      </span>
                      <h2 className="mt-0.5 text-[17px] font-semibold text-[#111111]">
                        {client.projectName}
                      </h2>
                      {client.landingDescription && (
                        <p className="mt-1 line-clamp-1 max-w-[600px] text-[13px] text-[#6f6f6f]">
                          {client.landingDescription}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-[13px] font-medium text-[#111111] transition-transform group-hover:translate-x-1">
                    View Case Study →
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
              <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                Everything You Need to Know,
              </span>
              <span className="font-serif-italic block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                All in One Place.
              </span>
            </h2>
            <p className="max-w-[560px] text-[15px] leading-[1.6] text-[#6f6f6f]">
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
                      <span className="text-[15px] font-medium text-[#111111] md:text-[16px]">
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
                    <p className="mt-3 pl-10 text-[14px] leading-[22px] text-[#6f6f6f]">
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

