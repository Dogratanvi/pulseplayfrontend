"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Dreamy out-of-focus sky-blue & coral-orange atmospheric backdrop
 * matching the Aveno Ops / ai-landing Figma visual language.
 */
export function AtmosphericBokehBackdrop({
  activeIndex = 0,
  variant = "default",
  className = "",
}: {
  activeIndex?: number;
  variant?: "default" | "rich";
  className?: string;
}) {
  // Subtle organic drift per active step so the sticky canvas responds to scroll
  const offsets = [
    { x1: "0%", y1: "0%", x2: "0%", y2: "0%", scale: 1 },
    { x1: "4%", y1: "-4%", x2: "-4%", y2: "3%", scale: 1.03 },
    { x1: "-4%", y1: "3%", x2: "4%", y2: "-3%", scale: 1.02 },
    { x1: "3%", y1: "5%", x2: "-4%", y2: "-4%", scale: 1.04 },
    { x1: "-3%", y1: "-3%", x2: "3%", y2: "4%", scale: 1.02 },
    { x1: "4%", y1: "2%", x2: "-3%", y2: "-4%", scale: 1.03 },
  ];
  const shift = offsets[activeIndex % offsets.length];

  if (variant === "rich") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#64b7ec] saturate-[1.15] contrast-[1.05] ${className}`}
      >
        <div
          className="animate-liquid-bg absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(155deg, #4ba8e6 0%, #74c2f0 32%, #a6d7f3 50%, #f4a460 76%, #ee7a36 100%)",
          }}
        />
        <motion.div
          animate={{ x: shift.x1, y: shift.y1, scale: shift.scale }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -inset-[10%]"
        >
          <div
            className="animate-liquid-a absolute -left-[10%] -top-[14%] h-[74%] w-[78%] rounded-full opacity-95 blur-[28px]"
            style={{
              background:
                "radial-gradient(ellipse at 40% 40%, #44a4e4 0%, #6ec0f0 48%, rgba(110,192,240,0) 100%)",
            }}
          />
        </motion.div>
        <motion.div
          animate={{ x: shift.x2, y: shift.y2 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -inset-[8%]"
        >
          <div
            className="animate-liquid-b absolute left-[24%] top-[8%] h-[68%] w-[64%] rounded-full opacity-95 blur-[30px]"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, #b32d12 0%, #d4471e 38%, #ec7134 68%, rgba(236,113,52,0) 100%)",
            }}
          />
        </motion.div>
        <motion.div
          animate={{ x: shift.x1, y: shift.y2 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -inset-[8%]"
        >
          <div
            className="animate-liquid-a absolute -bottom-[18%] -left-[4%] h-[60%] w-[104%] rounded-full opacity-95 blur-[28px]"
            style={{
              background:
                "radial-gradient(ellipse at 55% 65%, #e66424 0%, #f49548 45%, #fac284 74%, rgba(250,194,132,0) 100%)",
            }}
          />
        </motion.div>
        <div
          className="animate-liquid-b absolute -right-[14%] -top-[16%] h-[56%] w-[58%] rounded-full opacity-80 blur-[28px]"
          style={{
            background:
              "radial-gradient(circle, #5ab3ec 0%, #8cd0f6 52%, rgba(140,208,246,0) 100%)",
          }}
        />
        <div
          className="animate-liquid-c absolute left-[12%] top-[28%] h-[32%] w-[44%] rounded-full blur-[30px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,244,235,0.28) 0%, rgba(255,244,235,0) 75%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#82c6f2] ${className}`}
    >
      {/* Airy light-blue dominant sky/water base with animated flowing gradient */}
      <div
        className="animate-liquid-bg absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #56b2ee 0%, #8cd0f6 28%, #c3e6fa 48%, #f5b482 72%, #ee783c 88%, #7ac8f4 100%)",
        }}
      />

      {/* Flowing light-blue primary water current (top-left & center) */}
      <motion.div
        animate={{ x: shift.x1, y: shift.y1, scale: shift.scale }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -inset-[12%]"
      >
        <div
          className="animate-liquid-a absolute -left-[6%] -top-[8%] h-[74%] w-[76%] rounded-full opacity-90 blur-[44px]"
          style={{
            background:
              "radial-gradient(ellipse at 42% 45%, #58b4ee 0%, #84ccf6 46%, #b2e0fa 74%, rgba(178,224,250,0) 100%)",
          }}
        />
      </motion.div>

      {/* Flowing cerulean/aqua current (top-right) */}
      <div
        className="animate-liquid-b absolute -right-[10%] -top-[12%] h-[64%] w-[66%] rounded-full opacity-85 blur-[42px]"
        style={{
          background:
            "radial-gradient(ellipse at 55% 40%, #68bdf1 0%, #98d7f9 50%, rgba(152,215,249,0) 100%)",
        }}
      />

      {/* Warm coral-orange liquid bloom */}
      <motion.div
        animate={{ x: shift.x2, y: shift.y2 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -inset-[10%]"
      >
        <div
          className="animate-liquid-b absolute left-[18%] top-[14%] h-[60%] w-[62%] rounded-full opacity-92 blur-[46px]"
          style={{
            background:
              "radial-gradient(circle at 48% 48%, #de4b1e 0%, #ee7236 44%, #f7a768 74%, rgba(247,167,104,0) 100%)",
          }}
        />
      </motion.div>

      {/* Warm tangerine/peach water reflection */}
      <motion.div
        animate={{ x: shift.x1, y: shift.y2 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -inset-[8%]"
      >
        <div
          className="animate-liquid-a absolute -bottom-[14%] -right-[4%] h-[64%] w-[74%] rounded-full opacity-95 blur-[42px]"
          style={{
            background:
              "radial-gradient(ellipse at 52% 55%, #e86328 0%, #f4954e 46%, #fbd099 76%, rgba(251,208,153,0) 100%)",
          }}
        />
      </motion.div>

      {/* Secondary soft sky-blue wave (bottom-left) */}
      <div
        className="animate-liquid-b absolute -bottom-[14%] -left-[12%] h-[54%] w-[56%] rounded-full opacity-80 blur-[42px]"
        style={{
          background:
            "radial-gradient(circle, #6cbdf1 0%, #9fd8f9 52%, rgba(159,216,249,0) 100%)",
        }}
      />

      {/* Silky water-caustic white shimmer gliding across the surface */}
      <div
        className="animate-liquid-c absolute left-[18%] top-[26%] h-[38%] w-[52%] rounded-full blur-[42px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.6) 0%, rgba(232,245,255,0.28) 48%, rgba(255,255,255,0) 78%)",
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared tiny brand / UI icons                                              */
/* -------------------------------------------------------------------------- */

function StripeBadgeIcon() {
  return (
    <span className="inline-flex size-[15px] items-center justify-center rounded-[4px] bg-[#635bff] text-[9px] font-bold leading-none text-white">
      S
    </span>
  );
}

function GmailBadgeIcon() {
  return (
    <svg viewBox="0 0 18 14" className="h-[11px] w-[14px] shrink-0" aria-hidden="true">
      <path d="M1.5 13V4.5L9 9.5l7.5-5V13a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z" fill="#f2f2f2" />
      <path d="M1.5 3.5V13h2.7V6.6L9 10l4.8-3.4V13h2.7V3.5L9 8.6 1.5 3.5Z" fill="#ea4335" />
      <path d="M1.5 3.5V13h2.7V6.6L1.5 3.5Z" fill="#4285f4" />
      <path d="M16.5 3.5V13h-2.7V6.6l2.7-3.1Z" fill="#34a853" />
      <path d="M16.5 3.5 13.8 6.6V1.8c0-.9 1-1.4 1.7-.9l1 .8v1.8Z" fill="#fbbc04" />
      <path d="M1.5 3.5 4.2 6.6V1.8c0-.9-1-1.4-1.7-.9l-1 .8v1.8Z" fill="#c5221f" />
    </svg>
  );
}

function StepDots({ active = 0 }: { active?: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-[3px] rounded-full transition-all duration-300 ${
            i === active ? "w-[16px] bg-[#18181b]" : "w-[7px] bg-[#d4d4d8]"
          }`}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Card 1: AI Agents & Copilots — Exact Aveno "New agent" mockup             */
/* -------------------------------------------------------------------------- */

function CardAgentsCopilots() {
  const fullPrompt =
    "Chase overdue Stripe invoices every morning with a friendly Gmail reminder";
  const [typed, setTyped] = useState(fullPrompt);

  useEffect(() => {
    let idx = 46;
    const timer = setInterval(() => {
      idx = idx >= fullPrompt.length ? fullPrompt.length : idx + 1;
      setTyped(fullPrompt.slice(0, idx));
      if (idx >= fullPrompt.length) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-[360px] rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_24px_60px_-14px_rgba(17,17,17,0.22),0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur-md">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-serif text-[23px] font-normal leading-none tracking-[-0.01em] text-[#111111]">
          New agent
        </h4>
        <StepDots active={0} />
      </div>

      {/* Name field */}
      <div className="mb-3.5">
        <label className="mb-1.5 block text-[11px] font-medium text-[#71717a]">
          Name
        </label>
        <div className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2 text-[12.5px] font-medium text-[#18181b]">
          Invoice follow-ups
        </div>
      </div>

      {/* Prompt textarea */}
      <div className="mb-3.5">
        <label className="mb-1.5 block text-[11px] font-medium text-[#71717a]">
          What should it do?
        </label>
        <div className="min-h-[62px] rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2.5 text-[12.5px] leading-[1.45] text-[#18181b]">
          <span>{typed}</span>
          <span className="ml-0.5 inline-block h-[13px] w-[1.5px] translate-y-[2px] animate-pulse bg-[#18181b]" />
        </div>
      </div>

      {/* Uses row */}
      <div className="mb-5 flex items-center gap-2">
        <span className="text-[11px] font-medium text-[#71717a]">Uses</span>
        <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e4e4e7] bg-white px-2 py-1 text-[11px] font-medium text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <StripeBadgeIcon />
          Stripe
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e4e4e7] bg-white px-2 py-1 text-[11px] font-medium text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <GmailBadgeIcon />
          Gmail
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-3.5">
        <span className="text-[11px] font-medium text-[#71717a]">
          Next: Connect apps
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-4 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
          Continue
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Card 2: Business Process Automation                                       */
/* -------------------------------------------------------------------------- */

function CardBusinessProcess() {
  const steps = [
    { label: "Order received in ERP", status: "Done", time: "0.2s", active: true },
    { label: "Verify inventory & pricing", status: "Done", time: "0.6s", active: true },
    { label: "Route approval to Finance", status: "Running", time: "Live", active: false },
  ];

  return (
    <div className="w-full max-w-[360px] rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_24px_60px_-14px_rgba(17,17,17,0.22),0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-serif text-[23px] font-normal leading-none tracking-[-0.01em] text-[#111111]">
          Process automation
        </h4>
        <StepDots active={1} />
      </div>

      <p className="mb-3 text-[11px] font-medium text-[#71717a]">
        Active pipeline · Order-to-Cash
      </p>

      <div className="mb-4 space-y-2">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3 }}
            className="flex items-center justify-between rounded-[11px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex size-5 items-center justify-center rounded-full text-[10px] font-bold ${
                  step.active
                    ? "bg-[#ecfdf5] text-[#059669]"
                    : "bg-[#fff7ed] text-[#ea580c]"
                }`}
              >
                {step.active ? "✓" : "•"}
              </span>
              <span className="text-[12px] font-medium text-[#18181b]">
                {step.label}
              </span>
            </div>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-[#71717a] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              {step.time}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-3.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#059669]">
          <span className="size-1.5 rounded-full bg-[#10b981]" />
          0 manual hand-offs
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#141416] px-3.5 py-1.5 text-[11px] font-semibold text-white">
          98% faster
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Card 3: AI Chatbots & Virtual Assistants                                  */
/* -------------------------------------------------------------------------- */

function CardChatbots() {
  return (
    <div className="w-full max-w-[360px] rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_24px_60px_-14px_rgba(17,17,17,0.22),0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h4 className="font-serif text-[23px] font-normal leading-none tracking-[-0.01em] text-[#111111]">
            AI Concierge
          </h4>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[10px] font-semibold text-[#059669]">
            <span className="size-1.5 rounded-full bg-[#10b981]" />
            Online
          </span>
        </div>
        <StepDots active={1} />
      </div>

      <div className="mb-4 space-y-2.5">
        {/* Visitor bubble */}
        <div className="ml-auto max-w-[85%] rounded-[14px] rounded-br-[4px] bg-[#18181b] px-3.5 py-2.5 text-[12px] leading-[1.45] text-white">
          Can I reschedule my onboarding demo to Thursday afternoon?
        </div>

        {/* Assistant reply */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-[90%] rounded-[14px] rounded-bl-[4px] border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-2.5 text-[12px] leading-[1.45] text-[#18181b]"
        >
          Done! Moved to <span className="font-semibold">Thu, 2:00 PM</span> and
          updated your Google Calendar invite.
        </motion.div>
      </div>

      {/* Quick actions */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {["Book Demo", "Track Ticket", "Pricing"].map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-[#e4e4e7] bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#52525b]"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-3.5">
        <span className="text-[11px] font-medium text-[#71717a]">
          Avg. response · 0.9s
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3.5 py-1.5 text-[11px] font-semibold text-white">
          24/7 Active
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Card 4: Workflow Automation                                               */
/* -------------------------------------------------------------------------- */

function CardWorkflowAutomation() {
  return (
    <div className="w-full max-w-[360px] rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_24px_60px_-14px_rgba(17,17,17,0.22),0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-serif text-[23px] font-normal leading-none tracking-[-0.01em] text-[#111111]">
          Workflow sync
        </h4>
        <StepDots active={2} />
      </div>

      {/* Trigger node */}
      <div className="rounded-[12px] border border-[#e4e4e7] bg-[#fafafa] p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-wide text-[#71717a] uppercase">
            Trigger
          </span>
          <span className="rounded bg-[#fff7ed] px-1.5 py-0.5 text-[10px] font-semibold text-[#ea580c]">
            HubSpot
          </span>
        </div>
        <p className="mt-1 text-[12.5px] font-semibold text-[#18181b]">
          New qualified enterprise lead
        </p>
      </div>

      {/* Connector */}
      <div className="flex justify-center py-1.5" aria-hidden="true">
        <div className="h-5 w-[1.5px] bg-gradient-to-b from-[#d4d4d8] to-[#18181b]" />
      </div>

      {/* Actions */}
      <div className="mb-4 grid grid-cols-2 gap-2">
        <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-[10px] font-semibold text-[#635bff]">AI Enrich</span>
          <p className="mt-0.5 text-[11.5px] font-medium text-[#18181b]">
            Score &amp; summarize
          </p>
        </div>
        <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="text-[10px] font-semibold text-[#059669]">Slack + CRM</span>
          <p className="mt-0.5 text-[11.5px] font-medium text-[#18181b]">
            Assign &amp; notify
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-3.5">
        <span className="text-[11px] font-medium text-[#71717a]">
          1,420 runs today
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3.5 py-1.5 text-[11px] font-semibold text-white">
          Deploy <span aria-hidden="true">→</span>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Card 5: RAG & Knowledge Assistants                                        */
/* -------------------------------------------------------------------------- */

function CardRagKnowledge() {
  return (
    <div className="w-full max-w-[360px] rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_24px_60px_-14px_rgba(17,17,17,0.22),0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-serif text-[23px] font-normal leading-none tracking-[-0.01em] text-[#111111]">
          Knowledge search
        </h4>
        <StepDots active={1} />
      </div>

      {/* Search bar */}
      <div className="mb-3 flex items-center gap-2 rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2 text-[12px] text-[#18181b]">
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 shrink-0 text-[#71717a]" aria-hidden="true">
          <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.8 10.8 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="truncate font-medium">
          Enterprise SLA response time?
        </span>
      </div>

      {/* Grounded Answer */}
      <div className="mb-3.5 rounded-[12px] border border-[#e4e4e7] bg-white p-3 text-[12px] leading-[1.5] text-[#27272a]">
        Priority-1 enterprise incidents receive a guaranteed{" "}
        <span className="font-semibold text-[#111111]">15-minute</span> initial
        response with 24/7 escalation coverage.
      </div>

      {/* Citations */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <span className="text-[10.5px] font-medium text-[#71717a]">Sources</span>
        <span className="rounded-[6px] border border-[#e4e4e7] bg-[#fafafa] px-2 py-0.5 font-mono text-[10px] text-[#18181b]">
          Policy_v4.pdf · p.12
        </span>
        <span className="rounded-[6px] border border-[#e4e4e7] bg-[#fafafa] px-2 py-0.5 font-mono text-[10px] text-[#18181b]">
          MSA_Guide.docx
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-3.5">
        <span className="text-[11px] font-medium text-[#71717a]">
          4,280 docs indexed
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#141416] px-3.5 py-1.5 text-[11px] font-semibold text-white">
          99.4% grounded
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Card 6: AI Integrations & API Automation                                  */
/* -------------------------------------------------------------------------- */

function CardApiIntegrations() {
  return (
    <div className="w-full max-w-[360px] rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_24px_60px_-14px_rgba(17,17,17,0.22),0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-serif text-[23px] font-normal leading-none tracking-[-0.01em] text-[#111111]">
          API orchestration
        </h4>
        <StepDots active={2} />
      </div>

      {/* Endpoint status */}
      <div className="mb-3 flex items-center justify-between rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2 font-mono text-[11px]">
        <span className="font-semibold text-[#18181b]">
          POST /v1/agents/sync
        </span>
        <span className="rounded bg-[#ecfdf5] px-1.5 py-0.5 text-[10px] font-semibold text-[#059669]">
          200 OK · 142ms
        </span>
      </div>

      {/* Payload snippet */}
      <div className="mb-3.5 rounded-[10px] bg-[#141416] p-3 font-mono text-[10.5px] leading-[1.55] text-[#e4e4e7]">
        <div>
          <span className="text-[#a1a1aa]">{`{`}</span>
        </div>
        <div className="pl-3">
          <span className="text-[#93c5fd]">&quot;event&quot;</span>:{" "}
          <span className="text-[#fdba74]">&quot;crm.sync.complete&quot;</span>,
        </div>
        <div className="pl-3">
          <span className="text-[#93c5fd]">&quot;records&quot;</span>:{" "}
          <span className="text-[#86efac]">248</span>,{" "}
          <span className="text-[#93c5fd]">&quot;latency&quot;</span>:{" "}
          <span className="text-[#fdba74]">&quot;142ms&quot;</span>
        </div>
        <div>
          <span className="text-[#a1a1aa]">{`}`}</span>
        </div>
      </div>

      {/* Connected stack */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {["Salesforce", "Shopify", "Postgres", "Webhooks"].map((tool) => (
          <span
            key={tool}
            className="rounded-[6px] border border-[#e4e4e7] bg-white px-2 py-0.5 text-[10.5px] font-medium text-[#27272a]"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-3.5">
        <span className="text-[11px] font-medium text-[#71717a]">
          99.98% uptime
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3.5 py-1.5 text-[11px] font-semibold text-white">
          Connected <span aria-hidden="true">→</span>
        </span>
      </div>
    </div>
  );
}

export function AiServiceVisualCard({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <CardAgentsCopilots />;
    case 1:
      return <CardBusinessProcess />;
    case 2:
      return <CardChatbots />;
    case 3:
      return <CardWorkflowAutomation />;
    case 4:
      return <CardRagKnowledge />;
    case 5:
    default:
      return <CardApiIntegrations />;
  }
}

