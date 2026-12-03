"use client";

import { useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { ThreeAvatar } from "./ThreeAvatar";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  featuredImage: string;
  glbPath?: string;
}

const CDN = "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com";

const DEFAULT_BIO =
  "Deepak works with brands and clients on comprehensive digital strategies and solutions for all things growth. Having lived and worked with brands, clients, organizations like Kraft Foods, J&J, Lenovo, NuSkin, KPMG, Deloitte, IBM, Toyota, Lexus, Honda, others, across India, USA, Europe, UAE, Middle East, South Asia, East Africa; Deepak is passionate about building a world class organization out of Dharamshala, Himachal Pradesh, India serving India and the world. Loves farming, mentoring, teaching and paying it forward.";

const TEAM_MEMBERS: TeamMember[] = [
  { name: "Deepak Rai", role: "Co-Founder & CEO", bio: DEFAULT_BIO, avatar: "/images/home/6dd2c.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Deepak.png`, glbPath: "/avatar/deepakRaiAvatar.glb" },
  { name: "Shruti Thapa Rai", role: "Co-Founder & Head of Support Functions", bio: DEFAULT_BIO, avatar: "/images/home/25810.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Shruti.png`, glbPath: "/avatar/ShrutiRai.glb" },
  { name: "Anup Rai", role: "Head, Creative Production", bio: DEFAULT_BIO, avatar: "/images/home/43cce.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Anup.png`, glbPath: "/avatar/anupRai.glb" },
  { name: "Ranjeet Sharma", role: "Head, Digital Solutions Delivery", bio: DEFAULT_BIO, avatar: "/images/home/f4707.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Ranjeet.png` },
  { name: "Jayant Mendjogi", role: "Head, CX, CRM & Business Processes", bio: DEFAULT_BIO, avatar: "/images/home/5693e.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Baba.png`, glbPath: "/avatar/JayantMendjogi.glb" },
  { name: "Sushil Katoch", role: "Backend Developer", bio: DEFAULT_BIO, avatar: "/images/home/dc294.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Sushil.png`, glbPath: "/avatar/sushilKatoch.glb" },
  { name: "Akshay Rana", role: "Web Developer", bio: DEFAULT_BIO, avatar: "/images/home/1ba9d.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Akshay.png` },
  { name: "Bhupinder Pal Singh", role: "Senior Manager - UI/UX", bio: DEFAULT_BIO, avatar: "/images/home/c19f8.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Bhupinder.png` },
  { name: "Tanvi Dogra", role: "Web Developer", bio: DEFAULT_BIO, avatar: "/images/home/3b507.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Tanvi.png`, glbPath: "/avatar/tanviDogra.glb" },
  { name: "Vishal Suman", role: "Senior Graphic Visualizer & UI/UX Designer", bio: DEFAULT_BIO, avatar: "/images/home/11646.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Vishal.png`, glbPath: "/avatar/Vishal.glb" },
  { name: "Sachin Thakur", role: "Media Buyer / PPC Executive", bio: DEFAULT_BIO, avatar: "/images/home/1df4e.png", featuredImage: `${CDN}/Image.png`, glbPath: "/avatar/sachinThakur.glb" },
  { name: "Karan Deep", role: "Graphic Designer", bio: DEFAULT_BIO, avatar: "/images/home/5ec7b.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Karan.png`, glbPath: "/avatar/karanNewGlb.glb" },
  { name: "Arti Devi", role: "Web Developer", bio: DEFAULT_BIO, avatar: "/images/home/dd6e2.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Arti.png`, glbPath: "/avatar/AartiKoundal.glb" },
  { name: "Pankaj Verma", role: "Full Stack Developer", bio: DEFAULT_BIO, avatar: "/images/home/27f5c.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Pankaj-2.png`, glbPath: "/avatar/pankajVerma.glb" },
  { name: "Rahul Guleria", role: "SEO Executive", bio: DEFAULT_BIO, avatar: "/images/home/ef7b3.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Rahul%20(1).png` },
  { name: "Eshant Rana", role: "Security QA Engineer", bio: DEFAULT_BIO, avatar: "/images/home/1ffc4.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Ishant%20(1).png`, glbPath: "/avatar/eshantRana.glb" },
  { name: "Neeraj Mishra", role: "UI/UX Designer", bio: DEFAULT_BIO, avatar: "/images/home/d2f8d.png", featuredImage: `${CDN}/20230731-ftc48-neeraj1`, glbPath: "/avatar/neerajNew.glb" },
  { name: "Sujata Rai", role: "HR, Finance & Admin Manager", bio: DEFAULT_BIO, avatar: "/images/home/4bd83.png", featuredImage: `${CDN}/PulsePlay_Website_TeamPhotos_Sujata.png`, glbPath: "/avatar/sujataRai.glb" },
  { name: "Ajay Singh Pathania", role: "Graphic Designer", bio: DEFAULT_BIO, avatar: "/images/home/94455.png", featuredImage: `${CDN}/20231213-bu7uk-pulseplay-website-teamphotos-ajaypathania`, glbPath: "/avatar/ajay.glb" },
  { name: "Aanchal Dhiman", role: "Social Media Executive", bio: DEFAULT_BIO, avatar: "/images/home/18343.png", featuredImage: `${CDN}/20241209-nfntr-20241001-t2v1j-aanchal-dhiman-removebg-preview`, glbPath: "/avatar/anchal.glb" },
  { name: "Manav Bisht", role: "Video Editor", bio: DEFAULT_BIO, avatar: "/images/home/c5e4e.png", featuredImage: `${CDN}/20241218-rx3by-pulseplay-website-teamphotos-manavbisht`, glbPath: "/avatar/manav.glb" },
];

export function TeamSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const current = TEAM_MEMBERS[selectedIndex];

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

        {/* Featured team member */}
        <Reveal variant="card" delay={100} className="w-full max-w-[1040px]">
          <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-[28px] font-semibold leading-[1.2] text-[#111111]">
                  {current.name}
                </h3>
                <p className="mt-1 text-[16px] font-medium text-[#6f6f6f]">
                  {current.role}
                </p>
              </div>
              <p className="text-[16px] font-normal leading-[26px] text-[#4a4a4a]">
                {current.bio}
              </p>
              <a
                href="#contact"
                className="mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
              >
                View {current.name}&rsquo;s profile
              </a>
            </div>

            <div className="flex justify-center">
              <ThreeAvatar
                glbPath={current.glbPath}
                fallbackImage={current.featuredImage}
                name={current.name}
              />
            </div>
          </div>
        </Reveal>

        {/* Single-row horizontal avatar slider */}
        <Reveal variant="up" delay={160} className="w-full max-w-[1160px]">
          <div className="relative flex items-center gap-2 rounded-full bg-white/85 px-3 py-3 shadow-sm backdrop-blur-sm">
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
              {TEAM_MEMBERS.map((member, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={member.name}
                    type="button"
                    title={member.name}
                    aria-label={`Select ${member.name}`}
                    onClick={() => setSelectedIndex(idx)}
                    className={`size-[46px] shrink-0 cursor-pointer overflow-hidden rounded-full border-2 transition-transform hover:scale-110 ${
                      active
                        ? "scale-110 border-[#111111]"
                        : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="size-full object-cover"
                    />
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
        </Reveal>
      </div>
    </section>
  );
}
