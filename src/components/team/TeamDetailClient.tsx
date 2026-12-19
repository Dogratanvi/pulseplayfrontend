"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  useBlogsByMember,
  useMemoriesByMember,
  useProjectsByMember,
  useTeamMemberBySlug,
} from "@/apollo/actions";
import type {
  MemberMemory,
  TeamMemberDetail,
  TeamMemberSocial,
} from "@/apollo/queries/team";
import { TiltCard } from "@/components/home/PremiumMotion";
import { BRAND_SOCIAL_ICONS } from "@/components/home/SocialIcons";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight, FaArrowUpRight } from "@/components/shared/FaArrow";
import { resolveGlbPath } from "@/components/home/TeamSection";
import { ThreeAvatar } from "@/components/home/ThreeAvatar";
import {
  buildCdnUrl,
  editorJsToHtml,
  extractYouTubeId,
  formatBlogDate,
  stripHtml,
} from "@/lib/media";

function buildMemoryImageUrl(path?: string | null): string {
  const trimmed = path?.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://pulseplaydigital.sgp1.digitaloceanspaces.com/${trimmed.replace(
    /^\/+/,
    ""
  )}`;
}

function SocialPillButton({
  href,
  label,
  icon,
  index,
  reduceMotion,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  index: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={
        reduceMotion ? undefined : { opacity: 0, scale: 0.65, x: 12 }
      }
      animate={
        reduceMotion ? undefined : { opacity: 1, scale: 1, x: 0 }
      }
      whileHover={
        reduceMotion ? undefined : { scale: 1.14, rotate: -6, y: -2 }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={{
        duration: 0.35,
        delay: 0.12 + index * 0.05,
        type: "spring",
        stiffness: 340,
        damping: 20,
      }}
      className="group/social relative flex size-9 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-[0_6px_18px_rgba(0,0,0,0.18)] ring-1 ring-white/80 backdrop-blur-sm transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
    >
      <span className="pointer-events-none absolute right-11 top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-[#111111]/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 group-hover/social:translate-x-0 group-hover/social:opacity-100">
        {label}
      </span>
      <span className="group flex items-center justify-center">{icon}</span>
    </motion.a>
  );
}

function buildSocialEntries(social?: TeamMemberSocial | null) {
  if (!social) return [];
  const entries: { key: string; href: string; label: string }[] = [];
  if (social.linkedin)
    entries.push({ key: "linkedin", href: social.linkedin, label: "LinkedIn" });
  if (social.instagram)
    entries.push({
      key: "instagram",
      href: social.instagram,
      label: "Instagram",
    });
  if (social.twitter)
    entries.push({ key: "twitter", href: social.twitter, label: "X" });
  if (social.facebook)
    entries.push({ key: "facebook", href: social.facebook, label: "Facebook" });
  if (social.youtube)
    entries.push({ key: "youtube", href: social.youtube, label: "YouTube" });
  if (social.medium)
    entries.push({ key: "medium", href: social.medium, label: "Medium" });
  if (social.dribble)
    entries.push({ key: "dribble", href: social.dribble, label: "Dribbble" });
  if (social.portfolio)
    entries.push({
      key: "portfolio",
      href: social.portfolio,
      label: "Portfolio",
    });
  return entries;
}

function renderSocialGlyph(key: string) {
  return (
    BRAND_SOCIAL_ICONS[key] ?? (
      <FaArrowUpRight className="size-3 text-[#111111]" />
    )
  );
}

function renderPillarIcon(
  key: "imagine" | "design" | "build" | "perform",
  reduceMotion: boolean | null
) {
  switch (key) {
    case "imagine":
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current"
          strokeWidth="1.75"
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.12, 1], rotate: [0, 4, -4, 0] }
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.87c.64.48 1 1.24 1 2.04V16h5v-.09c0-.8.36-1.56 1-2.04A6 6 0 0 0 12 3z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      );
    case "design":
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current"
          strokeWidth="1.75"
          animate={reduceMotion ? undefined : { rotate: [0, -8, 6, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M12 19l7-7 3 3-7 7-3-3z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="11" r="1.5" />
        </motion.svg>
      );
    case "build":
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current"
          strokeWidth="1.75"
          animate={
            reduceMotion ? undefined : { y: [0, -2, 0], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
          <path d="M13 16.5h7M16.5 13v7" strokeLinecap="round" />
        </motion.svg>
      );
    case "perform":
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className="size-5 fill-none stroke-current"
          strokeWidth="1.75"
          animate={
            reduceMotion
              ? undefined
              : { x: [0, 1.5, 0], y: [0, -1.5, 0], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      );
  }
}

const PILLAR_CONFIG = [
  {
    key: "imagine" as const,
    label: "Imagine",
    color: "#FFCD05",
  },
  {
    key: "design" as const,
    label: "Design",
    color: "#00A651",
  },
  {
    key: "build" as const,
    label: "Build",
    color: "#00A2CE",
  },
  {
    key: "perform" as const,
    label: "Perform",
    color: "#EE2A7B",
  },
];

function formatMemberBioHtml(raw?: string | null): string {
  const trimmed = raw?.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("{")) {
    const fromEditor = editorJsToHtml(trimmed);
    if (fromEditor) return fromEditor;
  }
  return trimmed;
}

export function TeamDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useTeamMemberBySlug(slug);
  const member: TeamMemberDetail | null = data?.getOneTeamMemberBySlug ?? null;
  const reduceMotion = useReducedMotion();

  const { data: projectsData } = useProjectsByMember(member?.id);
  const { data: memoriesData } = useMemoriesByMember(member?.id);
  const { data: blogsData } = useBlogsByMember(member?.id);

  const [isDesktop, setIsDesktop] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<MemberMemory | null>(
    null
  );
  const [showMemoryTags, setShowMemoryTags] = useState(true);
  const [playingVideoKeys, setPlayingVideoKeys] = useState<Set<string>>(
    () => new Set()
  );
  const memoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)"
    );
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const projects = useMemo(
    () => (projectsData?.getProjectById ?? []).filter((p) => p?.slug),
    [projectsData]
  );

  const memories = useMemo(
    () => (memoriesData?.getTaggedById ?? []).filter((m) => m?.image),
    [memoriesData]
  );

  const blogs = useMemo(
    () => (blogsData?.getAllBlogByMember ?? []).filter((b) => b?.slug),
    [blogsData]
  );

  const memberVideos = useMemo(
    () => (member?.videos ?? []).filter((v) => v?.url?.trim()),
    [member]
  );

  const ratings = useMemo(() => {
    const r = member?.rating;
    if (!r) return [];
    return PILLAR_CONFIG.filter(
      (item) => typeof r[item.key] === "number" && (r[item.key] ?? 0) > 0
    ).map((item) => ({
      ...item,
      value: Math.min(100, Math.max(0, r[item.key] ?? 0)),
    }));
  }, [member]);

  if (loading && !member) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-6 md:px-10">
        <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!member) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-center justify-center gap-4 px-6 text-center md:px-10">
        <h1 className="text-[28px] font-bold text-[#111111]">
          Team member not found
        </h1>
        <Link
          href="/team"
          className="rounded-full bg-[#111111] px-6 py-2.5 text-[14px] font-medium text-white"
        >
          Back to Team
        </Link>
      </div>
    );
  }

  const name = member.memberName?.trim() || "Team Member";
  const coverUrl = buildCdnUrl(member.memberCover || member.memberAvatar);
  const avatarFallback = buildCdnUrl(member.memberAvatar || member.memberCover);
  const glbPath = resolveGlbPath(member.slug, name);
  const shortText = stripHtml(member.shortDescription);
  const bioHtml = formatMemberBioHtml(member.memberDescription);
  const socials = buildSocialEntries(member.social);
  const dreams = (member.dreams ?? []).filter((d) => d?.trim());
  const interests = (member.interest ?? []).filter((i) => i?.trim());
  const certificates = (member.certificate ?? []).filter((c) => c?.trim());
  const education = member.education?.trim();

  const metaBlocks: { label: string; color: string; value: string }[] = [];
  if (dreams.length > 0) {
    metaBlocks.push({
      label: "DREAMS",
      color: "#FFCD05",
      value: dreams.join(", "),
    });
  }
  if (interests.length > 0) {
    metaBlocks.push({
      label: "INTEREST",
      color: "#00A651",
      value: interests.join(", "),
    });
  }
  if (certificates.length > 0) {
    metaBlocks.push({
      label: "CERTIFICATION",
      color: "#00A2CE",
      value: certificates.join(", "),
    });
  }
  if (education) {
    metaBlocks.push({
      label: "EDUCATION",
      color: "#EE2A7B",
      value: education,
    });
  }

  const scrollMemories = (dir: -1 | 1) => {
    memoriesRef.current?.scrollBy({ left: dir * 310, behavior: "smooth" });
  };

  return (
    <div className="relative w-full bg-white">
      <AmbientPastelBg />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pb-[110px] pt-10 md:px-10 lg:grid-cols-[360px_1fr] lg:gap-14 lg:pt-14 xl:grid-cols-[410px_1fr] xl:gap-20">
        {/* Sticky Left Portrait Card with 3D Interactive Tilt */}
        <aside className="lg:sticky lg:top-[104px] lg:self-start">
          <motion.div
            style={{ transformPerspective: 1100 }}
            initial={
              reduceMotion ? undefined : { opacity: 0, y: 28, rotateY: -6 }
            }
            animate={
              reduceMotion ? undefined : { opacity: 1, y: 0, rotateY: 0 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className="mx-auto aspect-[3/4.2] w-full max-w-[400px] rounded-[24px] bg-[#161618] shadow-[0_24px_60px_rgba(0,0,0,0.16)]">
              <div className="relative size-full">
                {coverUrl && (
                  <img
                    src={coverUrl}
                    alt={name}
                    className="size-full object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent"
                />

                {socials.length > 0 && (
                  <div className="absolute right-4 top-4 z-10 flex flex-col gap-2.5">
                    {socials.map((item, idx) => (
                      <SocialPillButton
                        key={item.key}
                        href={item.href}
                        label={item.label}
                        icon={renderSocialGlyph(item.key)}
                        index={idx}
                        reduceMotion={reduceMotion}
                      />
                    ))}
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white">
                  <p className="text-[22px] font-bold leading-[1.2]">
                    Hey, I&apos;m {name}
                  </p>
                  {shortText && (
                    <p className="mt-2.5 line-clamp-6 text-[12.5px] leading-[1.6] text-white/85">
                      {shortText}
                    </p>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </aside>

        {/* Right Scrolling Content Column */}
        <div className="flex min-w-0 flex-col gap-14">
          {/* Hero Intro + Colored Info Stack + 3D Avatar matching Screenshot */}
          <motion.section
            style={{ transformPerspective: 1100 }}
            initial={
              reduceMotion ? undefined : { opacity: 0, y: 24, rotateX: 5 }
            }
            animate={
              reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="flex flex-col gap-6 pt-2">
              <div>
                <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#111111] md:text-[40px] xl:text-[44px]">
                  {name}
                </h1>
                {member.memberDesignation && (
                  <p className="mt-1.5 text-[14.5px] font-medium text-[#777777] md:text-[15.5px]">
                    {member.memberDesignation}
                  </p>
                )}
              </div>

              {metaBlocks.length > 0 && (
                <div className="flex flex-col gap-5">
                  {metaBlocks.map((block, idx) => (
                    <motion.div
                      key={block.label}
                      initial={
                        reduceMotion ? undefined : { opacity: 0, x: -16 }
                      }
                      animate={
                        reduceMotion ? undefined : { opacity: 1, x: 0 }
                      }
                      transition={{
                        duration: 0.45,
                        delay: 0.1 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <p
                        style={{ color: block.color }}
                        className="text-[11px] font-bold uppercase tracking-[0.06em]"
                      >
                        {block.label}
                      </p>
                      <p className="mt-1 text-[14.5px] font-medium leading-[1.55] text-[#111111] md:text-[15.5px]">
                        {block.value}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 bottom-4 h-12 rounded-full bg-[#00A2CE]/10 blur-2xl"
              />
              {isDesktop ? (
                <div className="flex min-h-[420px] w-full items-center justify-center">
                  <ThreeAvatar
                    glbPath={glbPath}
                    fallbackImage={avatarFallback}
                    name={name}
                  />
                </div>
              ) : (
                avatarFallback && (
                  <div className="flex h-[280px] w-full max-w-[260px] items-center justify-center overflow-hidden rounded-[20px] bg-[#f7efe7] shadow-md">
                    <img
                      src={avatarFallback}
                      alt={name}
                      className="size-full object-cover object-top"
                    />
                  </div>
                )
              )}
            </div>
          </motion.section>

          {/* About Section */}
          {bioHtml && (
            <motion.section
              style={{ transformPerspective: 1100 }}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 28, rotateX: 6 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
              }
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-4"
            >
              <span className="rounded-full border border-black/10 bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#555555]">
                About
              </span>

              <div
                className="prose max-w-none text-[15.5px] leading-[1.8] text-[#4a4a4a] [&_p]:mb-3"
                dangerouslySetInnerHTML={{ __html: bioHtml }}
              />
            </motion.section>
          )}

          {/* Functions Progress Rows matching Figma Color System */}
          {ratings.length > 0 && (
            <motion.section
              style={{ transformPerspective: 1100 }}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 28, rotateX: 6 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
              }
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-4"
            >
              <span className="rounded-full border border-black/10 bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#555555]">
                Functions
              </span>

              <div className="w-full divide-y divide-black/[0.06] border-b border-black/[0.06]">
                {ratings.map((item, idx) => (
                  <motion.div
                    key={item.key}
                    whileHover={
                      reduceMotion ? undefined : { x: 4, scale: 1.005 }
                    }
                    transition={{ duration: 0.2 }}
                    className="group flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        style={{
                          borderColor: item.color,
                          color: item.color,
                        }}
                        className="flex size-11 shrink-0 items-center justify-center rounded-full border-[1.5px] bg-white transition-transform duration-300 group-hover:scale-110"
                      >
                        {renderPillarIcon(item.key, reduceMotion)}
                      </span>
                      <p className="text-[15px] font-medium text-[#222222]">
                        {item.label}
                      </p>
                    </div>

                    <div className="flex w-full items-center gap-3 sm:w-[400px] md:w-[440px]">
                      <div className="h-[8px] flex-1 overflow-hidden rounded-full bg-[#efefef]">
                        <motion.div
                          initial={
                            reduceMotion ? undefined : { width: "0%" }
                          }
                          whileInView={
                            reduceMotion
                              ? undefined
                              : { width: `${item.value}%` }
                          }
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            backgroundColor: item.color,
                            ...(reduceMotion
                              ? { width: `${item.value}%` }
                              : undefined),
                          }}
                          className="h-full rounded-full"
                        />
                      </div>
                      <span
                        style={{ color: item.color }}
                        className="w-10 text-right text-[12px] font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        {item.value}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Work Highlights (3D Client Logo Cards) */}
          {projects.length > 0 && (
            <motion.section
              style={{ transformPerspective: 1100 }}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 28, rotateX: 6 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
              }
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-4"
            >
              <span className="rounded-full border border-black/10 bg-[#fafafa] px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#555555]">
                Work Highlights
              </span>
              <div className="grid w-full grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
                {projects.map((client) => {
                  const logoSrc = buildCdnUrl(
                    client.projectLogoTransparent || client.projectLogo
                  );
                  return (
                    <TiltCard
                      key={client.id}
                      className="rounded-[14px] border border-black/[0.06] shadow-[0_6px_20px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)]"
                    >
                      <Link
                        href={`/case-studies/${client.slug}`}
                        title={client.projectName || "View case study"}
                        className="group flex h-[104px] w-full items-center justify-center p-4"
                        style={{
                          backgroundColor: client.clientColorTheme || "#ffffff",
                        }}
                      >
                        {logoSrc ? (
                          <img
                            src={logoSrc}
                            alt={client.projectName || "Client logo"}
                            className="max-h-[54px] max-w-[132px] object-contain transition-transform duration-300 group-hover:scale-110"
                          />
                        ) : (
                          <span className="text-center text-[14px] font-bold text-[#111111]">
                            {client.projectName}
                          </span>
                        )}
                      </Link>
                    </TiltCard>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* Memories Section with 3D Tilt Photo Cards */}
          {memories.length > 0 && (
            <motion.section
              style={{ transformPerspective: 1100 }}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 28, rotateX: 6 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
              }
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-black/10 bg-[#fafafa] px-3.5 py-1 text-[11.5px] font-medium text-[#555555]">
                  Memories
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Scroll memories left"
                    onClick={() => scrollMemories(-1)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[15px] text-[#555555] transition hover:border-black/30 hover:text-[#111111]"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Scroll memories right"
                    onClick={() => scrollMemories(1)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[15px] text-[#555555] transition hover:border-black/30 hover:text-[#111111]"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div
                ref={memoriesRef}
                className="flex gap-4 overflow-x-auto pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {memories.map((mem, idx) => (
                  <TiltCard
                    key={mem.id || `${mem.image}-${idx}`}
                    className="aspect-square w-[190px] shrink-0 rounded-[14px] bg-[#f3f3f3] shadow-[0_8px_24px_rgba(0,0,0,0.07)] sm:w-[215px]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMemory(mem);
                        setShowMemoryTags(true);
                      }}
                      className="group relative size-full cursor-pointer overflow-hidden text-left"
                    >
                      <img
                        src={buildMemoryImageUrl(mem.image)}
                        alt={mem.caption || `${name} memory`}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {mem.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <p className="line-clamp-2 text-[12px] font-medium text-white">
                            {mem.caption}
                          </p>
                        </div>
                      )}
                    </button>
                  </TiltCard>
                ))}
              </div>
            </motion.section>
          )}

          {/* Video Section (YouTube & Uploaded Videos from teamMember.videos) */}
          {memberVideos.length > 0 && (
            <motion.section
              style={{ transformPerspective: 1100 }}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 28, rotateX: 6 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
              }
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-4"
            >
              <span className="rounded-full border border-black/10 bg-[#fafafa] px-3.5 py-1 text-[11.5px] font-medium text-[#555555]">
                {memberVideos.length === 1 ? "Video" : "Videos"}
              </span>

              <div className="flex w-full flex-col gap-5">
                {memberVideos.map((vid, vIdx) => {
                  const rawUrl = vid.url!.trim();
                  const ytId = extractYouTubeId(rawUrl);
                  const videoKey = `${rawUrl}-${vIdx}`;
                  const isPlaying = playingVideoKeys.has(videoKey);
                  const customThumb = vid.thumbnail?.trim()
                    ? buildCdnUrl(vid.thumbnail)
                    : "";
                  const posterSrc =
                    customThumb ||
                    (ytId
                      ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                      : "");

                  return (
                    <div
                      key={videoKey}
                      className="group relative aspect-video w-full overflow-hidden rounded-[20px] border border-black/[0.07] bg-[#111111] shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
                    >
                      {ytId ? (
                        isPlaying ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                            title={vid.title || `${name} YouTube video`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="size-full border-0"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setPlayingVideoKeys((prev) => {
                                const next = new Set(prev);
                                next.add(videoKey);
                                return next;
                              })
                            }
                            aria-label={`Play ${vid.title || "video"}`}
                            className="relative size-full cursor-pointer text-left"
                          >
                            {posterSrc && (
                              <img
                                src={posterSrc}
                                alt={vid.title || `${name} video thumbnail`}
                                className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            )}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[20px] text-[#111111] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                              ▶
                            </span>
                            {vid.title && (
                              <div className="absolute inset-x-0 bottom-0 p-5">
                                <p className="text-[16px] font-semibold text-white">
                                  {vid.title}
                                </p>
                              </div>
                            )}
                          </button>
                        )
                      ) : (
                        <video
                          src={buildCdnUrl(rawUrl)}
                          poster={posterSrc || undefined}
                          controls
                          playsInline
                          className="size-full object-cover"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* Blogs Authored by Member with 3D Tilt */}
          {blogs.length > 0 && (
            <motion.section
              style={{ transformPerspective: 1100 }}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 28, rotateX: 6 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }
              }
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-4"
            >
              <span className="rounded-full border border-black/10 bg-[#fafafa] px-3.5 py-1 text-[11.5px] font-medium text-[#555555]">
                Insights &amp; Blogs
              </span>
              <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
                {blogs.map((blog) => {
                  const thumb = buildCdnUrl(blog.blogAvatar);
                  return (
                    <TiltCard
                      key={blog.slug}
                      className="rounded-[16px] border border-black/[0.07] bg-white shadow-[0_6px_22px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_18px_40px_rgba(0,0,0,0.09)]"
                    >
                      <Link
                        href={`/blogs/${blog.slug}`}
                        className="group flex h-full flex-col"
                      >
                        {thumb && (
                          <div className="aspect-[16/9] w-full overflow-hidden bg-[#f4f4f4]">
                            <img
                              src={thumb}
                              alt={blog.blogTitle || "Blog cover"}
                              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col justify-between gap-2.5 p-5">
                          <div>
                            {blog.category?.[0]?.label && (
                              <span className="text-[11.5px] font-medium text-[#1a4ca8]">
                                {blog.category[0].label}
                              </span>
                            )}
                            <h3 className="mt-1 line-clamp-2 text-[16px] font-semibold text-[#111111]">
                              {blog.blogTitle}
                            </h3>
                          </div>
                          <div className="flex items-center justify-between text-[12.5px] text-[#777777]">
                            <span>{formatBlogDate(blog.createdAt, blog.id)}</span>
                            <span className="inline-flex items-center gap-1.5 font-medium text-[#111111] group-hover:underline">
                              <span>Read more</span>
                              <FaArrowRight className="size-3" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </TiltCard>
                  );
                })}
              </div>
            </motion.section>
          )}
        </div>
      </div>

      {/* Memory Interactive Tag Lightbox Modal with 3D Scale/Tilt Entrance */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              style={{ transformPerspective: 1200 }}
              initial={
                reduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.92, rotateX: 8 }
              }
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: 1, scale: 1, rotateX: 0 }
              }
              exit={
                reduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.94, rotateX: -6 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[90vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[22px] bg-[#141416] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setShowMemoryTags((v) => !v)}
                  className="cursor-pointer rounded-full bg-white/10 px-3.5 py-1 text-[12px] font-medium text-white transition hover:bg-white/20"
                >
                  {showMemoryTags
                    ? "Hide Tagged Members"
                    : "View Tagged Members"}
                </button>
                <button
                  type="button"
                  aria-label="Close memory modal"
                  onClick={() => setSelectedMemory(null)}
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  ✕
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto p-4">
                <div className="relative inline-block max-h-[70vh]">
                  <img
                    src={buildMemoryImageUrl(selectedMemory.image)}
                    alt={selectedMemory.caption || "Memory"}
                    className="max-h-[68vh] w-auto rounded-[12px] object-contain"
                  />
                  {showMemoryTags &&
                    selectedMemory.member?.map((pin, idx) => {
                      if (
                        typeof pin.top !== "number" ||
                        typeof pin.left !== "number" ||
                        !pin.tag?.memberName
                      ) {
                        return null;
                      }
                      const targetHref = pin.tag.slug
                        ? `/team/${pin.tag.slug}`
                        : undefined;
                      return targetHref ? (
                        <Link
                          key={pin.id || idx}
                          href={targetHref}
                          onClick={() => setSelectedMemory(null)}
                          style={{
                            top: `${pin.top}%`,
                            left: `${pin.left}%`,
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md bg-black/85 px-2.5 py-0.5 text-[11.5px] font-medium text-white shadow ring-1 ring-white/25 transition hover:bg-[#1a4ca8]"
                        >
                          {pin.tag.memberName}
                        </Link>
                      ) : (
                        <span
                          key={pin.id || idx}
                          style={{
                            top: `${pin.top}%`,
                            left: `${pin.left}%`,
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md bg-black/85 px-2.5 py-0.5 text-[11.5px] font-medium text-white shadow ring-1 ring-white/25"
                        >
                          {pin.tag.memberName}
                        </span>
                      );
                    })}
                </div>
              </div>

              {selectedMemory.caption && (
                <div className="border-t border-white/10 px-5 py-3.5 text-center text-[14px] text-white/90">
                  {selectedMemory.caption}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
