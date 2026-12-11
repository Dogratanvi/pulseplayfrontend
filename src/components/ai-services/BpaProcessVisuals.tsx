"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  01. Process Discovery & Goal Alignment                                    */
/* -------------------------------------------------------------------------- */

function BpaProcessDiscovery() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 1900);
    return () => clearInterval(id);
  }, []);

  const bottlenecks = [
    { task: "Manual Order Entry", saved: "-14h / wk", pct: 92 },
    { task: "Duplicate CRM Sync", saved: "-9h / wk", pct: 88 },
    { task: "Approval Chasing", saved: "-11h / wk", pct: 95 },
  ];

  const active = bottlenecks[idx];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Friction audit
        </span>
        <span className="rounded-full bg-[#fff7ed] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#ea580c]">
          3 Bottlenecks
        </span>
      </div>

      <div className="space-y-2">
        {bottlenecks.map((item, i) => {
          const isCurrent = i === idx;
          return (
            <motion.div
              key={item.task}
              animate={{
                scale: isCurrent ? 1.02 : 1,
                borderColor: isCurrent ? "#18181b" : "#e4e4e7",
                backgroundColor: isCurrent ? "#ffffff" : "#fafafa",
              }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between rounded-[10px] border px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex size-4 items-center justify-center rounded-full text-[8.5px] font-bold ${
                    isCurrent
                      ? "bg-[#10b981] text-white"
                      : "bg-[#fee2e2] text-[#dc2626]"
                  }`}
                >
                  {isCurrent ? "✓" : "!"}
                </span>
                <span className="text-[11px] font-semibold text-[#18181b]">
                  {item.task}
                </span>
              </div>
              <span className="font-mono text-[9.5px] font-semibold text-[#059669]">
                {item.saved}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[10px]">
        <span className="font-medium text-[#71717a]">Projected savings</span>
        <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-white">
          {active.pct}% Automated
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. Workflow Mapping & Integrations                                       */
/* -------------------------------------------------------------------------- */

function BpaProcessMapping() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const nodes = [
    { tag: "TRIGGER", label: "Incoming ERP / Webhook Event" },
    { tag: "MAP", label: "Validate Schema & Route Apps" },
    { tag: "GUARD", label: "Auto-Retry & Exception Alert" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Workflow blueprint
        </span>
        <span className="rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#6d28d9]">
          3-Step Map
        </span>
      </div>

      <div className="space-y-1.5">
        {nodes.map((node, i) => {
          const active = step === i;
          return (
            <div key={node.tag}>
              <motion.div
                animate={{
                  borderColor: active ? "#7c3aed" : "#e4e4e7",
                  backgroundColor: active ? "#faf8ff" : "#fafafa",
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between rounded-[10px] border px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#18181b] px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">
                    {node.tag}
                  </span>
                  <span className="text-[10.5px] font-semibold text-[#18181b]">
                    {node.label}
                  </span>
                </div>
                <span
                  className={`size-2 rounded-full ${
                    active ? "animate-pulse bg-[#7c3aed]" : "bg-[#d4d4d8]"
                  }`}
                />
              </motion.div>
              {i < nodes.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <span className="h-2.5 w-[1.5px] bg-[#d4d4d8]" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Connected: CRM · ERP · Slack</span>
        <span className="font-semibold text-[#059669]">Zero drops</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. Pipeline Build & Scenario Testing                                     */
/* -------------------------------------------------------------------------- */

function BpaProcessTesting() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 3), 1600);
    return () => clearInterval(id);
  }, []);

  const runs = [
    { endpoint: "POST /order-sync", ms: "68ms", status: "200 OK" },
    { endpoint: "RETRY /webhook-err", ms: "42ms", status: "RECOVERED" },
    { endpoint: "LOAD 500 req/min", ms: "91ms", status: "PASSED" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Pipeline runner
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          &lt;100ms
        </span>
      </div>

      <div className="space-y-1.5 font-mono">
        {runs.map((r, i) => {
          const active = tick === i;
          return (
            <motion.div
              key={r.endpoint}
              animate={{
                borderColor: active ? "#10b981" : "#e4e4e7",
                backgroundColor: active ? "#f0fdf4" : "#fafafa",
              }}
              className="flex items-center justify-between rounded-[9px] border px-2.5 py-2 text-[9.5px]"
            >
              <span className="font-semibold text-[#18181b]">{r.endpoint}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[#71717a]">{r.ms}</span>
                <span className="rounded bg-[#ecfdf5] px-1.5 py-0.5 text-[8px] font-bold text-[#059669]">
                  {r.status}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Live Execution Speed Bar */}
      <div className="mt-3 rounded-[9px] bg-[#141416] px-3 py-2 text-white">
        <div className="flex items-center justify-between font-mono text-[9px]">
          <span className="text-[#a1a1aa]">PRODUCTION STRESS TEST</span>
          <span className="text-[#86efac]">100% PASS</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <motion.div
            animate={{ width: ["62%", "100%", "84%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[#34d399] to-[#60a5fa]"
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. Handover Notes & SLA Reporting                                        */
/* -------------------------------------------------------------------------- */

function BpaProcessHandover() {
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFocus((f) => (f + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const docs = [
    "Runbook & Architecture Notes",
    "White-Label Client SLA Report",
    "Error Alerts & Escalation Guide",
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          SLA &amp; handover
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[9px] font-semibold text-[#059669]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#10b981]" />
          Signed Off
        </span>
      </div>

      {/* 2-Col Live SLA Metrics */}
      <div className="mb-3 grid grid-cols-2 gap-2">
        <div className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2">
          <span className="block text-[8.5px] font-medium text-[#71717a]">
            SLA Uptime
          </span>
          <span className="font-mono text-[15px] font-bold text-[#111111]">
            99.98%
          </span>
        </div>
        <div className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2">
          <span className="block text-[8.5px] font-medium text-[#71717a]">
            Time Reclaimed
          </span>
          <span className="font-mono text-[15px] font-bold text-[#059669]">
            34h / wk
          </span>
        </div>
      </div>

      {/* Handover Checklist */}
      <div className="space-y-1.5">
        {docs.map((item, i) => (
          <motion.div
            key={item}
            animate={{
              borderColor: focus === i ? "#18181b" : "#e4e4e7",
            }}
            className="flex items-center gap-2 rounded-[9px] border bg-white px-2.5 py-1.5"
          >
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-[8.5px] font-bold text-white">
              ✓
            </span>
            <span className="truncate text-[10.5px] font-medium text-[#18181b]">
              {item}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function BpaProcessVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <BpaProcessDiscovery />;
    case 1:
      return <BpaProcessMapping />;
    case 2:
      return <BpaProcessTesting />;
    case 3:
    default:
      return <BpaProcessHandover />;
  }
}

