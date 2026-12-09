import { InteractiveNeuralDots } from "@/components/magicui/interactive-neural-dots";
import { ActionPill } from "./ActionPill";
import {
  AnimatedSplitText,
  InteractiveItalicText,
  ParallaxLayer,
} from "./PremiumMotion";
import { Reveal } from "./Reveal";
import { ScrollExpandVideo } from "./ScrollExpandVideo";
import { TypewriterText } from "./TypewriterText";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-white pb-[72px] pt-[56px] md:pt-[80px] xl:pt-[96px]"
    >
      {/* Pastel radial ambient mesh matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-float-slow absolute -left-[10%] top-[220px] h-[640px] w-[60%] rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.85) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
        <div
          className="absolute left-[22%] top-[340px] h-[580px] w-[55%] rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.85) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="animate-float-slow absolute -right-[8%] top-[180px] h-[640px] w-[55%] rounded-full opacity-85 blur-3xl [animation-delay:2.5s]"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.85) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
        <div
          className="absolute -right-[5%] top-[440px] h-[520px] w-[45%] rounded-full opacity-85 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(211,231,242,0.85) 0%, rgba(211,231,242,0) 70%)",
          }}
        />
      </div>

      {/* Interactive Neural Dot Constellation background (unique non-box pattern) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[760px] overflow-hidden">
        <InteractiveNeuralDots className="[mask-image:radial-gradient(900px_circle_at_50%_38%,white_55%,transparent_100%)]" />
      </div>

      {/* Subtle large watermark with smooth scroll parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden select-none"
      >
        <ParallaxLayer distance={36}>
          <span className="font-inter whitespace-nowrap text-[110px] font-normal leading-[1] tracking-[-0.04em] text-[rgba(17,17,17,0.05)] md:text-[200px] xl:text-[270px]">
            Digital Growth
          </span>
        </ParallaxLayer>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] bg-gradient-to-b from-transparent via-white/80 to-white"
      />

      <div className="pointer-events-none relative z-10 mx-auto flex max-w-[1200px] flex-col items-center gap-[40px] px-6 text-center">
        <div className="flex flex-col items-center gap-[30px]">
          <div className="flex flex-col items-center gap-[20px]">
            <div className="flex flex-col items-center gap-[15px]">
              {/* Eyebrow pill with typewriter animation */}
              <Reveal variant="pop" immediate delay={80} className="pointer-events-auto">
                <div className="relative inline-flex min-h-[32px] items-center justify-center whitespace-nowrap rounded-full border border-[rgba(17,17,17,0.1)] bg-gradient-to-b from-white via-[#f3f3f5] to-[#e6e7ec] px-[16px] py-[6px] shadow-[0px_1px_1px_rgba(17,17,17,0.08),0px_8px_8px_rgba(17,17,17,0.12),inset_0px_1px_0px_white] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03]">
                  <TypewriterText
                    text="Human-led. AI-powered."
                    speedMs={45}
                    startDelayMs={250}
                    className="text-[12px] font-medium leading-[18px] tracking-[0.5px] text-[#1e1e1e]"
                  />
                </div>
              </Reveal>

              {/* Main H1 */}
              <h1
                id="hero-heading"
                className="pointer-events-auto flex flex-col items-center text-center text-[#111111]"
              >
                <AnimatedSplitText
                  text="Your Growth Partner in the"
                  immediate
                  delay={0.12}
                  className="block text-[40px] font-semibold leading-[1.15] md:text-[54px] xl:text-[64px]"
                />
                <InteractiveItalicText
                  immediate
                  delay={0.32}
                  className="font-serif-italic block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[76px]"
                >
                  Agentic AI Era
                </InteractiveItalicText>
              </h1>
            </div>

            <Reveal variant="blur" immediate delay={380}>
              <p className="max-w-[584px] text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
                PulsePlay combines human creativity, strategy, and agentic AI to
                power businesses think bigger, move faster, and build
                what&apos;s next.
              </p>
            </Reveal>
          </div>

          <Reveal variant="up" immediate delay={460} className="pointer-events-auto">
            <ActionPill href="#contact">Book a Strategy Call</ActionPill>
          </Reveal>
        </div>
      </div>

      {/* Full-width scroll-expanding video */}
      <Reveal variant="card" immediate delay={350} className="relative z-10 mt-[40px] w-full">
        <ScrollExpandVideo />
      </Reveal>
    </section>
  );
}

