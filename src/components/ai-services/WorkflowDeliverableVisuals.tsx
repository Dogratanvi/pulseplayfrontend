"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

function WorkflowWindowFrame({ children }: { children: ReactNode }) {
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
/*  1. App & Platform Integrations — 8-App Live Sync Grid                     */
/* -------------------------------------------------------------------------- */

export function DiagramAppIntegrations() {
  const [pair, setPair] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPair((p) => (p + 1) % 4), 1500);
    return () => clearInterval(id);
  }, []);

  const apps = [
    { name: "Notion", src: "/images/ai-services/tools/notion.svg" },
    { name: "Salesforce", src: "/images/ai-services/tools/Salesforce.svg" },
    { name: "HubSpot", src: "/images/ai-services/tools/HubSpot.svg" },
    { name: "Slack", src: "/images/ai-services/tools/slack.svg" },
    { name: "Gmail", src: "/images/ai-services/tools/gmail.svg" },
    { name: "Stripe", src: "/images/ai-services/tools/stripe.svg" },
    { name: "Jira", src: "/images/ai-services/tools/jira.svg" },
    { name: "Calendar", src: "/images/ai-services/tools/google-Calendar.svg" },
  ];

  const syncLabels = [
    "Notion ↔ Salesforce synced",
    "HubSpot ↔ Slack alert fired",
    "Gmail ↔ Stripe invoice matched",
    "Jira ↔ Calendar sprint updated",
  ];

  return (
    <WorkflowWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-3">
        <div className="grid grid-cols-4 gap-2">
          {apps.map((app, idx) => {
            const active = idx === pair * 2 || idx === pair * 2 + 1;
            return (
              <motion.div
                key={app.name}
                animate={{
                  scale: active ? 1.06 : 1,
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                  boxShadow: active
                    ? "0 8px 20px -6px rgba(124,58,237,0.3)"
                    : "0 3px 10px rgba(109,40,217,0.05)",
                }}
                transition={{ duration: 0.3 }}
                className="relative flex h-12 items-center justify-center rounded-[11px] border bg-white p-2"
              >
                <img
                  src={app.src}
                  alt={app.name}
                  className="max-h-5 max-w-10 w-auto object-contain"
                />
                {active && (
                  <span className="absolute -right-1 -top-1 size-2 rounded-full bg-[#22c55e] ring-2 ring-white" />
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[11px] border border-[#d8ccfb] bg-white px-3.5 py-2 shadow-sm">
          <span className="text-[10px] font-semibold text-[#18181b]">
            {syncLabels[pair]}
          </span>
          <span className="rounded-full bg-[#f3efff] px-2.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#6d28d9]">
            400+ Apps
          </span>
        </div>
      </div>
    </WorkflowWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Lead Management Workflows — Validate, Dedupe & Assign                  */
/* -------------------------------------------------------------------------- */

export function DiagramLeadManagement() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 4), 1500);
    return () => clearInterval(id);
  }, []);

  const pipeline = [
    { label: "Capture", detail: "Form + Ads" },
    { label: "Validate", detail: "Email OK" },
    { label: "Dedupe", detail: "0 dupes" },
    { label: "Assign", detail: "AE Notified" },
  ];

  return (
    <WorkflowWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {pipeline.map((p, idx) => {
            const done = step >= idx;
            return (
              <motion.div
                key={p.label}
                animate={{
                  scale: step === idx ? 1.04 : 1,
                  borderColor: done ? "#7c3aed" : "#e6e0f8",
                  backgroundColor: done ? "#ffffff" : "rgba(255,255,255,0.75)",
                }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center rounded-[11px] border p-2.5 text-center shadow-[0_4px_12px_rgba(109,40,217,0.05)]"
              >
                <span
                  className={`flex size-5 items-center justify-center rounded-full text-[9px] font-bold ${
                    done
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#ede9fe] text-[#7c3aed]"
                  }`}
                >
                  {done ? "✓" : idx + 1}
                </span>
                <span className="mt-1.5 text-[10px] font-bold text-[#18181b]">
                  {p.label}
                </span>
                <span className="mt-0.5 text-[8.5px] text-[#71717a]">
                  {p.detail}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-[12px] border border-[#d8ccfb] bg-white px-3.5 py-2.5 shadow-[0_10px_24px_-10px_rgba(109,40,217,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="block text-[10.5px] font-bold text-[#18181b]">
                priya@acmesaas.io · New Inbound Lead
              </span>
              <span className="text-[9px] text-[#71717a]">
                Merged existing contact · Follow-up sequence triggered
              </span>
            </div>
            <span className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 text-[8.5px] font-semibold text-[#059669]">
              Clean Record ✓
            </span>
          </div>
        </div>
      </div>
    </WorkflowWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. AI-Powered Automations — Raw Input → Structured Extraction             */
/* -------------------------------------------------------------------------- */

export function DiagramAiAutomations() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 2300);
    return () => clearInterval(id);
  }, []);

  const examples = [
    {
      raw: "Hi team, we need 120 licenses deployed by Q2 for our EU branches.",
      intent: "Enterprise Quote",
      priority: "High",
      summary: "120 seats · Q2 EU rollout",
    },
    {
      raw: "Attached is signed MSA #402 with net-30 billing terms updated.",
      intent: "Contract Sync",
      priority: "Billing",
      summary: "MSA #402 · Net-30 terms",
    },
    {
      raw: "Webhook failed twice on order sync, please check inventory API.",
      intent: "Ops Escalation",
      priority: "Urgent",
      summary: "Inventory API retry needed",
    },
  ];

  const current = examples[idx];

  return (
    <WorkflowWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        {/* Raw Unstructured Input */}
        <div className="rounded-[11px] border border-[#e6e0f8] bg-white/90 px-3 py-2.5">
          <span className="block font-mono text-[8px] font-semibold tracking-wider text-[#71717a] uppercase">
            Incoming Unstructured Text
          </span>
          <motion.p
            key={current.raw}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-1 text-[10px] leading-[1.4] text-[#3f3f46]"
          >
            &ldquo;{current.raw}&rdquo;
          </motion.p>
        </div>

        {/* Structured AI Output */}
        <motion.div
          key={current.intent}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[12px] border border-[#d8ccfb] bg-white p-3 shadow-[0_12px_26px_-12px_rgba(109,40,217,0.2)]"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f3efff] px-2 py-0.5 text-[8.5px] font-semibold text-[#6d28d9]">
              ✦ Extracted &amp; Classified
            </span>
            <span className="font-mono text-[8.5px] font-semibold text-[#059669]">
              JSON Ready
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[9px]">
            <div className="rounded-[8px] bg-[#faf9fe] px-2 py-1.5">
              <span className="block text-[7.5px] text-[#71717a]">Intent</span>
              <span className="block truncate font-semibold text-[#18181b]">
                {current.intent}
              </span>
            </div>
            <div className="rounded-[8px] bg-[#faf9fe] px-2 py-1.5">
              <span className="block text-[7.5px] text-[#71717a]">Tag</span>
              <span className="block truncate font-semibold text-[#6d28d9]">
                {current.priority}
              </span>
            </div>
            <div className="rounded-[8px] bg-[#faf9fe] px-2 py-1.5">
              <span className="block text-[7.5px] text-[#71717a]">Summary</span>
              <span className="block truncate font-semibold text-[#18181b]">
                {current.summary}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </WorkflowWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Scheduled & Event-Based Workflows — Cron & Event Trigger Board         */
/* -------------------------------------------------------------------------- */

export function DiagramScheduledEvents() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const jobs = [
    {
      name: "Daily CRM & Billing Sync",
      cadence: "08:00 UTC · Cron",
      status: "Completed",
    },
    {
      name: "New Order Inventory Update",
      cadence: "Event · Webhook",
      status: "Triggered",
    },
    {
      name: "Weekly Client KPI Digest",
      cadence: "Mon 09:00 · Cron",
      status: "Scheduled",
    },
  ];

  return (
    <WorkflowWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2">
        {jobs.map((job, idx) => {
          const isRunning = active === idx;
          return (
            <motion.div
              key={job.name}
              animate={{
                scale: isRunning ? 1.02 : 1,
                borderColor: isRunning ? "#7c3aed" : "#e6e0f8",
              }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[11px] border bg-white px-3.5 py-2.5 shadow-[0_4px_14px_rgba(109,40,217,0.06)]"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-[7px] text-[10px] font-bold ${
                    isRunning
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#f3efff] text-[#6d28d9]"
                  }`}
                >
                  {idx === 1 ? "⚡" : "⏱"}
                </span>
                <div>
                  <span className="block text-[10.5px] font-bold text-[#18181b]">
                    {job.name}
                  </span>
                  <span className="block font-mono text-[8.5px] text-[#71717a]">
                    {job.cadence}
                  </span>
                </div>
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[8.5px] font-semibold ${
                  isRunning
                    ? "bg-[#f3efff] text-[#6d28d9]"
                    : "bg-[#ecfdf5] text-[#059669]"
                }`}
              >
                {isRunning ? "Running..." : job.status}
              </span>
            </motion.div>
          );
        })}
      </div>
    </WorkflowWindowFrame>
  );
}

