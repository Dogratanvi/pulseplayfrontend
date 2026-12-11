"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  01. Discovery & Use Case Alignment                                        */
/* -------------------------------------------------------------------------- */

function ProcessVisualDiscovery() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 2000);
    return () => clearInterval(id);
  }, []);

  const cases = [
    { name: "Lead Qualification", impact: "High ROI", score: 94, color: "#7c3aed" },
    { name: "Support Triage", impact: "4x Faster", score: 88, color: "#2563eb" },
    { name: "Invoice Follow-ups", impact: "92% Auto", score: 96, color: "#ea580c" },
  ];

  const current = cases[active];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Use case alignment
        </span>
        <span className="rounded-full bg-[#f4f4f6] px-2 py-0.5 text-[9.5px] font-semibold text-[#52525b]">
          Discovery
        </span>
      </div>

      <div className="space-y-2">
        {cases.map((item, idx) => {
          const isSelected = idx === active;
          return (
            <motion.div
              key={item.name}
              animate={{
                scale: isSelected ? 1.02 : 1,
                borderColor: isSelected ? item.color : "#e4e4e7",
                backgroundColor: isSelected ? "#ffffff" : "#fafafa",
              }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between rounded-[10px] border px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[11.5px] font-semibold text-[#18181b]">
                  {item.name}
                </span>
              </div>
              <span className="rounded-full bg-[#f4f4f6] px-2 py-0.5 text-[9.5px] font-semibold text-[#3f3f46]">
                {item.impact}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Animated ROI / Readiness Meter */}
      <div className="mt-3.5 border-t border-[#f1f1f4] pt-3">
        <div className="flex items-center justify-between text-[10px] font-medium text-[#71717a]">
          <span>Automation readiness</span>
          <span className="font-mono font-semibold text-[#111111]">
            {current.score}%
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#ececf0]">
          <motion.div
            animate={{ width: `${current.score}%`, backgroundColor: current.color }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. Architecture & Permissions Planning                                   */
/* -------------------------------------------------------------------------- */

function ProcessVisualArchitecture() {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulseIdx((p) => (p + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const rules = [
    { label: "Human Approval Gate", enabled: true },
    { label: "Scoped API Permissions", enabled: true },
    { label: "Full Audit Trail", enabled: pulseIdx !== 2 },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Guardrails &amp; access
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[9.5px] font-semibold text-[#059669]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#10b981]" />
          Secured
        </span>
      </div>

      {/* Connected Sources */}
      <div className="mb-3 flex items-center gap-1.5">
        {["Knowledge Base", "CRM", "Webhooks"].map((src, i) => (
          <motion.span
            key={src}
            animate={{
              borderColor: pulseIdx === i ? "#7c3aed" : "#e4e4e7",
              color: pulseIdx === i ? "#6d28d9" : "#3f3f46",
            }}
            className="rounded-[7px] border bg-[#fafafa] px-2 py-1 text-[9.5px] font-semibold"
          >
            {src}
          </motion.span>
        ))}
      </div>

      {/* Animated Permission Toggles */}
      <div className="space-y-2">
        {rules.map((rule) => (
          <div
            key={rule.label}
            className="flex items-center justify-between rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[11px] font-medium text-[#18181b]">
              {rule.label}
            </span>
            <div
              className={`flex h-4.5 w-8 items-center rounded-full p-0.5 transition-colors duration-300 ${
                rule.enabled ? "bg-[#18181b]" : "bg-[#d4d4d8]"
              }`}
            >
              <motion.span
                animate={{ x: rule.enabled ? 14 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="size-3.5 rounded-full bg-white shadow-sm"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. Solution Development & Testing                                        */
/* -------------------------------------------------------------------------- */

function ProcessVisualTesting() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 4), 1500);
    return () => clearInterval(id);
  }, []);

  const bars = [48, 72, 58, 86, 64, 92, 76, 84];
  const tests = [
    { name: "Edge-case prompt guard", ms: "118ms" },
    { name: "CRM write-back accuracy", ms: "142ms" },
    { name: "Fallback handoff check", ms: "96ms" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Evaluation suite
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#059669]">
          99.4% PASS
        </span>
      </div>

      {/* Animated Test Rows */}
      <div className="mb-3 space-y-1.5">
        {tests.map((test, idx) => {
          const active = tick % 3 === idx;
          return (
            <motion.div
              key={test.name}
              animate={{
                borderColor: active ? "#10b981" : "#e4e4e7",
              }}
              className="flex items-center justify-between rounded-[9px] border bg-[#fafafa] px-2.5 py-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="flex size-4 items-center justify-center rounded-full bg-[#10b981] text-[8.5px] font-bold text-white">
                  ✓
                </span>
                <span className="text-[10.5px] font-medium text-[#18181b]">
                  {test.name}
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#71717a]">
                {test.ms}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Animated Latency / Confidence Equalizer */}
      <div className="rounded-[10px] border border-[#f1f1f4] bg-[#fafafa] px-3 py-2">
        <div className="mb-1.5 flex items-center justify-between text-[9px] font-medium text-[#71717a]">
          <span>Scenario benchmarks</span>
          <span className="font-mono text-[#18181b]">Avg 124ms</span>
        </div>
        <div className="flex h-8 items-end gap-1.5">
          {bars.map((height, idx) => (
            <motion.div
              key={idx}
              animate={{
                height: `${Math.min(100, height + ((tick + idx) % 3) * 8 - 8)}%`,
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex-1 rounded-t-[3px] bg-gradient-to-t from-[#6d28d9] to-[#a78bfa]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. Handover & White-Label Deployment                                     */
/* -------------------------------------------------------------------------- */

function ProcessVisualDeployment() {
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActiveRow((r) => (r + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const agents = [
    { name: "Sales Copilot", status: "Active" },
    { name: "Support Concierge", status: "Active" },
    { name: "Ops Sync Agent", status: "Active" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      {/* Custom Domain Header */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="block font-serif text-[19px] leading-none text-[#111111]">
            Your Brand
          </span>
          <span className="mt-1 block font-mono text-[9px] text-[#71717a]">
            ai.youragency.com
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[9.5px] font-semibold text-[#059669]">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-[#10b981]" />
          </span>
          Live
        </span>
      </div>

      {/* Active Deployed Agents */}
      <div className="mb-3 space-y-1.5">
        {agents.map((agent, idx) => {
          const highlighted = activeRow === idx;
          return (
            <motion.div
              key={agent.name}
              animate={{
                borderColor: highlighted ? "#18181b" : "#e4e4e7",
                backgroundColor: highlighted ? "#ffffff" : "#fafafa",
              }}
              className="flex items-center justify-between rounded-[9px] border px-3 py-2"
            >
              <span className="text-[11px] font-semibold text-[#18181b]">
                {agent.name}
              </span>
              <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#059669]">
                <span className="size-1.5 rounded-full bg-[#10b981]" />
                {agent.status}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Status */}
      <div className="flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>100% White-Label</span>
        <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-semibold text-white">
          99.98% Uptime
        </span>
      </div>
    </div>
  );
}

export function AiAgentsProcessVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <ProcessVisualDiscovery />;
    case 1:
      return <ProcessVisualArchitecture />;
    case 2:
      return <ProcessVisualTesting />;
    case 3:
    default:
      return <ProcessVisualDeployment />;
  }
}

