"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

function ChatWindowFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[260px] w-full flex-col overflow-hidden rounded-[16px] border border-[#e6e0f8] bg-gradient-to-b from-[#fcfbff] via-[#f7f4ff] to-[#eee8fd] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] sm:h-[280px]">
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-[#c4b5fd]/50 blur-2xl"
      />
      <div className="relative z-10 flex h-8 shrink-0 items-center justify-between border-b border-[#ece8f8] bg-white/85 px-3.5 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 animate-pulse rounded-full bg-[#22c55e]" />
          <span className="font-mono text-[9px] font-medium text-[#71717a]">
            LIVE
          </span>
        </div>
      </div>
      <div className="relative z-10 flex flex-1 items-center justify-center p-3.5 sm:p-4">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. Website AI Chatbots — Live Floating Chat Widget Conversation           */
/* -------------------------------------------------------------------------- */

export function DiagramWebsiteChatbot() {
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTurn((t) => (t + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);

  const chats = [
    {
      q: "Do you offer white-label AI chatbots for agencies?",
      a: "Yes! Every assistant is custom-branded to match your client's voice, site, and workflows.",
      chip: "View Packages",
    },
    {
      q: "How fast can we launch on our client's website?",
      a: "Typical rollout takes 1–2 weeks including knowledge training, QA, and embed setup.",
      chip: "Book Demo",
    },
    {
      q: "Can it answer questions from our help docs?",
      a: "Absolutely — it syncs with your website pages, FAQs, and PDFs for accurate 24/7 answers.",
      chip: "See Integrations",
    },
  ];

  const current = chats[turn];

  return (
    <ChatWindowFrame>
      <div className="w-full max-w-[380px] rounded-[14px] border border-[#d8ccfb] bg-white p-3.5 shadow-[0_14px_32px_-12px_rgba(109,40,217,0.2)]">
        {/* Chat Header */}
        <div className="mb-3 flex items-center justify-between border-b border-[#f1eefb] pb-2">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-[10px] font-bold text-white">
              AI
            </span>
            <div>
              <span className="block text-[10.5px] font-bold leading-none text-[#18181b]">
                Site Assistant
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[8.5px] text-[#059669]">
                <span className="size-1.5 rounded-full bg-[#10b981]" />
                Instant reply · 24/7
              </span>
            </div>
          </div>
          <span className="rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#6d28d9]">
            0.7s
          </span>
        </div>

        {/* Animated Message Bubbles */}
        <motion.div
          key={turn}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-2"
        >
          <div className="ml-auto max-w-[85%] rounded-[12px] rounded-br-[4px] bg-[#18181b] px-3 py-2 text-[10px] leading-[1.4] text-white">
            {current.q}
          </div>
          <div className="max-w-[90%] rounded-[12px] rounded-bl-[4px] border border-[#ece8f8] bg-[#faf9fe] px-3 py-2 text-[10px] leading-[1.45] text-[#18181b]">
            {current.a}
          </div>
        </motion.div>

        {/* Quick Reply Chips */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {["Pricing", current.chip].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#d8ccfb] bg-[#f8f6ff] px-2.5 py-0.5 text-[9px] font-semibold text-[#6d28d9]"
              >
                {chip}
              </span>
            ))}
          </div>
          <span className="text-[8.5px] text-[#71717a]">Brand tone 100%</span>
        </div>
      </div>
    </ChatWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Lead Qualification Assistants — Guided Q&A + Live Qualification Score  */
/* -------------------------------------------------------------------------- */

export function DiagramLeadQualification() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const fields = [
    { q: "Company Size", a: "50–200 employees" },
    { q: "Primary Goal", a: "24/7 Support & Lead Capture" },
    { q: "Target Launch", a: "Within 30 days" },
  ];

  const scores = [68, 86, 96];

  return (
    <ChatWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        {/* Guided Conversation Progress Card */}
        <div className="rounded-[13px] border border-[#d8ccfb] bg-white p-3 shadow-[0_10px_24px_-10px_rgba(109,40,217,0.16)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#18181b]">
              Guided Lead Qualification
            </span>
            <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#059669]">
              Score {scores[step]}%
            </span>
          </div>

          <div className="space-y-1.5">
            {fields.map((f, idx) => {
              const collected = step >= idx;
              return (
                <motion.div
                  key={f.q}
                  animate={{
                    borderColor: step === idx ? "#7c3aed" : "#ece8f8",
                    backgroundColor: collected ? "#faf9fe" : "#ffffff",
                  }}
                  className="flex items-center justify-between gap-2 rounded-[9px] border px-2.5 py-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-full text-[8px] font-bold ${
                        collected
                          ? "bg-[#7c3aed] text-white"
                          : "bg-[#ede9fe] text-[#7c3aed]"
                      }`}
                    >
                      {collected ? "✓" : idx + 1}
                    </span>
                    <span className="text-[9.5px] font-medium text-[#71717a]">
                      {f.q}
                    </span>
                  </div>
                  <span className="truncate text-[9.5px] font-semibold text-[#18181b]">
                    {f.a}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Auto-Route Footer Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[11px] border border-[#e6e0f8] bg-white/95 px-3 py-2 shadow-sm">
          <span className="text-[9.5px] font-medium text-[#52525b]">
            Routed to <strong className="text-[#18181b]">Enterprise Sales Pod</strong>
          </span>
          <span className="rounded-full bg-[#6d28d9] px-2.5 py-0.5 text-[8.5px] font-semibold text-white">
            Meeting Booked ✓
          </span>
        </div>
      </div>
    </ChatWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Customer Support Assistants — Auto-Resolve + Human Handover Path       */
/* -------------------------------------------------------------------------- */

export function DiagramCustomerSupport() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 2000);
    return () => clearInterval(id);
  }, []);

  const tickets = [
    {
      title: "Track order #8492 status",
      resolution: "AI Resolved · 1.1s",
      escalated: false,
    },
    {
      title: "Update billing email address",
      resolution: "AI Resolved · 0.9s",
      escalated: false,
    },
    {
      title: "Custom enterprise SLA contract",
      resolution: "Handed to Human Agent",
      escalated: true,
    },
  ];

  return (
    <ChatWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        {/* Resolution Rate Header */}
        <div className="flex items-center justify-between rounded-[11px] border border-[#e6e0f8] bg-white px-3.5 py-2 shadow-sm">
          <div>
            <span className="block text-[9px] font-medium text-[#71717a]">
              Instant Resolution Rate
            </span>
            <span className="font-mono text-[14px] font-bold text-[#18181b]">
              74.8% Auto-Resolved
            </span>
          </div>
          <span className="rounded-full bg-[#f3efff] px-2.5 py-1 text-[8.5px] font-semibold text-[#6d28d9]">
            Smart Handover
          </span>
        </div>

        {/* Live Ticket Feed */}
        <div className="space-y-1.5">
          {tickets.map((t, i) => {
            const active = idx === i;
            return (
              <motion.div
                key={t.title}
                animate={{
                  scale: active ? 1.02 : 1,
                  borderColor: active
                    ? t.escalated
                      ? "#f59e0b"
                      : "#7c3aed"
                    : "#e6e0f8",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border bg-white px-3 py-2 shadow-[0_3px_10px_rgba(109,40,217,0.05)]"
              >
                <span className="text-[10px] font-semibold text-[#18181b]">
                  {t.title}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[8.5px] font-semibold ${
                    t.escalated
                      ? "bg-[#fef3c7] text-[#b45309]"
                      : "bg-[#ecfdf5] text-[#059669]"
                  }`}
                >
                  {t.resolution}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ChatWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Internal Virtual Assistants — Company Knowledge & SOP Chat             */
/* -------------------------------------------------------------------------- */

export function DiagramInternalAssistant() {
  const [qIdx, setQIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setQIdx((q) => (q + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);

  const queries = [
    {
      dept: "HR & Leave",
      question: "How do I submit parental leave?",
      answer: "Submit via People Portal 30 days prior. Approved automatically by HR Lead.",
      source: "HR_Policy_2026.pdf",
    },
    {
      dept: "IT Support",
      question: "VPN access for new contractors?",
      answer: "Request SSO role in IT Helpdesk; access provisions in under 5 minutes.",
      source: "IT_Security_SOP.docx",
    },
    {
      dept: "Sales Ops",
      question: "Latest agency discount guidelines?",
      answer: "Up to 15% for annual multi-brand retainers; >15% requires VP sign-off.",
      source: "Commercial_Playbook.pdf",
    },
  ];

  const current = queries[qIdx];

  return (
    <ChatWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        {/* Department Pills */}
        <div className="grid grid-cols-3 gap-1.5">
          {queries.map((q, i) => {
            const active = i === qIdx;
            return (
              <motion.div
                key={q.dept}
                animate={{
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                  backgroundColor: active ? "#ffffff" : "rgba(255,255,255,0.75)",
                }}
                className="rounded-[9px] border px-2 py-1.5 text-center text-[9.5px] font-semibold text-[#18181b] shadow-xs"
              >
                {q.dept}
              </motion.div>
            );
          })}
        </div>

        {/* Cited Internal Answer Card */}
        <motion.div
          key={current.dept}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[13px] border border-[#d8ccfb] bg-white p-3.5 shadow-[0_12px_26px_-12px_rgba(109,40,217,0.18)]"
        >
          <div className="rounded-[8px] bg-[#f8f7fc] px-2.5 py-1.5 text-[9.5px] font-semibold text-[#52525b]">
            &ldquo;{current.question}&rdquo;
          </div>
          <p className="mt-2 text-[10.5px] leading-[1.45] text-[#18181b]">
            {current.answer}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1eefb] pt-2">
            <span className="rounded bg-[#f3efff] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#6d28d9]">
              {current.source}
            </span>
            <span className="text-[8.5px] font-semibold text-[#059669]">
              Approved Doc ✓
            </span>
          </div>
        </motion.div>
      </div>
    </ChatWindowFrame>
  );
}

