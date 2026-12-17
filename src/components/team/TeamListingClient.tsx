"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useAllActiveTeamMember } from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { compareTeamMembers } from "@/components/home/TeamSection";
import { buildCdnUrl } from "@/lib/media";

export interface Team3DCardProps {
  slug?: string | null;
  name: string;
  designation?: string | null;
  img: string;
  index: number;
}

export function Team3DCard({
  slug,
  name,
  designation,
  img,
  index,
}: Team3DCardProps) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Normalized pointer coordinates (-0.5 to 0.5)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  // Pixel coordinates for specular glare
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [13, -13]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-13, 13]),
    springConfig
  );
  // Subtle parallax shift on the photo layer (clamped so top of head never clips)
  const imgX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [6, -6]),
    springConfig
  );
  const imgY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [6, 0]),
    springConfig
  );

  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.34), rgba(255,255,255,0.06) 42%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    pointerX.set(relX - 0.5);
    pointerY.set(relY - 0.5);
    glareX.set(relX * 100);
    glareY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <motion.li
      style={{ perspective: 1100 }}
      initial={
        reduceMotion ? undefined : { opacity: 0, y: 34, rotateX: 12, scale: 0.96 }
      }
      whileInView={
        reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0, scale: 1 }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
              }
        }
        className="group relative aspect-[4/4.85] w-full rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_28px_60px_rgba(0,0,0,0.22)]"
      >
        {(() => {
          const inner = (
            <>
              {/* Clipped background portrait + gradient scrim + glare */}
              <div className="absolute inset-0 overflow-hidden rounded-[16px] bg-[#ebe6df] ring-1 ring-black/[0.06]">
                {img ? (
                  <motion.img
                    src={img}
                    alt={name}
                    loading="lazy"
                    style={reduceMotion ? undefined : { x: imgX, y: imgY }}
                    className="size-full origin-top object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#ece7df] to-[#dcd5c9] text-[36px] font-bold text-[#111111]/30">
                    {name.slice(0, 1).toUpperCase()}
                  </div>
                )}

                {/* Smooth dark bottom gradient matching Figma design */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/85 via-black/40 to-transparent transition-opacity duration-300 group-hover:from-black/90"
                />

                {/* Dynamic 3D specular glare following cursor */}
                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glareBg }}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
              </div>

              {/* Floating top-right profile arrow (pops forward in 3D space) */}
              {slug && (
                <div
                  style={
                    reduceMotion ? undefined : { transform: "translateZ(34px)" }
                  }
                  className="pointer-events-none absolute right-3.5 top-3.5 flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M3.5 10.5L10.5 3.5M10.5 3.5H5.25M10.5 3.5V8.75"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}

              {/* Floating 3D text overlay matching Figma layout */}
              <div
                style={
                  reduceMotion ? undefined : { transform: "translateZ(38px)" }
                }
                className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-4 pt-8 text-left"
              >
                <p className="text-[15.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] md:text-[16.5px]">
                  {name}
                </p>
                {designation && (
                  <p className="mt-0.5 line-clamp-2 text-[12px] font-normal leading-[1.35] text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] md:text-[12.5px]">
                    {designation}
                  </p>
                )}
              </div>
            </>
          );

          return slug ? (
            <Link
              href={`/team/${slug}`}
              className="relative block size-full rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              style={reduceMotion ? undefined : { transformStyle: "preserve-3d" }}
            >
              {inner}
            </Link>
          ) : (
            <div
              className="relative block size-full rounded-[16px]"
              style={reduceMotion ? undefined : { transformStyle: "preserve-3d" }}
            >
              {inner}
            </div>
          );
        })()}
      </motion.div>
    </motion.li>
  );
}

export function TeamListingClient() {
  const { data, loading } = useAllActiveTeamMember();

  const members = useMemo(
    () =>
      [...(data?.getAllActiveTeamMember ?? [])]
        .filter((m) => m.slug)
        .sort(compareTeamMembers),
    [data]
  );

  return (
    <div className="relative w-full overflow-hidden bg-white">
      <AmbientPastelBg />

      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[20px] px-6 pb-12 pt-10 text-center md:px-10 md:pt-14">
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            The People Behind the Vision,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            The Minds Behind the Magic.
          </span>
        </h1>
        <p className="max-w-[820px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Meet the strategists, creators, designers, and technologists bringing
          ideas to life. A diverse team united by creativity, innovation, and a
          shared ambition to build what&apos;s next.
        </p>
      </section>

      <section className="relative z-10 mx-auto max-w-[1320px] px-6 pb-[110px] pt-4 md:px-10">
        {loading && members.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/4.85] w-full animate-pulse rounded-[16px] bg-[#eae4d8]"
              />
            ))}
          </div>
        ) : members.length === 0 ? (
          <p className="py-20 text-center text-[16px] text-[#6f6f6f]">
            Team profiles will appear here once they are published.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {members.map((member, index) => (
              <Team3DCard
                key={member.id}
                slug={member.slug!}
                name={member.memberName?.trim() || "Team member"}
                designation={member.memberDesignation}
                img={buildCdnUrl(member.memberCover || member.memberAvatar)}
                index={index}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
