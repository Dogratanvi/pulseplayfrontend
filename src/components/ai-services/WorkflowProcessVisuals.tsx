"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  01. Trigger & Schema Definition                                           */
/* -------------------------------------------------------------------------- */

function WorkflowProcessSchema() {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setLine((l) => (l + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const fields = [
    { key: "event", val: '"lead.created"' },
    { key: "source", val: '"hubspot.webhook"' },
    { key: "target", val: '"slack + postgres"' },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Payload schema
        </span>
        <span className="rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#6d28d9]">
          JSON Typed
        </span>
      </div>

      <div className="space-y-1.5 rounded-[11px] bg-[#141416] p-3 font-mono text-[10px]">
        {fields.map((f, i) => (
          <motion.div
            key={f.key}
            animate={{
              backgroundColor:
                line === i ? "rgba(124,58,237,0.28)" : "rgba(255,255,255,0)",
            }}
            className="flex items-center justify-between rounded px-2 py-1"
          >
            <span className="text-[#a5b4fc]">&quot;{f.key}&quot;</span>
            <span className="text-[#86efac]">{f.val}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Schema validated</span>
        <span className="font-semibold text-[#059669]">Ready ✓</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. Workflow Logic & Authentication                                       */
/* -------------------------------------------------------------------------- */

function WorkflowProcessAuth() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const checks = [
    { label: "OAuth 2.0 Token Vault", badge: "Encrypted" },
    { label: "Conditional Branch Logic", badge: "Active" },
    { label: "API Rate-Limit Guard", badge: "Configured" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Auth &amp; logic
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[9px] font-semibold text-[#059669]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#10b981]" />
          Secured
        </span>
      </div>

      <div className="space-y-1.5">
        {checks.map((c, i) => (
          <motion.div
            key={c.label}
            animate={{
              borderColor: active === i ? "#7c3aed" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {c.label}
            </span>
            <span className="rounded bg-[#f3efff] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#6d28d9]">
              {c.badge}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Zero per-task SaaS tax</span>
        <span className="font-semibold text-[#18181b]">400+ APIs</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. Validation & Error Handlers                                           */
/* -------------------------------------------------------------------------- */

function WorkflowProcessRecovery() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const events = [
    { msg: "API Timeout Caught", tag: "Retry #1", tone: "#d97706" },
    { msg: "Backoff Queue Executed", tag: "450ms", tone: "#7c3aed" },
    { msg: "Payload Synced Cleanly", tag: "200 OK", tone: "#059669" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Error recovery
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          Auto-Retry
        </span>
      </div>

      <div className="space-y-1.5">
        {events.map((ev, i) => (
          <motion.div
            key={ev.msg}
            animate={{
              scale: step === i ? 1.02 : 1,
              borderColor: step === i ? ev.tone : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {ev.msg}
            </span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[8.5px] font-semibold text-white"
              style={{ backgroundColor: ev.tone }}
            >
              {ev.tag}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Dead-letter alerts enabled</span>
        <span className="font-semibold text-[#059669]">0 Data Loss</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. Edge-Case Testing & Deployment                                        */
/* -------------------------------------------------------------------------- */

function WorkflowProcessDeploy() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const cases = [
    "Null & Malformed Fields",
    "Duplicate Webhook Replay",
    "Peak Burst Load (1k/min)",
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Production deploy
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2.5 py-0.5 text-[9px] font-semibold text-[#059669]">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[#10b981]" />
          </span>
          Live
        </span>
      </div>

      <div className="space-y-1.5">
        {cases.map((c, i) => (
          <motion.div
            key={c}
            animate={{
              borderColor: idx === i ? "#18181b" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[9px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-medium text-[#18181b]">{c}</span>
            <span className="font-mono text-[8.5px] font-bold text-[#059669]">
              PASS ✓
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>100% White-Label</span>
        <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-semibold text-white">
          Deployed →
        </span>
      </div>
    </div>
  );
}

export function WorkflowProcessVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <WorkflowProcessSchema />;
    case 1:
      return <WorkflowProcessAuth />;
    case 2:
      return <WorkflowProcessRecovery />;
    case 3:
    default:
      return <WorkflowProcessDeploy />;
  }
}

