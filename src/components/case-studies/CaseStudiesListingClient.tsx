"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useAllClientsWeb, useAllServices } from "@/apollo/actions";
import { TiltCard } from "@/components/home/PremiumMotion";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { FaqSection } from "@/components/shared/FaqSection";
import { getClientIndustries } from "@/lib/caseStudies";
import { buildCdnUrl } from "@/lib/media";

interface ServiceLinkItem {
  value?: string | null;
  label?: string | null;
}

function CaseStudyGridCard({
  slug,
  projectName,
  cardImg,
  industry,
  services,
  getServiceHref,
}: {
  slug: string;
  projectName: string;
  cardImg: string;
  industry: string;
  services: ServiceLinkItem[];
  getServiceHref: (svc: ServiceLinkItem) => string;
}) {
  const [expanded, setExpanded] = useState(false);
  const MAX_VISIBLE = 2;
  const visibleServices = expanded ? services : services.slice(0, MAX_VISIBLE);
  const hiddenCount = Math.max(0, services.length - MAX_VISIBLE);

  return (
    <TiltCard className="group/card flex h-full flex-col rounded-[22px] border border-black/[0.06] bg-white p-3 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.08)] transition-all duration-300 hover:border-black/[0.12] hover:shadow-[0_22px_48px_-18px_rgba(17,17,17,0.14)]">
      {/* Logo Stage */}
      <Link
        href={`/case-studies/${slug}`}
        className="relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-black/[0.04] bg-gradient-to-br from-[#faf8f4] via-[#f6f5f9] to-[#f4f7f5] p-7 transition-colors duration-300 group-hover/card:from-[#f5f0fb] group-hover/card:via-[#f8f5f1] group-hover/card:to-[#eef5f1]"
      >
        {/* Subtle decorative mesh glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-white/70 blur-2xl transition-transform duration-500 group-hover/card:scale-125"
        />

        {cardImg ? (
          <img
            src={cardImg}
            alt={projectName || "Case study"}
            className="relative z-10 max-h-[60%] max-w-[68%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105"
          />
        ) : (
          <span className="relative z-10 text-[16px] font-bold text-[#111218]">
            {projectName}
          </span>
        )}

        {/* Light Theme Industry Badge */}
        <span className="absolute left-3 top-3 z-20 inline-flex items-center rounded-full border border-black/[0.06] bg-white/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.02em] text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.05)] backdrop-blur-md">
          {industry}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <Link href={`/case-studies/${slug}`} className="block">
          <h2 className="line-clamp-1 text-[17.5px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111218] transition-colors group-hover/card:text-black">
            {projectName}
          </h2>
        </Link>

        {/* Creative Compact Service Chips */}
        {services.length > 0 && (
          <div className="mt-3">
            <span className="mb-1.5 block text-[9.5px] font-semibold tracking-[0.1em] text-[#9a9a9a] uppercase">
              Scope
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleServices.map((svc, sIdx) => (
                <Link
                  key={`${svc.value || svc.label}-${sIdx}`}
                  href={getServiceHref(svc)}
                  className="inline-flex max-w-full items-center gap-1 rounded-full border border-[#e7e2f2] bg-[#f7f4fc] px-2.5 py-0.5 text-[11px] font-medium leading-[17px] text-[#3a3545] transition-all hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <span className="truncate">{svc.label}</span>
                </Link>
              ))}
              {hiddenCount > 0 && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center rounded-full border border-dashed border-black/20 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold leading-[17px] text-[#555555] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  {expanded ? "Show less" : `+${hiddenCount} more`}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Perfectly Aligned Bottom Bar */}
        <div className="mt-auto pt-4">
          <div className="border-t border-black/[0.06] pt-3">
            <Link
              href={`/case-studies/${slug}`}
              className="group/cta inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111218]"
            >
              <span className="underline-offset-4 group-hover/cta:underline">
                View Case Study
              </span>
              <FaArrowRight className="size-3 transition-transform duration-300 group-hover/card:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function CaseStudiesListingClient() {
  const { data, loading } = useAllClientsWeb();
  const { data: servicesData } = useAllServices();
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

  const serviceHrefMap = useMemo(() => {
    const byId = new Map<string, string>();
    const byName = new Map<string, string>();
    const all = servicesData?.getAllServices ?? [];
    for (const svc of all) {
      if (!svc.slug) continue;
      const href = svc.parentCategory?.slug
        ? `/services/${svc.parentCategory.slug}/${svc.slug}`
        : `/services/${svc.slug}`;
      if (svc.id) byId.set(svc.id, href);
      if (svc.servicesName) {
        byName.set(svc.servicesName.trim().toLowerCase(), href);
      }
    }
    return { byId, byName };
  }, [servicesData]);

  const getServiceHref = (svc: { value?: string | null; label?: string | null }) => {
    if (svc.value && serviceHrefMap.byId.has(svc.value)) {
      return serviceHrefMap.byId.get(svc.value)!;
    }
    const labelKey = svc.label?.trim().toLowerCase();
    if (labelKey && serviceHrefMap.byName.has(labelKey)) {
      return serviceHrefMap.byName.get(labelKey)!;
    }
    return "/services";
  };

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
            Collaborative Journeys,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Meaningful Outcomes.

          </span>
        </h1>
        <p className="max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Every project is a collaboration built on shared ideas, trust and a common vision. Explore how we've worked alongside brands and businesses to understand their challenges, shape solutions and make progress together.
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
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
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
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredClients.map((client) => {
              const cardImg = buildCdnUrl(
                client.projectLogoTransparent || client.projectLogo
              );
              const industry = getClientIndustries(client)[0] || "Case Study";
              const clientServices = (client.services ?? []).filter(
                (s) => s.label?.trim()
              );

              return (
                <CaseStudyGridCard
                  key={client.id}
                  slug={client.slug!}
                  projectName={client.projectName || "Case Study"}
                  cardImg={cardImg}
                  industry={industry}
                  services={clientServices}
                  getServiceHref={getServiceHref}
                />
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredClients.map((client) => {
              const cardImg = buildCdnUrl(
                client.projectLogoTransparent || client.projectLogo
              );
              const industry = getClientIndustries(client)[0] || "Case Study";
              const clientServices = (client.services ?? []).filter(
                (s) => s.label?.trim()
              );

              return (
                <div
                  key={client.id}
                  className="group flex flex-col items-start justify-between gap-4 rounded-[20px] border border-[#e2dcd0] bg-white p-5 transition-all hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-5">
                    <Link
                      href={`/case-studies/${client.slug}`}
                      className="flex h-[76px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#e2dcd0]/60 bg-white p-3"
                    >
                      {cardImg ? (
                        <img
                          src={cardImg}
                          alt={client.projectName || "Case study"}
                          className="max-h-[72%] max-w-[78%] object-contain"
                        />
                      ) : (
                        <span className="text-[13px] font-bold text-[#111218]">
                          {client.projectName}
                        </span>
                      )}
                    </Link>
                    <div>
                      <span className="inline-block rounded-full border border-black/[0.06] bg-[#f5f4f1] px-3 py-0.5 text-[11px] font-medium tracking-[0.2px] text-[#333333]">
                        {industry}
                      </span>
                      <Link href={`/case-studies/${client.slug}`} className="block">
                        <h2 className="mt-1.5 text-[18px] font-bold text-[#111218] transition-colors hover:text-black/75">
                          {client.projectName}
                        </h2>
                      </Link>
                      {clientServices.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {clientServices.map((svc, sIdx) => (
                            <Link
                              key={`${svc.value || svc.label}-${sIdx}`}
                              href={getServiceHref(svc)}
                              className="inline-flex items-center rounded-full border border-black/[0.06] bg-[#f5f4f1] px-2.5 py-0.5 text-[11px] font-medium leading-[16px] text-[#444444] transition-colors hover:border-black/20 hover:bg-white hover:text-[#111111]"
                            >
                              {svc.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/case-studies/${client.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#111218] underline-offset-4 hover:underline"
                  >
                    <span>View Case Study</span>
                    <FaArrowRight className="size-3" />
                  </Link>
                </div>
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
