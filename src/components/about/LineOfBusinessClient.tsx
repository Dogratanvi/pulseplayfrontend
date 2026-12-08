"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";

interface VentureItem {
  name: string;
  tagline: string;
  logo: string;
  color: string;
  url: string;
  top: number;
  centerY: number;
  delaySeconds: number;
}

const VENTURES: VentureItem[] = [
  {
    name: "Thrico",
    tagline: "White-label platform to build your own branded community.",
    logo: "/images/about/thrico.png",
    color: "#1e429f",
    url: "https://thrico.com",
    top: 50,
    centerY: 102,
    delaySeconds: 0,
  },
  {
    name: "PulsePlay Films",
    tagline: "AI-powered cinematic storytelling for brands.",
    logo: "/images/about/pulseplay-films.png",
    color: "#a81645",
    url: "https://pulseplayfilms.com",
    top: 170,
    centerY: 222,
    delaySeconds: 1.5,
  },
  {
    name: "Himalayas Digital",
    tagline: "Free classified ads across Himachal Pradesh.",
    logo: "/images/about/himalayas-digital.png",
    color: "#0f6655",
    url: "https://himalayas.digital",
    top: 290,
    centerY: 342,
    delaySeconds: 3,
  },
  {
    name: "Pulse100x",
    tagline: "Full-stack delivery partner for digital agencies.",
    logo: "/images/about/pulse100x.png",
    color: "#91400d",
    url: "https://pulse100x.com",
    top: 410,
    centerY: 462,
    delaySeconds: 4.5,
  },
  {
    name: "PulsePlay Academy",
    tagline: "Live-projects-based digital skills courses in Dharamshala.",
    logo: "/images/about/pulseplay-academy.png",
    color: "#3f6212",
    url: "https://pulseplayacademy.com",
    top: 530,
    centerY: 582,
    delaySeconds: 6,
  },
  {
    name: "Thriving Communities",
    tagline: "Podcast network and community platform for creators.",
    logo: "/images/about/thriving-communities.png",
    color: "#5b21b6",
    url: "https://thrivingcommunities.co",
    top: 650,
    centerY: 702,
    delaySeconds: 7.5,
  },
];

interface MobileGeometry {
  width: number;
  height: number;
  connectors: string[];
  borders: string[];
}

function DesktopSideFan() {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () => {
      const next = Math.min(1, el.clientWidth / 1280);
      setScale(next > 0 ? next : 1);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const allPaths = VENTURES.map(
    (v) => `M230 402 C480 402 450 ${v.centerY} 640 ${v.centerY}`
  ).join(" ");

  return (
    <div ref={outerRef} className="hidden w-full max-w-[1280px] lg:block">
      <div
        className="relative mx-auto overflow-visible"
        style={{
          width: `${1280 * scale}px`,
          height: `${800 * scale}px`,
        }}
      >
        <div
          className="relative h-[800px] w-[1280px] origin-top-left overflow-hidden text-[#14161c]"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Back dotted connectors & animated color reveal */}
          <svg
            width="1280"
            height="800"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0"
            fill="none"
          >
            <defs>
              <mask
                id="sidefan-reveal-desktop"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1280"
                height="800"
              >
                <g stroke="#ffffff" strokeWidth="12">
                  {VENTURES.map((v) => (
                    <path
                      key={v.name}
                      className="sidefan-fill"
                      style={{ animationDelay: `${v.delaySeconds}s` }}
                      pathLength={100}
                      d={`M230 402 C480 402 450 ${v.centerY} 640 ${v.centerY}`}
                    />
                  ))}
                </g>
              </mask>
            </defs>

            <g
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="0 6"
            >
              <path stroke="#9ca3af" d={allPaths} />
              <g mask="url(#sidefan-reveal-desktop)">
                {VENTURES.map((v) => (
                  <path
                    key={v.name}
                    stroke={v.color}
                    d={`M230 402 C480 402 450 ${v.centerY} 640 ${v.centerY}`}
                  />
                ))}
              </g>
            </g>
          </svg>

          {/* Left PulsePlay Digital Hub */}
          <div
            aria-hidden="true"
            className="absolute left-[80px] top-[252px] h-[300px] w-[300px] rounded-full bg-white"
          />
          <img
            src="/images/about/pd-ring.png"
            alt=""
            aria-hidden="true"
            className="sidefan-spin pointer-events-none absolute left-[71.7px] top-[241.8px] h-[328px] w-[320px] select-none"
          />
          <img
            src="/images/about/pd-icon.png"
            alt="PulsePlay Digital icon"
            className="pointer-events-none absolute left-[71.7px] top-[241.8px] h-[328px] w-[320px] select-none"
          />

          {/* 6 Venture Row Cards */}
          {VENTURES.map((v) => (
            <article
              key={v.name}
              style={{ top: `${v.top}px` }}
              className="absolute left-[640px] box-border flex h-[104px] w-[600px] items-center gap-[18px] rounded-[18px] border border-[#e6e9f0] bg-white px-[20px] shadow-[0_8px_24px_rgba(20,30,60,0.08)]"
            >
              <img
                src={v.logo}
                alt={`${v.name} logo`}
                className="h-[76px] w-[130px] shrink-0 object-contain"
              />
              <p className="m-0 flex-1 text-[13.5px] leading-[1.55] text-[#464b57]">
                {v.tagline}
              </p>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${v.name}`}
                className="shrink-0 whitespace-nowrap text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
              >
                Visit Website
              </a>
            </article>
          ))}

          {/* Front animated colored border trace */}
          <svg
            width="1280"
            height="800"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0"
            fill="none"
            strokeWidth="1"
          >
            {VENTURES.map((v) => {
              const r = 18;
              const x = 640;
              const y = v.top;
              const w = 600;
              const h = 104;
              const d = `M${x} ${v.centerY} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} Z`;
              return (
                <path
                  key={v.name}
                  className="sidefan-edge"
                  style={{ animationDelay: `${v.delaySeconds}s` }}
                  pathLength={100}
                  stroke={v.color}
                  d={d}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}

function MobileSideFan() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [geo, setGeo] = useState<MobileGeometry | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const hub = hubRef.current;
    if (!container || !hub) return;

    const measure = () => {
      const W = container.clientWidth;
      const H = container.offsetHeight;
      if (!W || !H) return;

      const o = container.getBoundingClientRect();
      const h = hub.getBoundingClientRect();
      const sx = W / 2;
      const sy = h.bottom - o.top - 20;
      const ty = sy + 48;
      const R = 18;

      const connectors: string[] = [];
      const borders: string[] = [];

      cardRefs.current.forEach((card) => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        const x = r.left - o.left;
        const y = r.top - o.top;
        const w = r.width;
        const ht = r.height;
        const my = y + ht / 2;
        const rail = x - 16;

        connectors.push(
          `M${sx} ${sy} C${sx} ${ty} ${rail} ${sy} ${rail} ${ty} V${my - 10} Q${rail} ${my} ${rail + 10} ${my} H${x}`
        );
        borders.push(
          `M${x} ${my} V${y + R} A${R} ${R} 0 0 1 ${x + R} ${y} H${x + w - R} A${R} ${R} 0 0 1 ${x + w} ${y + R} V${y + ht - R} A${R} ${R} 0 0 1 ${x + w - R} ${y + ht} H${x + R} A${R} ${R} 0 0 1 ${x} ${y + ht - R} Z`
        );
      });

      setGeo({ width: W, height: H, connectors, borders });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[480px] overflow-hidden px-4 pb-6 pt-2 text-[#14161c] lg:hidden"
    >
      {/* Back dotted rail & animated color reveal */}
      {geo && (
        <svg
          width={geo.width}
          height={geo.height}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 overflow-visible"
          fill="none"
        >
          <defs>
            {geo.connectors.map((d, i) => (
              <mask
                key={VENTURES[i].name}
                id={`sidefan-m-${i}`}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width={geo.width}
                height={geo.height}
              >
                <path
                  className="sidefan-fill"
                  style={{ animationDelay: `${VENTURES[i].delaySeconds}s` }}
                  pathLength={100}
                  d={d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="10"
                />
              </mask>
            ))}
          </defs>

          {geo.connectors.map((d, i) => (
            <path
              key={`base-${VENTURES[i].name}`}
              d={d}
              fill="none"
              stroke="#9ca3af"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="0 6"
            />
          ))}

          {geo.connectors.map((d, i) => (
            <path
              key={`color-${VENTURES[i].name}`}
              d={d}
              mask={`url(#sidefan-m-${i})`}
              fill="none"
              stroke={VENTURES[i].color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="0 6"
            />
          ))}
        </svg>
      )}

      {/* Top Centered Hub */}
      <div
        ref={hubRef}
        className="relative z-10 mx-auto mb-[40px] h-[226px] w-[220px]"
      >
        <i
          aria-hidden="true"
          className="absolute left-[5.7px] top-[7px] block h-[206px] w-[206px] rounded-full bg-white"
        />
        <img
          src="/images/about/pd-ring.png"
          alt=""
          aria-hidden="true"
          className="sidefan-spin pointer-events-none absolute inset-0 h-[226px] w-[220px] select-none"
        />
        <img
          src="/images/about/pd-icon.png"
          alt="PulsePlay Digital icon"
          className="pointer-events-none absolute inset-0 h-[226px] w-[220px] select-none"
        />
      </div>

      {/* 6 Stacked Venture Cards */}
      {VENTURES.map((v, i) => (
        <article
          key={v.name}
          ref={(el) => {
            cardRefs.current[i] = el;
          }}
          className="relative mb-[14px] ml-[28px] rounded-[18px] border border-[#e6e9f0] bg-white px-[16px] pb-[16px] pt-[14px] shadow-[0_8px_24px_rgba(20,30,60,0.08)]"
        >
          <div className="flex items-center justify-between gap-[12px]">
            <img
              src={v.logo}
              alt={`${v.name} logo`}
              className="h-[60px] w-[120px] object-contain object-left"
            />
            <a
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${v.name}`}
              className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-[4px] text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
            >
              Visit Website
            </a>
          </div>
          <p className="mt-[8px] text-[14px] leading-[1.6] text-[#464b57]">
            {v.tagline}
          </p>
        </article>
      ))}

      {/* Front animated colored border trace */}
      {geo && (
        <svg
          width={geo.width}
          height={geo.height}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 overflow-visible"
          fill="none"
          strokeWidth="1"
        >
          {geo.borders.map((d, i) => (
            <path
              key={VENTURES[i].name}
              className="sidefan-edge"
              style={{ animationDelay: `${VENTURES[i].delaySeconds}s` }}
              pathLength={100}
              stroke={VENTURES[i].color}
              d={d}
            />
          ))}
        </svg>
      )}
    </div>
  );
}

export function LineOfBusinessClient() {
  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Shared ambient pastel radial glow background */}
      <AmbientPastelBg />

      <section
        aria-labelledby="ventures-heading"
        className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-center px-4 pb-16 pt-14 md:px-6 md:pb-24 md:pt-20"
      >
        {/* Page Header */}
        <Reveal
          variant="up"
          immediate
          className="flex max-w-[780px] flex-col items-center gap-[16px] text-center"
        >
          <h1 id="ventures-heading" className="text-[#111111]">
            <span className="block text-[36px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[48px] xl:text-[54px]">
              Our Lines of Business,
            </span>
            <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.12] md:text-[50px] xl:text-[56px]">
              Ventures &amp; Platforms
            </span>
          </h1>
          <p className="max-w-[650px] text-[16px] font-normal leading-[27px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            Explore the diverse portfolio of digital brands, creative studios,
            media platforms, and growth initiatives built under PulsePlay
            Digital.
          </p>
        </Reveal>

        {/* Side-Fan Ventures Section (Desktop + Mobile) */}
        <div className="mt-8 flex w-full justify-center md:mt-10">
          <DesktopSideFan />
          <MobileSideFan />
        </div>
      </section>
    </div>
  );
}
