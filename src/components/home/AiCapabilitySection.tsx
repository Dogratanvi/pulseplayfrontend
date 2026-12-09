import { ActionPill } from "./ActionPill";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";

const AI_CAPABILITIES = [
  {
    num: "01",
    title: "AI Agents & Copilots",
    description:
      "Deliver intelligent AI solutions to your clients without the cost and complexity of building an in-house AI team. We design, develop, and support AI agents that fit real business needs.",
  },
  {
    num: "02",
    title: "AI Chatbots & Virtual Assistants",
    description:
      "Help your clients respond faster, guide website visitors and manage common enquiries with conversational AI built around their business.",
  },
  {
    num: "03",
    title: "Workflow Automation",
    description:
      "Deliver connected workflows that move information between apps, trigger actions and reduce manual effort—without adding in-house development overhead.",
  },
  {
    num: "04",
    title: "RAG & Knowledge Assistants",
    description:
      "Help your clients make documents, policies and product information easier to search through AI-powered knowledge experiences.",
  },
  {
    num: "05",
    title: "AI Integrations & API Automation",
    description:
      "Connect AI models into existing CRMs, ERPs, support desks and internal tools—turning static software into adaptive, automated operations.",
  },
];

export function AiCapabilitySection() {
  return (
    <section
      id="ai-capability"
      aria-labelledby="ai-capability-heading"
      className="relative w-full overflow-hidden bg-white pb-[80px] pt-[40px] xl:pb-[120px]"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -left-[10%] top-[180px] h-[640px] w-[48%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.9) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="absolute -right-[10%] top-0 h-[620px] w-[45%] rounded-full opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.85) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
        <div
          className="absolute left-[28%] top-[400px] h-[540px] w-[48%] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.9) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center gap-[50px] px-6">
        <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
          <h2 id="ai-capability-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Build Your Own AI Capability."
              className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
            />
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              With your people in charge.
            </InteractiveItalicText>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            We build agentic AI solutions and custom software that think, adapt,
            and act — turning complex workflows into intelligent business
            outcomes.
          </p>
        </Reveal>

        <ul className="w-full divide-y divide-[rgba(15,15,15,0.13)] border-b border-[rgba(15,15,15,0.13)]">
          {AI_CAPABILITIES.map((item, idx) => (
            <li key={item.num}>
              <Reveal variant="up" delay={idx * 70}>
                <a
                  href="#contact"
                  className="group flex flex-col gap-4 rounded-[12px] px-4 py-[26px] transition-all duration-200 hover:bg-black/[0.025] md:flex-row md:items-center md:gap-[20px] md:px-[18px] md:py-[30px]"
                >
                  <span className="w-[72px] shrink-0 text-[14px] font-medium leading-[21px] text-[#6b6b6b] transition-colors duration-200 group-hover:text-[#111111]">
                    {item.num}
                  </span>
                  <h3 className="shrink-0 text-[22px] font-semibold leading-[normal] text-[#111111] transition-transform duration-200 group-hover:translate-x-1.5 md:w-[260px] lg:w-[380px] lg:text-[26px] xl:w-[420px] xl:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="flex-1 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6b6b6b] transition-colors duration-200 group-hover:text-[#333333]">
                    {item.description}
                  </p>
                  <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full border border-[rgba(15,15,15,0.13)] transition-all duration-200 group-hover:scale-105 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:[&_img]:invert">
                    <img
                      alt=""
                      src="/images/home/bad60.svg"
                      className="size-[20px] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variant="up" delay={120}>
          <ActionPill href="#contact">Explore AI Solutions</ActionPill>
        </Reveal>
      </div>
    </section>
  );
}

