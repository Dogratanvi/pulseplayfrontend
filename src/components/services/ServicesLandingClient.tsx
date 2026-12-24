"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useAllServices,
} from "@/apollo/actions";
import type { ServiceItemData } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { FaqSection } from "@/components/shared/FaqSection";
import { TrustedBrandsSlider } from "@/components/shared/TrustedBrandsSlider";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { ClientTestimonialsSlider } from "@/components/shared/ClientTestimonialsSlider";
import { compareTeamMembers } from "@/components/home/TeamSection";
import { TeamCardsSlider } from "@/components/shared/TeamCardsSlider";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { matchClientsForServiceCard, sortMainServices } from "@/lib/services";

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
    tags: ["Audience Intelligence", "Growth Roadmap"],
    gradient: "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
  },
  {
    num: "02",
    title: "Design & Prototype",
    description:
      "We transform ideas into engaging designs, creative systems, and functional prototypes built for clarity, conversion, and brand distinction.",
    tags: ["UI/UX Systems", "Interactive Prototypes"],
    gradient: "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
  },
  {
    num: "03",
    title: "Build, Test & Optimize",
    description:
      "We craft reliable solutions, perform thorough testing, and continuously optimize campaigns and experiences for peak performance.",
    tags: ["Full-Stack Build", "CRO & Performance"],
    gradient: "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
  },
  {
    num: "04",
    title: "Launch & Support",
    description:
      "We launch with precision and provide ongoing support, analytics, and iteration so your growth keeps compounding long after go-live.",
    tags: ["Precision Go-Live", "Continuous Iteration"],
    gradient: "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
  },
];

function ProcessStageIcon({ index }: { index: number }) {
  const stroke = "currentColor";
  if (index === 0) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="1.7" />
        <polygon
          points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="4" width="17" height="16" rx="3" stroke={stroke} strokeWidth="1.7" />
        <path d="M3.5 9H20.5" stroke={stroke} strokeWidth="1.7" />
        <circle cx="7" cy="6.5" r="0.9" fill={stroke} />
        <circle cx="10" cy="6.5" r="0.9" fill={stroke} />
        <path d="M8.5 14.5L11 12L13.5 14.5L16 12" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 8L4 12L8 16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 8L20 12L16 16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.5 6L10.5 18" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 17L10 11L13.5 14.5L20 7.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7.5H20V12.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServicesLandingClient({
  initialServices = [],
}: {
  initialServices?: ServiceItemData[];
} = {}) {
  const { data, loading } = useAllServices();
  const { data: clientsData } = useAllClientsWeb();
  const { data: teamData } = useAllActiveTeamMember();
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [isProcessPaused, setIsProcessPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || isProcessPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [reduceMotion, isProcessPaused]);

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
    return sortMainServices(mains.length > 0 ? mains : all);
  }, [rawServices]);

  const allClients = useMemo(
    () => (clientsData?.getAllClientsWeb ?? []).filter((c) => c.slug),
    [clientsData]
  );

  const allServicesList = useMemo(
    () => rawServices.filter((s) => s.status !== false),
    [rawServices]
  );

  const trustedBrands = useMemo(
    () =>
      allClients.map((client, idx) => ({
        key: client.id || `${client.slug}-${idx}`,
        label: client.projectName?.trim() || "Client",
        logoUrl: buildCdnUrl(
          client.projectLogoTransparent ||
            client.projectLogo ||
            client.blackAndWhiteLogo?.logo
        ),
        slug: client.slug || null,
        bgColor: client.clientColorTheme || null,
      })),
    [allClients]
  );

  const teamMembers = useMemo(() => {
    const allMembers = teamData?.getAllActiveTeamMember ?? [];
    if (allMembers.length === 0) return [];

    const expertIds = new Set<string>();
    const expertNames = new Set<string>();

    for (const svc of allServicesList) {
      for (const ref of svc.expert ?? []) {
        if (ref?.value?.trim()) expertIds.add(ref.value.trim());
        if (ref?.label?.trim()) {
          expertNames.add(ref.label.trim().toLowerCase());
        }
      }
    }

    if (expertIds.size === 0 && expertNames.size === 0) return [];

    return allMembers
      .filter((m) => {
        if (!m.slug) return false;
        const idMatch = Boolean(m.id && expertIds.has(m.id));
        const nameMatch = Boolean(
          m.memberName && expertNames.has(m.memberName.trim().toLowerCase())
        );
        return idMatch || nameMatch;
      })
      .sort(compareTeamMembers);
  }, [teamData, allServicesList]);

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
            Built to Solve,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Designed to Scale.
          </span>
        </h1>
        <p className="max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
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
              const capabilityTags = (service.capabilities ?? [])
                .map((c) => c.label?.trim())
                .filter((label): label is string => Boolean(label));

              const childSubServices = allServicesList.filter(
                (s) => s.parentCategory?.id === service.id
              );
              const matchedClients = matchClientsForServiceCard(
                service,
                childSubServices,
                allClients
              );

              return (
                <div
                  key={service.id}
                  className={`group flex flex-col justify-between rounded-[20px] border border-[#e2dcd0] bg-gradient-to-br ${gradient} p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)] md:p-7`}
                >
                  <div>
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
                      className="group/link inline-flex items-center gap-2 text-[14px] font-semibold text-[#111218] transition hover:opacity-70"
                    >
                      <span>View Service</span>
                      <FaArrowRight className="size-3.5" />
                    </Link>

                    {matchedClients.length > 0 && (
                      <Link
                        href="/case-studies"
                        className="flex items-center gap-2 transition-opacity hover:opacity-80"
                      >
                        <div className="flex -space-x-1.5">
                          {matchedClients.slice(0, 3).map((cl, cIdx) => {
                            const logo = buildCdnUrl(
                              cl.projectLogoTransparent || cl.projectLogo
                            );
                            const fallbackTints = ["#E8F2FF", "#FDEAF2", "#E9F7EF"];
                            const rawTheme = cl.clientColorTheme?.trim().toLowerCase();
                            const hasCustomBg =
                              rawTheme &&
                              rawTheme !== "#ffffff" &&
                              rawTheme !== "#fff" &&
                              rawTheme !== "white";
                            return (
                              <span
                                key={cl.id}
                                className="flex size-[26px] items-center justify-center overflow-hidden rounded-full border-[1.5px] border-white ring-1 ring-black/10 shadow-[0_2px_6px_-2px_rgba(17,17,17,0.18)]"
                                style={{
                                  zIndex: 3 - cIdx,
                                  backgroundColor: hasCustomBg
                                    ? cl.clientColorTheme!
                                    : fallbackTints[cIdx % fallbackTints.length],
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
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Modern Animated Pastel Process Section */}
      <section className="relative z-10 w-full overflow-hidden border-t border-black/[0.06] bg-white py-[88px] md:py-[104px]">
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center md:mb-14"
          >
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[48px]">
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
          </motion.div>

          {/* Interactive Connected Pipeline Rail (Desktop) */}
          <div
            aria-hidden="true"
            className="relative mx-auto mb-8 hidden max-w-[1080px] items-center justify-between px-14 lg:flex"
          >
            <div className="absolute inset-x-16 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-black/[0.08]">
              <motion.div
                animate={{
                  width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 28 }}
                className="h-full rounded-full bg-[#111111]"
              />
            </div>

            {PROCESS_STEPS.map((step, idx) => {
              const isReached = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={`rail-${step.num}`}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => {
                    setIsProcessPaused(true);
                    setActiveStep(idx);
                  }}
                  onMouseLeave={() => setIsProcessPaused(false)}
                  className={`relative z-10 flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200 hover:scale-105 ${isCurrent
                    ? "border-[#111111] bg-[#111111] text-white shadow-[0_8px_20px_rgba(17,17,17,0.18)]"
                    : "border-black/[0.09] bg-white text-[#555860] shadow-[0_4px_12px_rgba(0,0,0,0.04)]"
                    }`}
                >
                  <span
                    className={`size-1.5 rounded-full transition-colors ${isCurrent
                      ? "bg-white"
                      : isReached
                        ? "bg-[#111111]"
                        : "bg-black/25"
                      }`}
                  />
                  <span>
                    {step.num} · {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 4 Interactive Pastel Bento Process Cards */}
          <div
            onMouseEnter={() => setIsProcessPaused(true)}
            onMouseLeave={() => setIsProcessPaused(false)}
            className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;

              return (
                <motion.article
                  key={step.num}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] border bg-gradient-to-br ${step.gradient} p-6 transition-all duration-300 md:p-7 ${isActive
                    ? "border-[rgba(17,17,17,0.18)] shadow-[0_20px_44px_-16px_rgba(17,17,17,0.13)]"
                    : "border-[rgba(17,17,17,0.06)] hover:border-[rgba(17,17,17,0.14)] hover:shadow-[0_14px_32px_-14px_rgba(17,17,17,0.09)]"
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <motion.div
                        animate={
                          reduceMotion
                            ? undefined
                            : { scale: isActive ? 1.06 : 1 }
                        }
                        transition={{ duration: 0.3 }}
                        className={`flex size-10 items-center justify-center rounded-full border transition-colors duration-300 ${isActive
                          ? "border-[#111111] bg-[#111111] text-white shadow-[0_8px_18px_rgba(17,17,17,0.18)]"
                          : "border-black/[0.08] bg-white/85 text-[#111218]"
                          }`}
                      >
                        <ProcessStageIcon index={idx} />
                      </motion.div>

                      <span className="text-[13px] font-bold tabular-nums text-[#757882]">
                        {step.num}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[21px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#111111]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[22.5px] text-[#494c52]">
                      {step.description}
                    </p>
                  </div>

                  {/* Deliverable Highlight Chips matching Services cards */}
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[rgba(17,17,17,0.07)] pt-4">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[rgba(17,17,17,0.08)] bg-white/80 px-2.5 py-1 text-[11.5px] font-medium text-[#333333]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trusted By Brands / Case Studies Logos Slider (matching Service Detail design) */}
      <TrustedBrandsSlider
        brands={trustedBrands}
        heading="Trusted By Brands,"
        subHeading="Chosen for Performance."
      />

      {/* Testimonials Slider (matching Case Study detail card design) */}
      <ClientTestimonialsSlider />

      {/* Team Section (matching Service Detail card grid design) */}
      {teamMembers.length > 0 && (
        <section
          id="service-team"
          className="relative z-10 mx-auto max-w-[1440px] scroll-mt-[112px] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">
                The People Behind,
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                Every Winning Campaign.
              </span>
            </h2>
          </div>

          <TeamCardsSlider
            members={teamMembers.map((member) => ({
              id: member.id,
              slug: member.slug,
              name: member.memberName?.trim() || "Team Member",
              designation: member.memberDesignation,
              img: buildCdnUrl(member.memberCover || member.memberAvatar),
            }))}
          />

          <div className="mt-10 flex justify-center">
            <ActionPill href="/team">View Full Team</ActionPill>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <FaqSection borderTop />

      {/* Build for the AI Era Contact Form */}
      <BuildForAiEraContactSection />
    </div>
  );
}
