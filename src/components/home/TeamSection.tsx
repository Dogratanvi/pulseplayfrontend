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

  const scrollStrip = (dir: -1 | 1) => {
    sliderRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="w-full bg-[#f7efe7] py-[80px] xl:py-[110px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-[48px] px-6">
        <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
          <h2 id="team-heading" className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
              The People Behind the Vision,
            </span>
            <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
              The Minds Behind the Magic.
            </span>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            Meet the strategists, creators, designers, and technologists
            bringing ideas to life. A diverse team united by creativity,
            innovation, and a shared ambition to build what&apos;s next.
          </p>
        </Reveal>

        {current ? (
          <>
            {/* Featured team member */}
            <Reveal variant="card" delay={100} className="w-full max-w-[1040px]">
              <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-[28px] font-semibold leading-[1.2] text-[#111111]">
                      {current.name}
                    </h3>
                    {current.role && (
                      <p className="mt-1 text-[16px] font-medium text-[#6f6f6f]">
                        {current.role}
                      </p>
                    )}
                  </div>
                  {current.bio && (
                    <p className="text-[16px] font-normal leading-[26px] text-[#4a4a4a]">
                      {current.bio}
                    </p>
                  )}
                  <a
                    href={current.slug ? `/team/${current.slug}` : "/team"}
                    className="mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
                  >
                    View {current.name}&rsquo;s profile
                  </a>
                </div>

                <div className="flex justify-center">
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

            {/* Desktop single-row horizontal avatar slider + Mobile all-members grid */}
            <Reveal variant="up" delay={160} className="w-full max-w-[1160px]">
              <div className="relative hidden items-center gap-2 rounded-full bg-white/85 px-3 py-3 shadow-sm backdrop-blur-sm md:flex">
                <button
                  type="button"
                  aria-label="Scroll team avatars left"
                  onClick={() => scrollStrip(-1)}
                  className="flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  ‹
                </button>

                <div
                  ref={sliderRef}
                  className="flex flex-1 items-center gap-3 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {members.map((member, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        title={member.name}
                        aria-label={`Select ${member.name}`}
                        onClick={() => setSelectedIndex(idx)}
                        className={`size-[46px] shrink-0 cursor-pointer overflow-hidden rounded-full border-2 transition-transform hover:scale-110 ${active
                          ? "scale-110 border-[#111111]"
                          : "border-transparent opacity-80 hover:opacity-100"
                          }`}
                      >
                        {member.avatar && (
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="size-full object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  aria-label="Scroll team avatars right"
                  onClick={() => scrollStrip(1)}
                  className="flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  ›
                </button>
              </div>

              <div className="grid grid-cols-4 gap-3 rounded-[24px] bg-white/85 p-4 shadow-sm backdrop-blur-sm sm:grid-cols-5 md:hidden">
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
                      onClick={() => setSelectedIndex(idx)}
                      className="flex cursor-pointer flex-col items-center gap-1.5 text-center"
                    >
                      <span
                        className={`size-[52px] overflow-hidden rounded-full border-2 bg-[#f7efe7] transition-transform sm:size-[56px] ${active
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
                        className={`max-w-full truncate text-[11px] leading-tight ${active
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

