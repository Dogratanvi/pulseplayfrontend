"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAllServices } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { FaqSection } from "@/components/shared/FaqSection";
import {
  GEO_LOCATIONS,
  GEO_SERVICES,
  matchLocationByName,
} from "@/lib/geoLocations";
import { stripHtml } from "@/lib/media";

const CARD_TINTS = [
  "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
  "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
  "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
  "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
  "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
  "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
];

const QUICK_CITIES = [
  "Delhi",
  "Mumbai",
  "Chandigarh",
  "Pune",
  "Himachal Pradesh",
  "Bengaluru",
  "Dubai",
  "New Jersey",
];

interface DetectedPlace {
  city: string;
  region: string;
  source: "default" | "ip" | "gps" | "manual";
}

interface LocationServiceClientProps {
  serviceSlug: string;
}

export function LocationServiceClient({
  serviceSlug,
}: LocationServiceClientProps) {
  const service = useMemo(
    () => GEO_SERVICES.find((s) => s.slug === serviceSlug) ?? GEO_SERVICES[0],
    [serviceSlug]
  );

  const { data: servicesData } = useAllServices();

  const [place, setPlace] = useState<DetectedPlace>({
    city: "India",
    region: "India & Globally",
    source: "default",
  });
  const [detecting, setDetecting] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);

  // Automatic geolocation detection on load (IP-based, zero permission popup)
  useEffect(() => {
    let cancelled = false;

    async function detectByIp() {
      // Primary: ipwho.is (CORS-friendly, generous free tier), Fallback: ipapi.co
      const endpoints = [
        "https://ipwho.is/",
        "https://ipapi.co/json/",
      ];

      for (const url of endpoints) {
        try {
          const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
          if (!res.ok) continue;
          const data = (await res.json()) as {
            success?: boolean;
            city?: string;
            region?: string;
            country?: string;
            country_name?: string;
          };
          if (data.success === false) continue;

          const detectedCity = data.city?.trim() || data.region?.trim();
          const detectedRegion =
            data.region?.trim() ||
            data.country?.trim() ||
            data.country_name?.trim() ||
            detectedCity ||
            "India";

          if (!cancelled && detectedCity) {
            setPlace((prev) =>
              prev.source === "manual" || prev.source === "gps"
                ? prev
                : {
                    city: detectedCity,
                    region: detectedRegion,
                    source: "ip",
                  }
            );
            return;
          }
        } catch {
          // Try next endpoint silently
        }
      }
    }

    detectByIp();
    return () => {
      cancelled = true;
    };
  }, []);

  // Update browser tab title dynamically when user's city is detected
  useEffect(() => {
    if (place.source === "default") return;
    document.title = `${service.titlePrefix} in ${place.city} | PulsePlay Digital`;
  }, [place.city, place.source, service.titlePrefix]);

  // Explicit Browser GPS Geolocation + Reverse Geocoding for exact city name
  const handleDetectGps = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoMessage("Geolocation is not supported in this browser.");
      return;
    }

    setDetecting(true);
    setGeoMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(
              latitude
            )}&lon=${encodeURIComponent(longitude)}&zoom=10&addressdetails=1`,
            { signal: AbortSignal.timeout(6000) }
          );
          const data = (await res.json()) as {
            address?: {
              city?: string;
              town?: string;
              village?: string;
              state_district?: string;
              state?: string;
              country?: string;
            };
          };
          const addr = data.address;
          const exactCity =
            addr?.city ||
            addr?.town ||
            addr?.state_district ||
            addr?.village ||
            addr?.state ||
            "India";
          const exactRegion = addr?.state || addr?.country || exactCity;

          setPlace({
            city: exactCity,
            region: exactRegion,
            source: "gps",
          });
          setGeoMessage(`Location updated to ${exactCity}`);
        } catch {
          setGeoMessage("Could not resolve city name — select a city below.");
        } finally {
          setDetecting(false);
        }
      },
      () => {
        setDetecting(false);
        setGeoMessage("Location permission denied — choose a city below.");
      },
      { enableHighAccuracy: false, timeout: 7000, maximumAge: 300000 }
    );
  };

  // Match optional office note if detected city is near one of our hubs
  const matchedOffice = useMemo(
    () => matchLocationByName(place.city, place.region, null),
    [place.city, place.region]
  );

  const officeNote =
    matchedOffice?.officeNote ||
    `Serving ambitious brands, startups, and enterprises in ${place.city} with dedicated strategists, designers, engineers, and AI specialists from our India, Dubai, and US hubs.`;

  const localContext =
    matchedOffice?.localContext ||
    `Helping fast-scaling D2C brands, SaaS teams, and established businesses in ${place.city} dominate search, AI discovery, and full-funnel digital growth.`;

  const industriesHighlight =
    matchedOffice?.industriesHighlight ||
    "SaaS, D2C, E-Commerce, Healthcare, FinTech, Education & Enterprise";

  // Pull live related services & sub-services from the backend API
  const liveRelatedServices = useMemo(() => {
    const all = (servicesData?.getAllServices ?? []).filter(
      (s) => s.status !== false && s.slug && s.servicesName?.trim()
    );
    const matched = all.filter((s) =>
      service.apiMatchPattern.test(`${s.servicesName ?? ""} ${s.slug ?? ""}`)
    );

    const parentMap = new Map<string, string>();
    all.forEach((s) => {
      if (!s.parentCategory?.id && s.slug) {
        parentMap.set(s.id, s.slug);
      }
    });

    return matched.slice(0, 6).map((s) => {
      const parentSlug =
        s.parentCategory?.slug ||
        (s.parentCategory?.id ? parentMap.get(s.parentCategory.id) : undefined);
      const href = parentSlug
        ? `/services/${parentSlug}/${s.slug}`
        : `/services/${s.slug}`;
      return {
        id: s.id,
        name: s.servicesName!.trim(),
        description:
          s.heroDescription?.trim() ||
          stripHtml(s.servicesPara1) ||
          s.capabilitiesDescription?.trim() ||
          "",
        href,
      };
    });
  }, [servicesData, service.apiMatchPattern]);

  const whyChooseCards = service.whyChoose(place.city, officeNote);
  const faqItems = service.faqs(place.city);
  const otherServices = GEO_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Breadcrumb + Live Geolocation Switcher Bar */}
      <div className="relative z-10 pt-6 md:pt-8">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-5 flex max-w-[1440px] flex-wrap items-center justify-center gap-2 px-6 text-[12.5px] font-medium text-[#757882] md:px-10"
        >
          <Link href="/" className="transition-colors hover:text-[#111111]">
            Home
          </Link>
          <span aria-hidden="true" className="text-[#c5c7ce]">
            /
          </span>
          <Link
            href="/services"
            className="transition-colors hover:text-[#111111]"
          >
            Services
          </Link>
          <span aria-hidden="true" className="text-[#c5c7ce]">
            /
          </span>
          <span className="text-[#111111]">
            {service.shortName} in {place.city}
          </span>
        </nav>

        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
          <div className="flex flex-col gap-3 rounded-[20px] border border-black/[0.07] bg-white/90 px-4 py-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.04)] backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Live Geolocation Status & GPS Trigger */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDetectGps}
                disabled={detecting}
                className="inline-flex h-[34px] cursor-pointer items-center gap-2 rounded-full border border-black/[0.1] bg-[#faf8f5] px-3.5 text-[12px] font-semibold text-[#111111] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white disabled:opacity-60"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={detecting ? "animate-spin" : ""}
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                </svg>
                <span>
                  {detecting ? "Detecting..." : "Detect My Location"}
                </span>
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef7f2] px-3 py-1 text-[12px] font-medium text-[#165b37]">
                <span className="size-1.5 rounded-full bg-[#00A651]" />
                <span>
                  Showing for <strong>{place.city}</strong>
                </span>
              </span>

              {geoMessage && (
                <span className="text-[12px] font-medium text-[#6f6f6f]">
                  {geoMessage}
                </span>
              )}
            </div>

            {/* Right: Quick City Selector Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {QUICK_CITIES.map((city) => {
                const active =
                  place.city.toLowerCase() === city.toLowerCase();
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      const matched = GEO_LOCATIONS.find(
                        (l) => l.name.toLowerCase() === city.toLowerCase()
                      );
                      setPlace({
                        city,
                        region: matched?.region || city,
                        source: "manual",
                      });
                      setGeoMessage(null);
                    }}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-medium transition ${
                      active
                        ? "bg-[#111111] text-white shadow-xs"
                        : "border border-black/[0.08] bg-white text-[#4a4a4a] hover:border-black/25 hover:text-[#111111]"
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-14 pt-10 text-center md:px-10 md:pb-16 md:pt-14">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/90 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_14px_rgba(0,0,0,0.05)] backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-[#00A651]" />
          {service.badge} · {place.city}
        </span>

        <h1 className="max-w-[980px] text-[#111111]">
          <span className="block text-[36px] font-bold leading-[1.14] tracking-[-0.02em] md:text-[50px] xl:text-[60px] xl:leading-[1.12]">
            {service.titlePrefix}
          </span>
          <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.15] md:text-[54px] xl:text-[62px] xl:leading-[1.15]">
            in {place.city}.
          </span>
        </h1>

        <p className="mt-5 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          {service.heroSummary(place.city, place.region)}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ActionPill href="/contact" className="px-7">
            Book a Strategy Call
          </ActionPill>
          <Link
            href={service.coreServiceHref}
            className="group inline-flex h-[48px] items-center gap-2 rounded-full border border-black/[0.12] bg-white/90 px-6 text-[14.5px] font-semibold text-[#111111] backdrop-blur-sm transition hover:border-[#111111] hover:bg-white"
          >
            <span>Explore Full Service</span>
            <FaArrowRight className="size-3.5" />
          </Link>
        </div>

        {/* Impact Stats Strip */}
        <div className="mt-12 grid w-full max-w-[880px] grid-cols-1 gap-4 sm:grid-cols-3">
          {service.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] border border-black/[0.06] bg-white/90 px-6 py-5 shadow-[0_6px_24px_rgba(0,0,0,0.03)] backdrop-blur-sm"
            >
              <p className="text-[30px] font-bold leading-none tracking-[-0.02em] text-[#111111] md:text-[34px]">
                {stat.value}
              </p>
              <p className="mt-2 text-[13px] font-medium text-[#6f6f6f]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Core Capabilities Grid */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-4 md:px-10 md:pb-20">
        <div className="mb-10 max-w-[760px]">
          <span className="inline-block rounded-full border border-black/[0.08] bg-[#faf8f5] px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#555555] uppercase">
            What We Deliver in {place.city}
          </span>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.2] tracking-[-0.015em] text-[#111111] md:text-[38px]">
            {service.shortName} Solutions{" "}
            <span className="font-serif-italic font-normal">
              Built for {place.city}.
            </span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[25px] text-[#6f6f6f]">
            {localContext}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {service.capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className={`flex flex-col justify-between rounded-[20px] border border-black/[0.06] bg-gradient-to-br ${
                CARD_TINTS[idx % CARD_TINTS.length]
              } p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)]`}
            >
              <div>
                <span className="mb-4 inline-flex size-8 items-center justify-center rounded-full border border-black/[0.08] bg-white/85 text-[11px] font-bold text-[#111111]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[18px] font-bold leading-[1.3] text-[#111218]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[22px] text-[#555860]">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Live Connected Services from PulsePlay Backend */}
      {liveRelatedServices.length > 0 && (
        <section className="relative z-10 border-t border-black/[0.06] bg-[#faf9f7]/70 py-16">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full border border-black/[0.08] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#555555] uppercase">
                  Specialized Services
                </span>
                <h2 className="mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-[#111111] md:text-[34px]">
                  Explore Related{" "}
                  <span className="font-serif-italic font-normal">
                    Capabilities.
                  </span>
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
              >
                <span>View All Services</span>
                <FaArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveRelatedServices.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-[18px] border border-black/[0.07] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
                >
                  <div>
                    <h3 className="text-[17px] font-bold text-[#111218]">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-[21px] text-[#6f6f6f]">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-3.5 text-[13px] font-semibold text-[#111111]">
                    <span>Explore Service</span>
                    <FaArrowRight className="size-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Why Choose PulsePlay Digital in {City} */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <div className="mb-10 max-w-[740px]">
          <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.015em] text-[#111111] md:text-[38px]">
            Why Brands in {place.city}{" "}
            <span className="font-serif-italic font-normal">
              Choose PulsePlay Digital.
            </span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[25px] text-[#6f6f6f]">
            Key industries we serve:{" "}
            <span className="font-medium text-[#111111]">
              {industriesHighlight}
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {whyChooseCards.map((card, idx) => (
            <div
              key={card.title}
              className="rounded-[20px] border border-black/[0.07] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            >
              <span className="mb-3 inline-flex size-8 items-center justify-center rounded-full bg-[#111111] text-[11px] font-semibold text-white">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[17px] font-bold text-[#111218]">
                {card.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[23px] text-[#666666]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Cross-Links to Other Root-Level Geo Services */}
      <section className="relative z-10 border-t border-black/[0.06] bg-[#faf9f7]/60 py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <h3 className="text-[18px] font-bold text-[#111111]">
            More Services in {place.city}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {otherServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/${svc.slugPrefix.replace(/-in$/, "")}`}
                className="group inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2 text-[13px] font-medium text-[#333333] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <span>
                  {svc.titlePrefix} in {place.city}
                </span>
                <FaArrowRight className="size-2.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Localized FAQ Section */}
      <FaqSection
        borderTop
        heading={`FAQs About ${service.shortName}`}
        subHeading={`in ${place.city}.`}
        items={faqItems}
      />

      {/* 8. Contact Form */}
      <BuildForAiEraContactSection />
    </div>
  );
}
