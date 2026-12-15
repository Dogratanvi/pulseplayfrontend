"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAllActiveTeamMember } from "@/apollo/actions";
import type { BackendTeamMember } from "@/apollo/queries";
import { Reveal } from "./Reveal";
import { ThreeAvatar } from "./ThreeAvatar";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  featuredImage: string;
  glbPath?: string;
  slug?: string;
}

const CANONICAL_MEMBER_ORDER = [
  "deepak-rai",
  "shruti-thapa-rai",
  "anup-rai",
  "ranjeet-sharma",
  "jayant-mendjogi",
  "sushil-katoch",
  "rahul-guleria",
  "akshay-rana",
  "bhupinder-pal-singh",
  "tanvi-dogra",
  "vishal-suman",
  "sachin-thakur",
  "karan-deep",
  "arti-devi",
  "pankaj-verma",
  "eshant-rana",
  "neeraj-mishra",
  "sujata-rai",
  "ajay-singh-pathania",
  "aanchal-dhiman",
  "manav-bisht",
] as const;

const CANONICAL_PRIORITY_BY_KEY: Record<string, number> = Object.fromEntries(
  CANONICAL_MEMBER_ORDER.flatMap((slug, index) => [
    [slug, index],
    [slug.replace(/-/g, " "), index],
  ])
);

const STATIC_AVATAR_GLB_BY_KEY: Record<string, string> = {
  "deepak-rai": "/avatar/deepakRaiAvatar.glb",
  "deepak rai": "/avatar/deepakRaiAvatar.glb",
  "shruti-thapa-rai": "/avatar/ShrutiRai.glb",
  "shruti thapa rai": "/avatar/ShrutiRai.glb",
  "anup-rai": "/avatar/anupRai.glb",
  "anup rai": "/avatar/anupRai.glb",
  "jayant-mendjogi": "/avatar/JayantMendjogi.glb",
  "jayant mendjogi": "/avatar/JayantMendjogi.glb",
  "sushil-katoch": "/avatar/sushilKatoch.glb",
  "sushil katoch": "/avatar/sushilKatoch.glb",
  "tanvi-dogra": "/avatar/tanviDogra.glb",
  "tanvi dogra": "/avatar/tanviDogra.glb",
  "vishal-suman": "/avatar/Vishal.glb",
  "vishal suman": "/avatar/Vishal.glb",
  "sachin-thakur": "/avatar/sachinThakur.glb",
  "sachin thakur": "/avatar/sachinThakur.glb",
  "karan-deep": "/avatar/karanNewGlb.glb",
  "karan deep": "/avatar/karanNewGlb.glb",
  "arti-devi": "/avatar/AartiKoundal.glb",
  "arti devi": "/avatar/AartiKoundal.glb",
  "pankaj-verma": "/avatar/pankajVerma.glb",
  "pankaj verma": "/avatar/pankajVerma.glb",
  "eshant-rana": "/avatar/eshantRana.glb",
  "eshant rana": "/avatar/eshantRana.glb",
  "neeraj-mishra": "/avatar/neerajNew.glb",
  "neeraj mishra": "/avatar/neerajNew.glb",
  "sujata-rai": "/avatar/sujataRai.glb",
  "sujata rai": "/avatar/sujataRai.glb",
  "ajay-singh-pathania": "/avatar/ajay.glb",
  "ajay singh pathania": "/avatar/ajay.glb",
  "aanchal-dhiman": "/avatar/anchal.glb",
  "aanchal dhiman": "/avatar/anchal.glb",
  "manav-bisht": "/avatar/manav.glb",
  "manav bisht": "/avatar/manav.glb",
};

function buildCdnUrl(path?: string | null): string {
  const trimmed = path?.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const base = (
    process.env.NEXT_PUBLIC_IMG ||
    "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/"
  ).replace(/\/+$/, "");
  return `${base}/${trimmed.replace(/^\/+/, "")}`;
}

function stripHtml(html?: string | null): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function resolveGlbPath(slug?: string | null, name?: string | null): string | undefined {
  const slugKey = slug?.trim().toLowerCase();
  if (slugKey && STATIC_AVATAR_GLB_BY_KEY[slugKey]) {
    return STATIC_AVATAR_GLB_BY_KEY[slugKey];
  }
  const nameKey = name?.trim().toLowerCase();
  if (nameKey && STATIC_AVATAR_GLB_BY_KEY[nameKey]) {
    return STATIC_AVATAR_GLB_BY_KEY[nameKey];
  }
  return undefined;
}

function getMemberPriority(member: BackendTeamMember): number {
  const slugKey = member.slug?.trim().toLowerCase().replace(/[\s_]+/g, "-");
  if (slugKey && slugKey in CANONICAL_PRIORITY_BY_KEY) {
    return CANONICAL_PRIORITY_BY_KEY[slugKey];
  }
  const nameKey = member.memberName?.trim().toLowerCase().replace(/\s+/g, " ");
  if (nameKey && nameKey in CANONICAL_PRIORITY_BY_KEY) {
    return CANONICAL_PRIORITY_BY_KEY[nameKey];
  }
  return Number.POSITIVE_INFINITY;
}

function parseJoiningTimestamp(dateValue?: string | null): number {
  const trimmed = dateValue?.trim();
  if (!trimmed) return Number.POSITIVE_INFINITY;
  const parsed = /^\d+$/.test(trimmed) ? Number(trimmed) : Date.parse(trimmed);
  return Number.isFinite(parsed) ? parsed : Number.POSITIVE_INFINITY;
}

export function compareTeamMembers(a: BackendTeamMember, b: BackendTeamMember): number {
  const priorityDiff = getMemberPriority(a) - getMemberPriority(b);
  if (priorityDiff !== 0) return priorityDiff;

  const joiningDiff =
    parseJoiningTimestamp(a.memberDateOfJoinnng) -
    parseJoiningTimestamp(b.memberDateOfJoinnng);
  if (joiningDiff !== 0) return joiningDiff;

  const sortA = a.sort ?? Number.POSITIVE_INFINITY;
  const sortB = b.sort ?? Number.POSITIVE_INFINITY;
  return sortA - sortB;
}

export function TeamSection() {
  const { data, loading } = useAllActiveTeamMember();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    );
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const members: TeamMember[] = useMemo(() => {
    const sorted = [...(data?.getAllActiveTeamMember ?? [])].sort(
      compareTeamMembers
    );
    return sorted.map((member) => {
      const name = member.memberName?.trim() || "Team Member";
      const avatarImg = buildCdnUrl(member.memberCover || member.memberAvatar);
      const featuredImg = buildCdnUrl(member.memberAvatar || member.memberCover);
      return {
        id: member.id,
        name,
        role: member.memberDesignation?.trim() || "",
        bio: stripHtml(member.memberDescription) || stripHtml(member.shortDescription),
        avatar: avatarImg,
        featuredImage: featuredImg,
        glbPath: resolveGlbPath(member.slug, name),
        slug: member.slug?.trim() || undefined,
      };
    });
  }, [data]);

  const safeIndex = selectedIndex < members.length ? selectedIndex : 0;
  const current = members[safeIndex];

  const selectMember = (idx: number) => {
    if (members.length === 0) return;
    const wrapped = (idx + members.length) % members.length;
    setSelectedIndex(wrapped);
    const btn = sliderRef.current?.querySelector<HTMLButtonElement>(
      `[data-member-idx="${wrapped}"]`
    );
    btn?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const scrollDock = (dir: -1 | 1) => {
    sliderRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative w-full overflow-hidden bg-[#fdf6f0] py-[80px] xl:py-[104px]"
    >
      <div className="relative mx-auto flex w-full max-w-[1840px] flex-col items-center gap-[40px] px-5 md:px-10 xl:px-14">
        <Reveal
          variant="up"
          className="flex max-w-[860px] flex-col items-center gap-[14px] text-center"
        >
          <h2 id="team-heading" className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[44px] xl:text-[50px]">
              The People Behind the Vision,
            </span>
            <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[46px] xl:text-[52px]">
              The Minds Behind the Magic.
            </span>
          </h2>
          <p className="max-w-[740px] text-[15.5px] font-normal leading-[26px] text-[#6f6f6f] md:text-[17px] md:leading-[28px]">
            Meet the strategists, creators, designers, and technologists
            bringing ideas to life. A diverse team united by creativity,
            innovation, and a shared ambition to build what&apos;s next.
          </p>
        </Reveal>

        {current ? (
          <>
            {/* Featured team member — full spacious width, no side arrows */}
            <Reveal
              variant="card"
              delay={100}
              className="w-full max-w-[1440px]"
            >
              <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.35fr_0.65fr] lg:gap-16">
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] md:text-[42px]">
                      {current.name}
                    </h3>
                    {current.role && (
                      <p className="mt-1.5 text-[16px] font-medium text-[#555555]">
                        {current.role}
                      </p>
                    )}
                  </div>
                  {current.bio && (
                    <p className="max-w-[760px] text-[15.5px] font-normal leading-[27px] text-[#555555] md:text-[16.5px] md:leading-[29px]">
                      {current.bio}
                    </p>
                  )}
                  <a
                    href={current.slug ? `/team/${current.slug}` : "/team"}
                    className="group mt-1 inline-flex w-fit items-center gap-1.5 text-[14.5px] font-semibold text-[#111111] underline-offset-4 hover:underline"
                  >
                    <span>View {current.name}&rsquo;s profile</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </div>

                <div className="relative z-10 flex justify-center md:-mb-6">
                  {isDesktop ? (
                    <ThreeAvatar
                      glbPath={current.glbPath}
                      fallbackImage={current.featuredImage}
                      name={current.name}
                    />
                  ) : (
                    <div className="flex h-[340px] w-full max-w-[320px] items-center justify-center">
                      {current.featuredImage && (
                        <img
                          src={current.featuredImage}
                          alt={current.name}
                          className="h-full w-auto object-contain"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Full-width bottom team row with left/right arrows */}
            <Reveal variant="up" delay={160} className="w-full">
              <div className="relative hidden w-full items-center gap-4 rounded-full border border-black/[0.05] bg-white/95 px-4 py-4 shadow-[0_12px_36px_rgba(0,0,0,0.06)] backdrop-blur-md md:flex lg:px-5">
                <button
                  type="button"
                  aria-label="Scroll team members left"
                  onClick={() => scrollDock(-1)}
                  className="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-xs transition hover:border-black/25 hover:bg-[#111111] hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M10 3.5L5.5 8l4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div
                  ref={sliderRef}
                  className="flex flex-1 items-start gap-8 overflow-x-auto px-3 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-10"
                >
                  {members.map((member, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        data-member-idx={idx}
                        title={member.name}
                        aria-label={`Select ${member.name}`}
                        aria-pressed={active}
                        onClick={() => selectMember(idx)}
                        className="group flex shrink-0 cursor-pointer flex-col items-center gap-2 text-center transition-transform"
                      >
                        <span
                          className={`size-[58px] overflow-hidden rounded-full bg-[#f3eee8] transition-all duration-200 ${
                            active
                              ? "scale-105 ring-2 ring-[#111111] ring-offset-2 ring-offset-white"
                              : "ring-1 ring-black/[0.08] opacity-85 group-hover:scale-105 group-hover:opacity-100"
                          }`}
                        >
                          {member.avatar && (
                            <img
                              src={member.avatar}
                              alt={member.name}
                              className="size-full object-cover object-top"
                            />
                          )}
                        </span>
                        <span
                          className={`whitespace-nowrap text-[10.5px] tracking-[0.04em] uppercase transition-colors ${
                            active
                              ? "font-bold text-[#111111]"
                              : "font-medium text-[#6f6f6f] group-hover:text-[#111111]"
                          }`}
                        >
                          {member.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  aria-label="Scroll team members right"
                  onClick={() => scrollDock(1)}
                  className="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-xs transition hover:border-black/25 hover:bg-[#111111] hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M6 3.5L10.5 8 6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3 rounded-[24px] bg-white/95 p-4 shadow-sm backdrop-blur-sm sm:grid-cols-5 md:hidden">
                {members.map((member, idx) => {
                  const active = idx === safeIndex;
                  const firstName = member.name.split(/\s+/)[0] || member.name;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      title={member.name}
                      aria-label={`Select ${member.name}`}
                      aria-pressed={active}
                      onClick={() => selectMember(idx)}
                      className="flex cursor-pointer flex-col items-center gap-1.5 text-center"
                    >
                      <span
                        className={`size-[52px] overflow-hidden rounded-full border-2 bg-[#f7efe7] transition-transform sm:size-[56px] ${
                          active
                            ? "scale-105 border-[#111111] shadow-sm"
                            : "border-transparent opacity-85 hover:opacity-100"
                        }`}
                      >
                        {(member.avatar || member.featuredImage) && (
                          <img
                            src={member.avatar || member.featuredImage}
                            alt={member.name}
                            className="size-full object-cover object-top"
                          />
                        )}
                      </span>
                      <span
                        className={`max-w-full truncate text-[10.5px] uppercase leading-tight ${
                          active
                            ? "font-semibold text-[#111111]"
                            : "font-medium text-[#6f6f6f]"
                        }`}
                      >
                        {firstName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </>
        ) : (
          loading && (
            <div className="flex h-[360px] w-full max-w-[1040px] items-center justify-center">
              <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
            </div>
          )
        )}
      </div>
    </section>
  );
}

