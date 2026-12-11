"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

function BpaCanvasFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[260px] w-full flex-col overflow-hidden rounded-[16px] border border-[#e6e0f8] bg-gradient-to-b from-[#fcfbff] via-[#f7f4ff] to-[#eee8fd] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] sm:h-[280px]">
      {/* Subtle animated lavender aura matching AI Agents window family */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-[#c4b5fd]/50 blur-2xl"
      />

      {/* Signature macOS Top Bar */}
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

      {/* Stage */}
      <div className="relative z-10 flex flex-1 items-center justify-center p-3.5 sm:p-4">
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. Workflow Analysis & Mapping — Before vs. After Process Audit           */
/* -------------------------------------------------------------------------- */

export function DiagramWorkflowAnalysis() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 4), 1400);
    return () => clearInterval(id);
  }, []);

  const manualSteps = [
    { label: "Intake", flag: null },
    { label: "Copy-Paste", flag: "Delay" },
    { label: "Email Chase", flag: "Bottleneck" },
    { label: "Report", flag: null },
  ];

  const autoSteps = ["Capture", "Validate", "Route", "Log"];

  return (
    <BpaCanvasFrame>
      <div className="flex w-full max-w-[430px] flex-col gap-3.5">
        {/* Before Row: Manual Friction */}
        <div className="rounded-[12px] border border-[#e6e0f8] bg-white/90 p-3 shadow-[0_4px_14px_rgba(109,40,217,0.05)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[9.5px] font-semibold tracking-wide text-[#71717a] uppercase">
              Current Manual Flow
            </span>
            <span className="rounded-full bg-[#fef2f2] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#dc2626]">
              4.2 hrs / cycle
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {manualSteps.map((s) => (
              <div
                key={s.label}
                className={`relative rounded-[8px] border px-2 py-1.5 text-center ${
                  s.flag
                    ? "border-[#fecaca] bg-[#fff5f5]"
                    : "border-[#ece8f8] bg-[#faf9fe]"
                }`}
              >
                <span className="block truncate text-[9.5px] font-semibold text-[#27272a]">
                  {s.label}
                </span>
                {s.flag && (
                  <span className="mt-0.5 block text-[7.5px] font-bold text-[#dc2626]">
                    {s.flag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* After Row: Automated Streamlined Flow */}
        <div className="rounded-[12px] border border-[#d8ccfb] bg-white p-3 shadow-[0_12px_26px_-10px_rgba(109,40,217,0.2)]">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[9.5px] font-semibold tracking-wide text-[#6d28d9] uppercase">
              Mapped Automated Flow
            </span>
            <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#059669]">
              12 sec · Zero manual
            </span>
          </div>

          <div className="relative grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {autoSteps.map((label, idx) => {
              const active = phase >= idx;
              return (
                <motion.div
                  key={label}
                  animate={{
                    borderColor: active ? "#7c3aed" : "#ece8f8",
                    backgroundColor: active ? "#f5f3ff" : "#faf9fe",
                    scale: phase === idx ? 1.04 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center rounded-[8px] border px-2 py-2"
                >
                  <span
                    className={`flex size-4 items-center justify-center rounded-full text-[8.5px] font-bold transition-colors ${
                      active
                        ? "bg-[#7c3aed] text-white"
                        : "bg-[#e4e0f2] text-[#71717a]"
                    }`}
                  >
                    ✓
                  </span>
                  <span className="mt-1 text-[9.5px] font-semibold text-[#18181b]">
                    {label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </BpaCanvasFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Lead & Enquiry Automation — Live Routing Feed & Instant SLA Metrics    */
/* -------------------------------------------------------------------------- */

export function DiagramLeadEnquiry() {
  const [activeLead, setActiveLead] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActiveLead((l) => (l + 1) % 3), 2100);
    return () => clearInterval(id);
  }, []);

  const rows = [
    {
      source: "Website Form",
      lead: "Enterprise Ops Enquiry",
      owner: "Sales Pod A",
      tag: "High Intent",
      ms: "62ms",
    },
    {
      source: "Pricing Page",
      lead: "Multi-Brand CRM Sync",
      owner: "Solutions Desk",
      tag: "Qualified",
      ms: "74ms",
    },
    {
      source: "Partner Portal",
      lead: "Agency Rollout Request",
      owner: "Partner Team",
      tag: "Priority",
      ms: "58ms",
    },
  ];

  return (
    <BpaCanvasFrame>
      <div className="flex w-full max-w-[430px] flex-col gap-2.5">
        {/* Top Live KPI Mini-Strip */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "Captured Today", v: "148" },
            { k: "Auto-Routed", v: "100%" },
            { k: "Avg Speed", v: "64ms" },
          ].map((m) => (
            <div
              key={m.k}
              className="rounded-[9px] border border-[#e6e0f8] bg-white px-2.5 py-1.5 shadow-[0_2px_10px_rgba(109,40,217,0.05)]"
            >
              <span className="block text-[8px] font-medium text-[#71717a]">
                {m.k}
              </span>
              <span className="font-mono text-[13px] font-bold text-[#18181b]">
                {m.v}
              </span>
            </div>
          ))}
        </div>

        {/* Live Enquiry Routing Stream */}
        <div className="space-y-1.5">
          {rows.map((row, idx) => {
            const isActive = idx === activeLead;
            return (
              <motion.div
                key={row.lead}
                animate={{
                  scale: isActive ? 1.02 : 1,
                  borderColor: isActive ? "#7c3aed" : "#e6e0f8",
                  backgroundColor: isActive ? "#ffffff" : "rgba(255,255,255,0.8)",
                }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between gap-2 rounded-[10px] border px-3 py-2 shadow-[0_4px_12px_rgba(109,40,217,0.05)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[10.5px] font-semibold text-[#18181b]">
                      {row.lead}
                    </span>
                    <span className="rounded bg-[#f3efff] px-1.5 py-0.5 text-[8px] font-semibold text-[#6d28d9]">
                      {row.tag}
                    </span>
                  </div>
                  <span className="mt-0.5 block text-[8.5px] text-[#71717a]">
                    {row.source} → <strong className="text-[#18181b]">{row.owner}</strong>
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="font-mono text-[8.5px] text-[#71717a]">
                    {row.ms}
                  </span>
                  <span
                    className={`flex size-4 items-center justify-center rounded-full text-[8.5px] font-bold text-white ${
                      isActive ? "bg-[#7c3aed]" : "bg-[#22c55e]"
                    }`}
                  >
                    ✓
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </BpaCanvasFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Approvals & Request Workflows — Live Multi-Stage Stepper & Ticket      */
/* -------------------------------------------------------------------------- */

export function DiagramApprovalsWorkflow() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStage((s) => (s + 1) % 3), 1900);
    return () => clearInterval(id);
  }, []);

  const steps = ["Submitted", "Manager Review", "Finance Approved"];
  const statusMeta = [
    { label: "Waiting for Manager", color: "#d97706", bg: "#fef3c7" },
    { label: "Reviewed · Routing to Finance", color: "#6d28d9", bg: "#f3efff" },
    { label: "Approved & Logged", color: "#059669", bg: "#d1fae5" },
  ];
  const currentStatus = statusMeta[stage];

  return (
    <BpaCanvasFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-3.5">
        {/* Horizontal Animated Stepper */}
        <div className="rounded-[12px] border border-[#e6e0f8] bg-white px-4 py-3.5 shadow-[0_4px_14px_rgba(109,40,217,0.05)]">
          <div className="relative flex items-center justify-between">
            <div className="absolute left-4 right-4 top-3 h-[2px] bg-[#ede9fe]" />
            <motion.div
              animate={{ width: stage === 0 ? "12%" : stage === 1 ? "50%" : "92%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-4 top-3 h-[2px] bg-gradient-to-r from-[#7c3aed] to-[#22c55e]"
            />

            {steps.map((label, idx) => {
              const completed = stage >= idx;
              return (
                <div key={label} className="relative z-10 flex flex-col items-center">
                  <motion.span
                    animate={{
                      scale: stage === idx ? 1.15 : 1,
                      backgroundColor: completed ? "#7c3aed" : "#ffffff",
                      borderColor: completed ? "#7c3aed" : "#d8ccfb",
                      color: completed ? "#ffffff" : "#71717a",
                    }}
                    className="flex size-6 items-center justify-center rounded-full border-2 text-[9.5px] font-bold shadow-sm"
                  >
                    {completed ? "✓" : idx + 1}
                  </motion.span>
                  <span className="mt-1.5 text-[9px] font-semibold text-[#27272a]">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Request Ticket Card */}
        <div className="rounded-[12px] border border-[#d8ccfb] bg-white p-3.5 shadow-[0_12px_26px_-12px_rgba(109,40,217,0.2)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[9px] font-semibold text-[#71717a]">
                REQ-4821 · VENDOR PO
              </span>
              <h4 className="mt-0.5 text-[12px] font-bold text-[#18181b]">
                Annual Cloud Infrastructure Renewal
              </h4>
            </div>
            <motion.span
              key={currentStatus.label}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                backgroundColor: currentStatus.bg,
                color: currentStatus.color,
              }}
              className="shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold"
            >
              {currentStatus.label}
            </motion.span>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#f1eefb] pt-2 text-[9px] text-[#71717a]">
            <span>Auto-notified via Slack &amp; Email</span>
            <span className="font-mono font-semibold text-[#18181b]">
              Audit #100%
            </span>
          </div>
        </div>
      </div>
    </BpaCanvasFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Data & Document Automation — Live Laser Document Scanner + Sync Table  */
/* -------------------------------------------------------------------------- */

export function DiagramDataDocuments() {
  const [syncIdx, setSyncIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSyncIdx((s) => (s + 1) % 4), 1400);
    return () => clearInterval(id);
  }, []);

  const targets = [
    { name: "Salesforce", field: "Account Updated", src: "/images/ai-services/tools/Salesforce.svg" },
    { name: "HubSpot", field: "Deal Synced", src: "/images/ai-services/tools/HubSpot.svg" },
    { name: "Stripe", field: "Invoice Matched", src: "/images/ai-services/tools/stripe.svg" },
    { name: "Slack", field: "Team Notified", src: "/images/ai-services/tools/slack.svg" },
  ];

  return (
    <BpaCanvasFrame>
      <div className="grid w-full max-w-[430px] grid-cols-1 items-center gap-2.5 sm:grid-cols-12 sm:gap-3">
        {/* Left Animated Document Scanner */}
        <div className="relative overflow-hidden rounded-[12px] border border-[#d8ccfb] bg-white p-3 shadow-[0_10px_24px_-10px_rgba(109,40,217,0.2)] sm:col-span-5">
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 118, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 top-2 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#7c3aed] to-transparent shadow-[0_0_12px_2px_rgba(124,58,237,0.55)]"
          />

          <div className="flex items-center justify-between border-b border-[#f1eefb] pb-2">
            <span className="rounded bg-[#f3efff] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#6d28d9]">
              INVOICE.PDF
            </span>
            <span className="font-mono text-[8px] text-[#059669]">OCR</span>
          </div>

          <div className="mt-2.5 space-y-2 text-[9px]">
            <div className="flex justify-between">
              <span className="text-[#71717a]">Vendor</span>
              <span className="font-semibold text-[#18181b]">Acme Corp</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717a]">Amount</span>
              <span className="font-mono font-semibold text-[#18181b]">$12,450</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717a]">Due Date</span>
              <span className="font-mono font-semibold text-[#18181b]">Dec 30</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717a]">Checks</span>
              <span className="font-semibold text-[#059669]">Passed ✓</span>
            </div>
          </div>
        </div>

        {/* Right Live Destination Sync Rows */}
        <div className="grid grid-cols-2 gap-1.5 sm:col-span-7 sm:block sm:space-y-1.5">
          {targets.map((item, idx) => {
            const active = syncIdx === idx;
            return (
              <motion.div
                key={item.name}
                animate={{
                  scale: active ? 1.02 : 1,
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between rounded-[9px] border bg-white px-2.5 py-1.5 shadow-[0_3px_10px_rgba(109,40,217,0.05)]"
              >
                <div className="flex items-center gap-2">
                  <div className="flex size-6 items-center justify-center rounded-[6px] bg-[#faf9fe] p-1">
                    <img
                      src={item.src}
                      alt={item.name}
                      className="max-h-4 max-w-4 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <span className="block text-[9.5px] font-semibold text-[#18181b]">
                      {item.name}
                    </span>
                    <span className="block text-[8px] text-[#71717a]">
                      {item.field}
                    </span>
                  </div>
                </div>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[8px] font-semibold ${
                    active
                      ? "bg-[#f3efff] text-[#6d28d9]"
                      : "bg-[#ecfdf5] text-[#059669]"
                  }`}
                >
                  {active ? "Syncing" : "Synced"}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </BpaCanvasFrame>
  );
}
