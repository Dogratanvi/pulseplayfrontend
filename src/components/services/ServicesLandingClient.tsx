"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAllClientsWeb, useAllServices } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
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

export function ServicesLandingClient() {
  const { data, loading } = useAllServices();
  const { data: clientsData } = useAllClientsWeb();
  const [openFaq, setOpenFaq] = useState(0);

  const mainServices = useMemo(() => {
    const all = (data?.getAllServices ?? []).filter(
      (s) => s.status !== false && s.slug
    );
    const mains = all.filter((svc) => !svc.parentCategory?.id);
    return mains.length > 0 ? mains : all;
  }, [data]);

  const allClients = useMemo(
    () => (clientsData?.getAllClientsWeb ?? []).filter((c) => c.slug),
    [clientsData]
  );

  const allServicesList = useMemo(
    () => (data?.getAllServices ?? []).filter((s) => s.status !== false),
    [data]
  );

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-center gap-[20px] px-6 pb-12 pt-10 text-center md:pt-14">
        <span className="rounded-full border border-[#e2dcd0] bg-white/85 px-[15px] py-[6px] text-[12px] font-medium tracking-[0.8px] text-[#111218] uppercase backdrop-blur-sm">
          Services
        </span>
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Everything You Need,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Under One Roof.
          </span>
        </h1>
        <p className="max-w-[900px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Digital, creative, technology, and AI capabilities engineered to help
          ambitious brands win attention, convert demand, and scale sustainably
          across every digital ecosystem.
        </p>
        <div className="pt-2">
          <ActionPill href="/#contact" className="px-[28px]">
            Let&apos;s Drive Growth
          </ActionPill>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="relative z-10 mx-auto max-w-[1520px] px-6 pb-20 pt-2">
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
                service.servicesHeading?.trim() ||
                stripHtml(service.servicesPara1) ||
                service.capabilitiesDescription?.trim() ||
                "";
              const coverImg = buildCdnUrl(
                service.servicesCover ||
                  service.servicesImg1 ||
                  service.servicesAvatar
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

                    {/* Main service's own capability tags only (sub-services are shown inside the main service detail page) */}
                    {capabilityTags.length > 0 && (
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
        <div className="mx-auto max-w-[1520px] px-6">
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
