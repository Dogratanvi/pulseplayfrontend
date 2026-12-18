"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useAllClientsWeb, useAllServices } from "@/apollo/actions";
import type { ServiceItemData } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaqSection } from "@/components/shared/FaqSection";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { buildCdnUrl, stripHtml } from "@/lib/media";

const CARD_GRADIENTS = [
  "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
  "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
  "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
  "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
  "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
  "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    description:
      "We begin by shaping tailored strategies and performance roadmaps grounded in audience insights, competitive research, and measurable business goals.",
  },
  {
    num: "02",
    title: "Design & Prototype",
    description:
      "We transform ideas into engaging designs, creative systems, and functional prototypes built for clarity, conversion, and brand distinction.",
  },
  {
    num: "03",
    title: "Build, Test & Optimize",
    description:
      "We craft reliable solutions, perform thorough testing, and continuously optimize campaigns and experiences for peak performance.",
  },
  {
    num: "04",
    title: "Launch & Support",
    description:
      "We launch with precision and provide ongoing support, analytics, and iteration so your growth keeps compounding long after go-live.",
  },
];

export function ServicesLandingClient({
  initialServices = [],
}: {
  initialServices?: ServiceItemData[];
} = {}) {
  const { data, loading } = useAllServices();
  const { data: clientsData } = useAllClientsWeb();

  const rawServices = useMemo(
    () =>
      data?.getAllServices && data.getAllServices.length > 0
        ? data.getAllServices
        : initialServices,
    [data, initialServices]
  );

  const mainServices = useMemo(() => {
    const all = rawServices.filter((s) => s.status !== false && s.slug);
    const mains = all.filter((svc) => !svc.parentCategory?.id);
    return mains.length > 0 ? mains : all;
  }, [rawServices]);

  const allClients = useMemo(
    () => (clientsData?.getAllClientsWeb ?? []).filter((c) => c.slug),
    [clientsData]
  );

  const allServicesList = useMemo(
    () => rawServices.filter((s) => s.status !== false),
    [rawServices]
  );

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[20px] px-6 pb-12 pt-10 text-center md:px-10 md:pt-14">
        <span className="rounded-full border border-[#e2dcd0] bg-white/85 px-[15px] py-[6px] text-[12px] font-medium tracking-[0.8px] text-[#111218] uppercase backdrop-blur-sm">
          Services
        </span>
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Built to Solve.
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Designed to Scale.
          </span>
        </h1>
        <p className="max-w-[900px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          We bring strategy, creativity, technology, and AI together to solve
          complex business challenges, create meaningful digital experiences,
          and build scalable solutions that drive lasting growth.
        </p>
        <div className="pt-2">
          <ActionPill href="/#contact" className="px-[28px]">
            Let&apos;s Drive Growth
          </ActionPill>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-2 md:px-10">
        {loading && mainServices.length === 0 ? (
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-[20px] border border-[#e2dcd0] bg-[#f7f7f7] p-7"
              >
                <div className="h-6 w-48 rounded bg-black/[0.08]" />
                <div className="mt-4 h-4 w-full rounded bg-black/[0.05]" />
                <div className="mt-2 h-4 w-4/5 rounded bg-black/[0.05]" />
                <div className="mt-6 flex flex-wrap gap-2">
                  <div className="h-7 w-24 rounded-full bg-black/[0.06]" />
                  <div className="h-7 w-28 rounded-full bg-black/[0.06]" />
                  <div className="h-7 w-20 rounded-full bg-black/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        ) : mainServices.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[20px] border border-[#e2dcd0] bg-white py-16 text-center">
            <p className="text-[16px] font-medium text-[#111111]">
              No services published yet
            </p>
            <p className="mt-1 text-[14px] text-[#6f6f6f]">
              Add services in the admin dashboard to display them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {mainServices.map((service, idx) => {
              const gradient = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
              const desc =
                service.heroDescription?.trim() ||
                service.servicesHeading?.trim() ||
                stripHtml(service.servicesPara1) ||
                service.capabilitiesDescription?.trim() ||
                "";
              const coverImg = buildCdnUrl(
                service.servicesAvatar ||
                  service.servicesCover ||
                  service.servicesImg1
              );
              const capabilityTags = (service.capabilities ?? [])
                .map((c) => c.label?.trim())
                .filter((label): label is string => Boolean(label));

              const childSubServices = allServicesList.filter(
                (s) => s.parentCategory?.id === service.id
              );
              const targets = [service, ...childSubServices];
              const matchedClients = allClients.filter((cl) =>
                cl.services?.some((cs) =>
                  targets.some(
                    (t) =>
                      (cs.value && t.id && cs.value === t.id) ||
                      (cs.label &&
                        t.servicesName &&
                        cs.label.trim().toLowerCase() ===
                        t.servicesName.trim().toLowerCase())
                  )
                )
              );

              return (
                <div
                  key={service.id}
                  className={`group flex flex-col justify-between rounded-[20px] border border-[#e2dcd0] bg-gradient-to-br ${gradient} p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)] md:p-7`}
                >
                  <div>
                    {coverImg && (
                      <Link
                        href={`/services/${service.slug}`}
                        className="mb-5 block h-[180px] w-full overflow-hidden rounded-[14px] bg-white/70"
                      >
                        <img
                          src={coverImg}
                          alt={service.servicesName || "Service"}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>
                    )}

                    <Link href={`/services/${service.slug}`}>
                      <h2 className="text-[22px] font-bold leading-[1.3] text-[#111218] transition-colors group-hover:text-black/75">
                        {service.servicesName}
                      </h2>
                    </Link>

                    {desc && (
                      <p className="mt-2.5 line-clamp-3 text-[15px] leading-[24px] text-[#494c52]">
                        {desc}
                      </p>
                    )}

                    {/* Child sub-services pills (direct links to sub-service detail pages) or capability tags fallback */}
                    {childSubServices.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {childSubServices.slice(0, 4).map((sub) => (
                          <Link
                            key={sub.id}
                            href={
                              sub.slug
                                ? `/services/${service.slug}/${sub.slug}`
                                : `/services/${service.slug}`
                            }
                            className="rounded-full border border-black/[0.08] bg-white/80 px-3 py-1 text-[12px] font-medium text-[#111218] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                          >
                            {sub.servicesName}
                          </Link>
                        ))}
                        {childSubServices.length > 4 && (
                          <Link
                            href={`/services/${service.slug}`}
                            className="rounded-full border border-black/[0.08] bg-black/[0.05] px-3 py-1 text-[12px] font-semibold text-[#111218] transition hover:bg-black/[0.1]"
                          >
                            +{childSubServices.length - 4} more
                          </Link>
                        )}
                      </div>
                    ) : (
                      capabilityTags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {capabilityTags.slice(0, 4).map((tag, tIdx) => (
                            <span
                              key={`${tag}-${tIdx}`}
                              className="rounded-full border border-black/[0.08] bg-white/75 px-3 py-1 text-[12px] font-medium text-[#111218]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111218] transition hover:opacity-70"
                    >
                      <span>View Service</span>
                      <span aria-hidden="true">↗</span>
                    </Link>

                    {matchedClients.length > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {matchedClients.slice(0, 3).map((cl, cIdx) => {
                            const logo = buildCdnUrl(
                              cl.projectLogoTransparent || cl.projectLogo
                            );
                            return (
                              <span
                                key={cl.id}
                                className="flex size-[22px] items-center justify-center overflow-hidden rounded-full border border-white bg-white"
                                style={{
                                  zIndex: 3 - cIdx,
                                  backgroundColor:
                                    cl.clientColorTheme || "#ffffff",
                                }}
                              >
                                {logo ? (
                                  <img
                                    src={logo}
                                    alt={cl.projectName || ""}
                                    className="size-full object-contain p-0.5"
                                  />
                                ) : (
                                  <span className="text-[9px] font-bold text-[#111111]">
                                    {cl.projectName?.charAt(0)}
                                  </span>
                                )}
                              </span>
                            );
                          })}
                        </div>
                        <span className="text-[12px] font-medium text-[#555555]">
                          {matchedClients.length}{" "}
                          {matchedClients.length === 1
                            ? "Case Study"
                            : "Case Studies"}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Process Section matching Figma 62:4607 */}
      <section className="relative z-10 w-full border-t border-black/[0.06] bg-white py-[80px]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                From Strategy to Scale,
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Every Move Matters.
              </span>
            </h2>
            <p className="text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
              A structured, transparent delivery framework built to take brands
              from discovery to measurable outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-[20px] border border-[#e2dcd0] bg-white p-6 transition hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
              >
                <div>
                  <span className="font-serif-italic text-[20px] text-[#858792]">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-[20px] font-bold text-[#111218]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[22px] text-[#6f6f6f]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection borderTop />

      {/* Build for the AI Era Contact Form */}
      <BuildForAiEraContactSection />
    </div>
  );
}
