"use client";

import { useEffect, useState, type FormEvent } from "react";
import Script from "next/script";
import { useAddContactusForm } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { Reveal } from "@/components/home/Reveal";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { HomeFaqSection } from "@/components/home/ContactAndFaqSection";

const ENQUIRY_TYPES = [
  "AI & Digital Services",
  "Website Design & Development",
  "SEO / AEO / GEO",
  "Creative & Branding",
  "Performance Marketing",
  "Product Demo (Thrico / AI Agents)",
  "Partnership / General Enquiry",
];

declare global {
  interface Window {
    Calendly?: {
      initInlineWidgets?: () => void;
    };
  }
}

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [submitContact, { loading, error }] = useAddContactusForm();

  useEffect(() => {
    window.Calendly?.initInlineWidgets?.();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    try {
      await submitContact({
        variables: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services: enquiryType || undefined,
          message: message.trim(),
        },
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setEnquiryType("");
      setMessage("");
    } catch {
      // Handled via Apollo error state
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-white">
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={() => window.Calendly?.initInlineWidgets?.()}
      />

      {/* Shared ambient pastel radial glow background */}
      <AmbientPastelBg />

      {/* Hero + Contact Form & Calendly Section */}
      <section
        aria-labelledby="contact-page-heading"
        className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-6 pb-20 pt-14 md:pb-24 md:pt-20"
      >
        <Reveal
          variant="up"
          immediate
          className="flex max-w-[780px] flex-col items-center gap-[16px] text-center"
        >
          <h1 id="contact-page-heading" className="text-[#111111]">
            <span className="block text-[36px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[48px] xl:text-[54px]">
              Every Great Idea,
            </span>
            <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.12] md:text-[50px] xl:text-[56px]">
              Starts With a Conversation.
            </span>
          </h1>
          <p className="max-w-[660px] text-[15px] font-normal leading-[26px] text-[#6f6f6f] md:text-[17px] md:leading-[28px]">
            Have an ambitious idea, a business challenge, or a vision for
            AI-powered growth? Let&apos;s bring strategy, creativity, and
            intelligent technology together to turn possibilities into
            meaningful business outcomes.
          </p>
        </Reveal>

        {/* Two-column grid: Left (Get In Touch + Contact Us), Right (Book A Demo / Calendly) */}
        <div className="mt-12 grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[1.18fr_1fr]">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            {/* Get In Touch Card */}
            <Reveal variant="card">
              <div className="rounded-[24px] border border-[rgba(17,17,17,0.06)] bg-white/95 p-6 shadow-[0_12px_36px_-16px_rgba(17,17,17,0.08)] md:p-8">
                <h2 className="mb-6 text-[20px] font-semibold text-[#111111]">
                  Get In Touch
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#5c5c5c]">
                      Your Name
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f8] px-4 text-[14px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-[#111111] focus:bg-white"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#5c5c5c]">
                      Work Email
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f8] px-4 text-[14px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-[#111111] focus:bg-white"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#5c5c5c]">
                      Phone
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter number"
                        className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f8] px-4 text-[14px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-[#111111] focus:bg-white"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#5c5c5c]">
                      Enquiry Type
                      <select
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f8] px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111] focus:bg-white"
                      >
                        <option value="">Select</option>
                        {ENQUIRY_TYPES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5 text-[13px] font-medium text-[#5c5c5c]">
                    Message
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Enter your message"
                      className="rounded-[12px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f8] p-4 text-[14px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-[#111111] focus:bg-white"
                    />
                  </label>

                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    <ActionPill
                      type="submit"
                      className={loading ? "pointer-events-none opacity-75" : ""}
                    >
                      {loading ? "Sending..." : "Start a Conversation"}
                    </ActionPill>
                    {submitted && (
                      <span className="text-[14px] font-medium text-[#365e48]">
                        Thank you! Our team will be in touch shortly.
                      </span>
                    )}
                    {error && (
                      <span className="text-[14px] font-medium text-red-600">
                        {error.message ||
                          "Could not send message. Please try again."}
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </Reveal>

            {/* Contact Us Info Card */}
            <Reveal variant="up" delay={100}>
              <div className="rounded-[24px] border border-[rgba(17,17,17,0.06)] bg-white/95 p-6 shadow-[0_12px_36px_-16px_rgba(17,17,17,0.08)] md:p-7">
                <h2 className="mb-4 text-[18px] font-semibold text-[#111111]">
                  Contact Us
                </h2>

                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <a
                      href="tel:+919175100108"
                      className="flex items-center gap-3 text-[14px] text-[#5c5c5c] transition-colors hover:text-[#111111]"
                    >
                      <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-[#3b82f6]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-[15px]"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </span>
                      <span>+91 91751 00108</span>
                    </a>

                    <a
                      href="mailto:info@pulseplaydigital.com"
                      className="flex items-center gap-3 text-[14px] text-[#5c5c5c] transition-colors hover:text-[#111111]"
                    >
                      <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#fcebf1] text-[#db2777]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-[15px]"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </span>
                      <span className="truncate">
                        info@pulseplaydigital.com
                      </span>
                    </a>
                  </div>

                  <div className="flex items-start gap-3 text-[14px] leading-[22px] text-[#5c5c5c]">
                    <span className="mt-0.5 flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#eaf7ef] text-[#16a34a]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-[15px]"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <span>
                      Sushma Cottage, Ram Nagar Dharamshala 176215 Himachal
                      Pradesh, INDIA
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Book A Demo (Calendly Inline Widget) */}
          <Reveal variant="card" delay={120}>
            <div className="overflow-hidden rounded-[24px] border border-[rgba(17,17,17,0.06)] bg-white/95 p-5 shadow-[0_12px_36px_-16px_rgba(17,17,17,0.08)] md:p-6">
              <h2 className="mb-3 text-center text-[22px] font-bold text-[#111111]">
                Book A{" "}
                <span className="font-normal text-[#6f6f6f]">Demo</span>
              </h2>
              <div
                className="calendly-inline-widget w-full"
                data-url="https://calendly.com/pulseplaysales/30min?back=1"
                style={{ minWidth: "320px", height: "700px" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Existing Home Page FAQ Section (stacked layout) */}
      <HomeFaqSection layout="stacked" />
    </div>
  );
}

