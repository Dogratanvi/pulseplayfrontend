"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

function RagWindowFrame({ children }: { children: ReactNode }) {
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
/*  1. Internal Knowledge Assistants — Cited Company Policy Q&A               */
/* -------------------------------------------------------------------------- */

export function DiagramInternalKnowledge() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);

  const items = [
    {
      tab: "Onboarding",
      q: "What are the first-week IT setup steps?",
      a: "Complete SSO enrollment, install the VPN profile, and request repo access in IT Portal.",
      cite: "Onboarding_Guide.pdf · p.4",
    },
    {
      tab: "Policies",
      q: "What is our client data retention policy?",
      a: "Production logs are encrypted at rest and retained for 90 days per SOC2 compliance.",
      cite: "Security_Policy_v5.pdf · §2.1",
    },
    {
      tab: "Processes",
      q: "How do we escalate a P1 incident?",
      a: "Page #ops-oncall immediately and open a P1 ticket; target initial response is 15 mins.",
      cite: "Incident_Runbook.md · p.9",
    },
  ];

  const current = items[idx];

  return (
    <RagWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        <div className="grid grid-cols-3 gap-1.5">
          {items.map((item, i) => (
            <motion.div
              key={item.tab}
              animate={{
                borderColor: i === idx ? "#7c3aed" : "#e6e0f8",
                backgroundColor: i === idx ? "#ffffff" : "rgba(255,255,255,0.75)",
              }}
              className="rounded-[9px] border px-2 py-1.5 text-center text-[9.5px] font-semibold text-[#18181b] shadow-xs"
            >
              {item.tab}
            </motion.div>
          ))}
        </div>

        <motion.div
          key={current.tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[13px] border border-[#d8ccfb] bg-white p-3.5 shadow-[0_12px_26px_-12px_rgba(109,40,217,0.2)]"
        >
          <div className="rounded-[8px] bg-[#f8f7fc] px-2.5 py-1.5 text-[9.5px] font-semibold text-[#52525b]">
            &ldquo;{current.q}&rdquo;
          </div>
          <p className="mt-2 text-[10.5px] leading-[1.45] text-[#18181b]">
            {current.a}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1eefb] pt-2">
            <span className="rounded bg-[#f3efff] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#6d28d9]">
              {current.cite}
            </span>
            <span className="text-[8.5px] font-semibold text-[#059669]">
              100% Grounded ✓
            </span>
          </div>
        </motion.div>
      </div>
    </RagWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Document Search & Q&A — Semantic Vector Retrieval Ranking              */
/* -------------------------------------------------------------------------- */

export function DiagramDocumentSearch() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const matches = [
    { doc: "Enterprise_SLA_2026.pdf", page: "p.12", score: "98.6%" },
    { doc: "MSA_Renewal_Terms.docx", page: "p.04", score: "95.2%" },
    { doc: "Compliance_Handbook.pdf", page: "p.27", score: "91.4%" },
  ];

  return (
    <RagWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        {/* Semantic Query Bar */}
        <div className="flex items-center justify-between gap-2 rounded-[11px] border border-[#d8ccfb] bg-white px-3 py-2 shadow-sm">
          <div className="flex min-w-0 items-center gap-2">
            <svg viewBox="0 0 16 16" fill="none" className="size-3.5 shrink-0 text-[#7c3aed]" aria-hidden="true">
              <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.6" />
              <path d="m10.8 10.8 3.2 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="truncate text-[10px] font-semibold text-[#18181b]">
              What is our guaranteed enterprise uptime SLA?
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[8px] font-semibold text-[#059669]">
            0.42s
          </span>
        </div>

        {/* Ranked Semantic Matches */}
        <div className="space-y-1.5">
          {matches.map((m, idx) => {
            const highlighted = active === idx;
            return (
              <motion.div
                key={m.doc}
                animate={{
                  scale: highlighted ? 1.02 : 1,
                  borderColor: highlighted ? "#7c3aed" : "#e6e0f8",
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between gap-2 rounded-[10px] border bg-white px-3 py-2 shadow-[0_3px_10px_rgba(109,40,217,0.05)]"
              >
                <div className="min-w-0">
                  <span className="block truncate font-mono text-[9.5px] font-semibold text-[#18181b]">
                    {m.doc}
                  </span>
                  <span className="text-[8.5px] text-[#71717a]">
                    Cited chunk · {m.page}
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#6d28d9]">
                  {m.score}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </RagWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Product & Technical Knowledge Bots — Cited Technical Answers           */
/* -------------------------------------------------------------------------- */

export function DiagramTechnicalBot() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 2), 2600);
    return () => clearInterval(id);
  }, []);

  const guides = [
    {
      query: "Verify webhook HMAC-SHA256 signature?",
      code: "crypto.verify(sig, rawBody, SECRET_KEY)",
      doc: "Webhooks_API_v3.md · §4",
    },
    {
      query: "Set per-tenant rate limits on REST API?",
      code: "rateLimit: { windowMs: 60000, max: 300 }",
      doc: "Enterprise_SDK_Guide.md · §2",
    },
  ];

  const current = guides[step];

  return (
    <RagWindowFrame>
      <div className="w-full max-w-[410px] rounded-[14px] border border-[#d8ccfb] bg-white p-3.5 shadow-[0_14px_32px_-12px_rgba(109,40,217,0.2)]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3efff] px-2.5 py-0.5 text-[9px] font-semibold text-[#6d28d9]">
            ⚙ Technical Docs Bot
          </span>
          <span className="font-mono text-[8.5px] font-semibold text-[#059669]">
            Verified Docs
          </span>
        </div>

        <motion.div
          key={current.query}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-2"
        >
          <div className="rounded-[8px] bg-[#f8f7fc] px-2.5 py-1.5 text-[10px] font-semibold text-[#27272a]">
            {current.query}
          </div>
          <div className="overflow-x-auto rounded-[9px] bg-[#141416] px-3 py-2.5 font-mono text-[9.5px] text-[#a5b4fc]">
            {current.code}
          </div>
        </motion.div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1eefb] pt-2">
          <span className="rounded bg-[#faf9fe] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#6d28d9]">
            Source: {current.doc}
          </span>
          <span className="text-[8.5px] font-semibold text-[#059669]">
            Cited ✓
          </span>
        </div>
      </div>
    </RagWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Knowledge Base Integration — RBAC Scoped Sources                       */
/* -------------------------------------------------------------------------- */

export function DiagramKnowledgeIntegration() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 4), 1500);
    return () => clearInterval(id);
  }, []);

  const sources = [
    { name: "Notion Wiki", role: "All Staff", docs: "1,240", src: "/images/ai-services/tools/notion.svg" },
    { name: "Zendesk Help", role: "Public", docs: "680", src: "/images/ai-services/tools/z-icon.svg" },
    { name: "Jira Specs", role: "Engineering", docs: "920", src: "/images/ai-services/tools/jira.svg" },
    { name: "Slack Threads", role: "Ops Only", docs: "2,150", src: "/images/ai-services/tools/slack.svg" },
  ];

  return (
    <RagWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2">
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {sources.map((s, idx) => {
            const syncing = active === idx;
            return (
              <motion.div
                key={s.name}
                animate={{
                  scale: syncing ? 1.03 : 1,
                  borderColor: syncing ? "#7c3aed" : "#e6e0f8",
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between rounded-[11px] border bg-white px-2.5 py-2 shadow-[0_3px_10px_rgba(109,40,217,0.05)]"
              >
                <div className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-[7px] bg-[#faf9fe] p-1">
                    <img
                      src={s.src}
                      alt={s.name}
                      className="max-h-4 max-w-5 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <span className="block text-[9.5px] font-bold text-[#18181b]">
                      {s.name}
                    </span>
                    <span className="block text-[8px] text-[#71717a]">
                      RBAC: {s.role}
                    </span>
                  </div>
                </div>
                <span className="rounded bg-[#f3efff] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#6d28d9]">
                  {s.docs}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#d8ccfb] bg-white px-3 py-1.5 text-[9px] shadow-xs">
          <span className="font-semibold text-[#18181b]">
            SOC2 Role-Based Permissions Active
          </span>
          <span className="font-mono font-semibold text-[#059669]">
            Auto-Sync ✓
          </span>
        </div>
      </div>
    </RagWindowFrame>
  );
}
