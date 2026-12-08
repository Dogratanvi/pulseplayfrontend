"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useAddContactusForm } from "@/apollo/actions";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";

const AI_ERA_POINTS = [
  {
    icon: "/images/home/9feb0.svg",
    text: "Build intelligent AI agents for real business needs.",
  },
  {
    icon: "/images/home/c1eea.svg",
    text: "Automate workflows with human oversight.",
  },
  {
    icon: "/images/home/83fa5.svg",
    text: "Scale innovation into measurable outcomes.",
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
      "Use the contact form above or book a 30-minute strategy call. We'll review your goals, audit your current digital and AI readiness, and propose a clear roadmap.",
  },
];

export function HomeFaqSection({
  layout = "split",
}: {
  layout?: "split" | "stacked";
}) {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("faq-open");
    if (param) {
      const idx = Number.parseInt(param, 10) - 1;
      if (idx >= 0 && idx < FAQS.length) {
        setOpenFaq(idx);
      }
    }
  }, []);

  const isStacked = layout === "stacked";

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-white pb-[80px] pt-[20px] xl:pb-[120px]"
    >
      <div
        className={
          isStacked
            ? "mx-auto flex max-w-[1200px] flex-col items-center gap-[40px] px-6"
            : "mx-auto grid max-w-[1200px] grid-cols-1 gap-[40px] px-6 lg:grid-cols-[0.42fr_0.58fr]"
        }
      >
        <Reveal
          variant="blur"
          className={
            isStacked
              ? "flex max-w-[680px] flex-col items-center gap-[16px] text-center"
              : "flex flex-col gap-[16px]"
          }
        >
          <h2 id="faq-heading" className="text-[#111111]">
            <span className="block text-[30px] font-semibold leading-[1.2] md:text-[36px]">
              Everything You Need to Know,
            </span>
            <span className="font-serif-italic block text-[32px] font-normal leading-[1.2] md:text-[36px]">
              All in One Place.
            </span>
          </h2>
          <p className="text-[16px] font-normal leading-[26px] text-[#6f6f6f]">
            Everything you need to know about our services, products, AI
            capabilities, and how we turn ambitious ideas into meaningful
            outcomes.
          </p>
        </Reveal>

        <Reveal
          variant="up"
          delay={100}
          className="flex w-full flex-col divide-y divide-[rgba(17,17,17,0.08)] border-b border-[rgba(17,17,17,0.08)]"
        >
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.num} className="py-[20px]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center gap-[20px] text-left"
                >
                  <span className="font-serif-italic w-[36px] shrink-0 text-[22px] leading-[28.6px] tracking-[-0.22px] text-[#9a9a9a]">
                    {faq.num}
                  </span>
                  <span className="flex-1 text-[18px] font-semibold leading-[1.35] text-[#111111]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#f5f4f2] text-[18px] font-medium text-[#111111] transition-transform duration-200 ${isOpen ? "rotate-45" : ""
                      }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-3 pl-[56px] pr-10 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6f6f6f]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export function ContactAndFaqSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [submitContact, { loading, error }] = useAddContactusForm();

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    try {
      await submitContact({
        variables: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services: subject.trim() || undefined,
          message: message.trim(),
        },
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      // Handled via Apollo error state
    }
  };

  return (
    <>
      {/* Build for the AI Era / Contact Form */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full bg-white py-[80px] xl:py-[110px]"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[48px] px-6 lg:grid-cols-2">
          <Reveal variant="blur" className="flex flex-col gap-[24px]">
            <h2 id="contact-heading" className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Build for the AI Era
              </span>
              <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Lead What&apos;s Coming Next.
              </span>
            </h2>
            <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              Let&apos;s bring human intelligence and Agentic AI together to
              create smarter systems, transform business operations, and unlock
              possibilities beyond traditional technology.
            </p>
            <ul className="mt-2 flex flex-col gap-4">
              {AI_ERA_POINTS.map((point) => (
                <li key={point.text} className="flex items-center gap-3">
                  <span className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-[#f5f4f2]">
                    <img alt="" src={point.icon} className="size-[16px]" />
                  </span>
                  <span className="text-[16px] font-medium leading-[24px] text-[#1e1e1e]">
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="card" delay={120}>
            <div className="relative overflow-hidden rounded-[24px] border border-[rgba(17,17,17,0.08)] bg-gradient-to-br from-[#faf8f6] via-white to-[#f6f3ef] p-[28px] shadow-sm md:p-[36px]">
              <h3 className="mb-6 text-[24px] font-semibold text-[#111111]">
                Get In Touch
              </h3>
              <form
                onSubmit={handleContactSubmit}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
                    Your Name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
                    Work email
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com"
                      className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
                    Phone
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter number"
                      className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
                    Subject
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Your query"
                      className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
                  Message
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter your message"
                    className="rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white p-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
                  />
                </label>

                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <ActionPill type="submit" className={loading ? "opacity-75 pointer-events-none" : ""}>
                    {loading ? "Sending..." : "Start a Conversation"}
                  </ActionPill>
                  {submitted && (
                    <span className="text-[14px] font-medium text-[#365e48]">
                      Thank you! Our team will be in touch shortly.
                    </span>
                  )}
                  {error && (
                    <span className="text-[14px] font-medium text-red-600">
                      {error.message || "Could not send message. Please try again."}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs Section */}
      <HomeFaqSection />
    </>
  );
}

