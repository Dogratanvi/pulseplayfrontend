"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useAllClientsWeb } from "@/apollo/actions";
import { TiltCard } from "@/components/home/PremiumMotion";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { FaqSection } from "@/components/shared/FaqSection";
import { getClientIndustries } from "@/lib/caseStudies";
import { buildCdnUrl, stripHtml } from "@/lib/media";

export function CaseStudiesListingClient() {
  const { data, loading } = useAllClientsWeb();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedService, setSelectedService] = useState<string>("All");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [search, setSearch] = useState("");
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onDown = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFilterOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [filterOpen]);

  const clients = useMemo(
    () => (data?.getAllClientsWeb ?? []).filter((c) => c.slug),
    [data]
  );

  const servicesList = useMemo(() => {
    const set = new Set<string>();
    clients.forEach((c) => {
      c.services?.forEach((svc) => {
        const label = svc.label?.trim();
        if (label) set.add(label);
      });
    });
    return ["All", ...Array.from(set)];
  }, [clients]);

  const industries = useMemo(() => {
    const counts = new Map<string, number>();
    clients.forEach((c) => {
      getClientIndustries(c).forEach((ind) =>
        counts.set(ind, (counts.get(ind) ?? 0) + 1)
      );
    });
    return [
      { label: "All", count: clients.length },
      ...Array.from(counts, ([label, count]) => ({ label, count })),
    ];
  }, [clients]);

  const filteredClients = useMemo(
    () =>
      clients.filter((c) => {
        const matchesService =
          selectedService === "All" ||
          Boolean(
            c.services?.some((s) => s.label?.trim() === selectedService)
          );
        const matchesIndustry =
          selectedIndustry === "All" ||
          getClientIndustries(c).includes(selectedIndustry);
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          [
            c.projectName,
            ...getClientIndustries(c),
            ...(c.services?.map((s) => s.label) ?? []),
          ]
            .filter(Boolean)
            .some((v) => String(v).toLowerCase().includes(q));
        return matchesService && matchesIndustry && matchesSearch;
      }),
    [clients, selectedService, selectedIndustry, search]
  );

  const hasActiveFilters =
    selectedIndustry !== "All" || selectedService !== "All" || search.trim() !== "";

  const clearFilters = () => {
    setSelectedIndustry("All");
    setSelectedService("All");
    setSearch("");
  };

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero matching Figma Case Study Index */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[18px] px-6 pb-8 pt-10 text-center md:px-10 md:pt-14">
        <span className="rounded-full border border-black/10 bg-white/90 px-4 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-[#555555] uppercase shadow-2xs backdrop-blur-sm">
          Case Studies
        </span>
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Real Brands.
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Measurable Impact.
          </span>
        </h1>
        <p className="max-w-[760px] text-[15.5px] font-normal leading-[27px] text-[#6f6f6f] md:text-[17px] md:leading-[29px]">
          Every partnership starts with a challenge and creates an opportunity.
          Explore the stories, strategies, and outcomes behind the brands
          we&apos;ve helped move forward.
        </p>
      </section>

      {/* Filter Bar + 3-Column Grid / List */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-4 md:px-10">
        <div className="sticky top-[78px] z-30 mb-8 rounded-[22px] border border-black/[0.07] bg-white/95 p-2.5 shadow-[0_10px_32px_rgba(0,0,0,0.07)] backdrop-blur-md md:top-[96px] xl:top-[104px]">
          {/* Top row: search + services filter + view toggle */}
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
            {/* Search */}
            <label className="group relative flex h-11 flex-1 items-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="pointer-events-none absolute left-4 text-[#9a9a9a] transition-colors group-focus-within:text-[#111111]"
              >
                <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by brand, industry or service…"
                aria-label="Search case studies"
                className="h-full w-full rounded-[14px] border border-transparent bg-[#f5f4f1] pl-11 pr-10 text-[14px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-black/15 focus:bg-white"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                  className="absolute right-3 flex size-6 cursor-pointer items-center justify-center rounded-full text-[#6f6f6f] transition hover:bg-black/[0.06] hover:text-[#111111]"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </label>

            <div className="flex items-center gap-2">
              {/* Services dropdown */}
              <div ref={filterRef} className="relative flex-1 md:flex-none">
                <button
                  type="button"
                  onClick={() => setFilterOpen((prev) => !prev)}
                  aria-expanded={filterOpen}
                  aria-haspopup="listbox"
                  className={`flex h-11 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[14px] border px-4 text-[13.5px] font-medium transition md:w-auto md:min-w-[190px] ${selectedService !== "All"
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-black/[0.08] bg-white text-[#111218] hover:border-black/25"
                    }`}
                >
                  <span className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4h12M4.5 8h7M7 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span className="max-w-[180px] truncate">
                      {selectedService === "All" ? "All Services" : selectedService}
                    </span>
                  </span>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className={`transition-transform ${filterOpen ? "rotate-180" : ""}`}
                  >
                    <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {filterOpen && (
                  <div
                    role="listbox"
                    className="absolute right-0 z-40 mt-2 max-h-[320px] w-full min-w-[240px] overflow-y-auto rounded-[16px] border border-black/[0.08] bg-white p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:w-auto"
                  >
                    <p className="px-3 pb-1 pt-2 text-[10.5px] font-semibold tracking-[0.08em] text-[#9a9a9a] uppercase">
                      Filter by Service
                    </p>
                    {servicesList.map((svc) => {
                      const active = selectedService === svc;
                      return (
                        <button
                          key={svc}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setSelectedService(svc);
                            setFilterOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left text-[13px] transition-colors ${active
                            ? "bg-[#f5f4f1] font-semibold text-[#111111]"
                            : "text-[#4a4a4a] hover:bg-[#f5f4f1]"
                            }`}
                        >
                          {svc === "All" ? "All Services" : svc}
                          {active && (
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                              <path d="M2.5 6.2l2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* View toggle (segmented) */}
              <div className="flex h-11 shrink-0 items-center rounded-[14px] bg-[#f5f4f1] p-1">
                {(["grid", "list"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-label={`${mode === "grid" ? "Grid" : "List"} view`}
                    aria-pressed={viewMode === mode}
                    onClick={() => setViewMode(mode)}
                    className={`flex h-full w-10 cursor-pointer items-center justify-center rounded-[10px] transition ${viewMode === mode
                      ? "bg-white text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                      : "text-[#8a8a8a] hover:text-[#111111]"
                      }`}
                  >
                    {mode === "grid" ? (
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                        <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                        <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                        <rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M2.5 4h11M2.5 8h11M2.5 12h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Industry pills */}
          <div className="mt-2.5 flex items-center gap-3 border-t border-black/[0.06] px-1.5 pt-3">
            <span className="hidden shrink-0 text-[11px] font-semibold tracking-[0.08em] text-[#9a9a9a] uppercase sm:block">
              Industry
            </span>
            <div className="-mx-1 flex flex-1 items-center gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {industries.map(({ label, count }) => {
                const active = selectedIndustry === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelectedIndustry(label)}
                    className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-3.5 pr-2 text-[12.5px] font-medium transition ${active
                      ? "bg-[#111111] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
                      : "border border-black/[0.08] bg-white text-[#555555] hover:border-black/25 hover:text-[#111111]"
                      }`}
                  >
                    {label === "All" ? "All Industries" : label}
                    <span
                      className={`min-w-[20px] rounded-full px-1.5 text-center text-[10.5px] font-semibold leading-[18px] ${active ? "bg-white/20 text-white" : "bg-[#f5f4f1] text-[#777777]"
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results meta */}
        {!loading && clients.length > 0 && (
          <div className="mb-5 flex items-center justify-between px-1 text-[13px] text-[#6f6f6f]">
            <p>
              Showing <span className="font-semibold text-[#111111]">{filteredClients.length}</span>{" "}
              of {clients.length} case {clients.length === 1 ? "study" : "studies"}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer font-medium text-[#111111] underline-offset-4 hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
        {loading && clients.length === 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-[18px] border border-[#e2dcd0] bg-white p-3.5"
              >
                <div className="aspect-[16/9.5] w-full rounded-[12px] bg-[#eae4d8]" />
                <div className="mt-4 px-1">
                  <div className="h-5 w-44 rounded bg-black/[0.07]" />
                  <div className="mt-2.5 h-3.5 w-full rounded bg-black/[0.05]" />
                  <div className="mt-1.5 h-3.5 w-4/5 rounded bg-black/[0.05]" />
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
              Try a different search, industry or service.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredClients.map((client) => {
              const hasBanner = Boolean(client.sliderImage?.trim());
              const cardImg = buildCdnUrl(
                client.sliderImage ||
                client.projectLogo ||
                client.projectLogoTransparent
              );
              const industry = getClientIndustries(client)[0] || "Case Study";
              const desc =
                stripHtml(client.landingDescription) ||
                stripHtml(client.projectDescription);

              return (
                <TiltCard
                  key={client.id}
                  className="rounded-[18px] border border-black/[0.07] bg-white p-3.5 shadow-[0_4px_18px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
                >
                  <Link
                    href={`/case-studies/${client.slug}`}
                    className="group flex h-full flex-col justify-between gap-4"
                  >
                    <div>
                      <div
                        className="relative flex aspect-[16/9.5] w-full items-center justify-center overflow-hidden rounded-[12px] bg-[#eae4d8]"
                        style={{
                          backgroundColor: client.clientColorTheme || "#eae4d8",
                        }}
                      >
                        {cardImg ? (
                          <img
                            src={cardImg}
                            alt={client.projectName || "Case study"}
                            className={`size-full transition-transform duration-500 group-hover:scale-105 ${hasBanner
                              ? "object-cover"
                              : "object-contain p-7"
                              }`}
                          />
                        ) : (
                          <span className="text-[18px] font-bold text-[#111218]">
                            {client.projectName}
                          </span>
                        )}
                        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[10.5px] font-medium leading-[14px] text-white backdrop-blur-sm">
                          {industry}
                        </span>
                      </div>

                      <div className="mt-4 px-1">
                        <h2 className="line-clamp-1 text-[17px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                          {client.projectName}
                        </h2>

                        {desc && (
                          <p className="mt-1.5 line-clamp-3 text-[13px] leading-[20px] text-[#6f6f6f]">
                            {desc}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-1 pb-0.5">
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111218] underline-offset-4 group-hover:underline">
                        <span>View Case Study</span>
                        <FaArrowRight className="size-3" />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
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
              const industry = getClientIndustries(client)[0] || "Case Study";
              const desc =
                stripHtml(client.landingDescription) ||
                stripHtml(client.projectDescription);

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
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#111218] underline-offset-4 group-hover:underline">
                    <span>View Case Study</span>
                    <FaArrowRight className="size-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <FaqSection borderTop />
    </div>
  );
}
