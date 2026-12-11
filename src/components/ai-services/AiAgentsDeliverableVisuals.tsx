"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

function WindowFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[260px] w-full flex-col overflow-hidden rounded-[16px] border border-[#e6e0f8] bg-gradient-to-b from-[#fcfbff] via-[#f7f4ff] to-[#eee8fd] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] sm:h-[280px]">
      {/* Subtle animated lavender aura */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-[#c4b5fd]/50 blur-2xl"
      />

      {/* macOS Top Bar */}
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

      {/* Interactive Canvas */}
      <div className="relative z-10 flex flex-1 items-center justify-center p-3.5 sm:p-4">
        {children}
      </div>
    </div>
  );
}

function GlowingBotIcon({ size = "md" }: { size?: "sm" | "md" }) {
  const box = size === "md" ? "size-11 sm:size-12 rounded-[14px]" : "size-9 rounded-[11px]";
  const svg = size === "md" ? "size-5 sm:size-6" : "size-4";
  return (
    <div className="relative flex items-center justify-center">
      <motion.span
        aria-hidden="true"
        animate={{ scale: [1, 1.32, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-[14px] bg-[#8b5cf6]/35"
      />
      <div
        className={`relative z-10 flex items-center justify-center border border-[#c4b5fd] bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white shadow-[0_10px_24px_-6px_rgba(124,58,237,0.55)] ${box}`}
      >
        <svg viewBox="0 0 24 24" fill="none" className={svg} aria-hidden="true">
          <path d="M12 4v2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="3.5" r="1.1" fill="currentColor" />
          <rect x="5" y="7" width="14" height="11" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="9.5" cy="12" r="1.2" fill="currentColor" />
          <circle cx="14.5" cy="12" r="1.2" fill="currentColor" />
          <path d="M9.5 15.2c.8.6 4.2.6 5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function MobileFlowArrow() {
  return (
    <div className="flex justify-center py-0.5 sm:hidden" aria-hidden="true">
      <svg viewBox="0 0 16 18" className="h-4 w-4 text-[#8b5cf6]" fill="none">
        <path d="M8 1v14m0 0-3.5-3.5M8 15l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  1. Custom AI Agent Development — Flowing Data Beams + Active Checkmarks   */
/* -------------------------------------------------------------------------- */

export function DiagramCustomAgent() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const inputs = [
    { label: "Docs", icon: "📄" },
    { label: "CRM DB", icon: "🗄️" },
    { label: "Web API", icon: "🌐" },
  ];

  const outputs = [
    { label: "Automate" },
    { label: "Trigger" },
    { label: "Sync" },
  ];

  return (
    <WindowFrame>
      <div className="flex w-full max-w-[430px] flex-col items-center justify-between gap-2 sm:flex-row sm:gap-1.5">
        {/* Input Nodes (3-col row on mobile, vertical stack on sm+) */}
        <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:flex-col sm:gap-2.5">
          {inputs.map((item, i) => {
            const active = step === i;
            return (
              <motion.div
                key={item.label}
                animate={{
                  scale: active ? 1.03 : 1,
                  borderColor: active ? "#8b5cf6" : "#e6e0f8",
                }}
                transition={{ duration: 0.35 }}
                className="flex h-9 items-center gap-1.5 rounded-[10px] border bg-white px-2 shadow-[0_4px_14px_rgba(109,40,217,0.07)] sm:h-10 sm:w-[110px] sm:gap-2 sm:px-2.5"
              >
                <span className="text-[11px] sm:text-[13px]">{item.icon}</span>
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-[9.5px] font-semibold text-[#18181b] sm:text-[10.5px]">
                    {item.label}
                  </span>
                  <div className="mt-1 hidden h-1 w-8 overflow-hidden rounded-full bg-[#ede9fe] sm:block">
                    {active && (
                      <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                        className="h-full w-full bg-[#7c3aed]"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <MobileFlowArrow />

        {/* Desktop Animated Left Flow Beams */}
        <svg viewBox="0 0 40 128" className="hidden h-[124px] w-8 shrink-0 sm:block" fill="none" aria-hidden="true">
          {["M0 18 C20 18, 20 64, 40 64", "M0 64 H40", "M0 110 C20 110, 20 64, 40 64"].map(
            (d, i) => (
              <g key={i}>
                <path d={d} stroke="#ddd6fe" strokeWidth="1.5" />
                <motion.path
                  d={d}
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="14 60"
                  animate={{ strokeDashoffset: [74, 0] }}
                  transition={{
                    duration: 1.8,
                    delay: i * 0.45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            )
          )}
        </svg>

        {/* Central AI Agent Card */}
        <div className="flex w-full items-center justify-between gap-3 rounded-[14px] border border-[#d8ccfb] bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(109,40,217,0.25)] sm:w-[112px] sm:shrink-0 sm:flex-col sm:p-3">
          <GlowingBotIcon size="sm" />
          <div className="flex flex-1 justify-end gap-2.5 sm:mt-2.5 sm:w-full sm:flex-col sm:gap-1.5">
            {["Parse", "Reason", "Act"].map((task, idx) => (
              <div key={task} className="flex items-center gap-1">
                <motion.span
                  animate={{
                    backgroundColor: step >= idx ? "#7c3aed" : "#ede9fe",
                    color: step >= idx ? "#ffffff" : "#7c3aed",
                  }}
                  className="flex size-3.5 items-center justify-center rounded-[4px] text-[8px] font-bold"
                >
                  ✓
                </motion.span>
                <span className="text-[9.5px] font-medium text-[#3f3f46]">
                  {task}
                </span>
              </div>
            ))}
          </div>
        </div>

        <MobileFlowArrow />

        {/* Desktop Animated Right Flow Beams */}
        <svg viewBox="0 0 40 128" className="hidden h-[124px] w-8 shrink-0 sm:block" fill="none" aria-hidden="true">
          {["M0 64 C20 64, 20 18, 40 18", "M0 64 H40", "M0 64 C20 64, 20 110, 40 110"].map(
            (d, i) => (
              <g key={i}>
                <path d={d} stroke="#ddd6fe" strokeWidth="1.5" />
                <motion.path
                  d={d}
                  stroke="#22c55e"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="14 60"
                  animate={{ strokeDashoffset: [74, 0] }}
                  transition={{
                    duration: 1.8,
                    delay: 0.3 + i * 0.45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            )
          )}
        </svg>

        {/* Output Action Nodes */}
        <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:flex-col sm:gap-2.5">
          {outputs.map((item, i) => {
            const active = step === i;
            return (
              <motion.div
                key={item.label}
                animate={{
                  scale: active ? 1.03 : 1,
                  borderColor: active ? "#22c55e" : "#e6e0f8",
                }}
                transition={{ duration: 0.35 }}
                className="flex h-9 items-center justify-between gap-1 rounded-[10px] border bg-white px-2 shadow-[0_4px_14px_rgba(109,40,217,0.07)] sm:h-10 sm:w-[110px] sm:gap-1.5 sm:px-2.5"
              >
                <span className="truncate text-[9.5px] font-semibold text-[#18181b] sm:text-[10.5px]">
                  {item.label}
                </span>
                <motion.span
                  animate={{ scale: active ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[8px] font-bold text-white sm:size-4 sm:text-[9px]"
                >
                  ✓
                </motion.span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </WindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. AI Copilots for Teams — Cycling Team Prompts + Live Copilot Response   */
/* -------------------------------------------------------------------------- */

export function DiagramTeamCopilots() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);

  const members = [
    {
      name: "Sarah · Sales",
      short: "Sarah",
      initials: "S",
      color: "#f97316",
      prompt: "Summarize Q4 enterprise pipeline",
      reply: "14 qualified deals ($420K). Top blocker: security review on 3 accounts.",
    },
    {
      name: "Alex · Ops",
      short: "Alex",
      initials: "A",
      color: "#6366f1",
      prompt: "Draft client onboarding checklist",
      reply: "Generated 8-step SOP with Slack alerts & automated Drive folder setup.",
    },
    {
      name: "Maya · Support",
      short: "Maya",
      initials: "M",
      color: "#10b981",
      prompt: "Find refund policy for annual plan",
      reply: "Prorated refund within 30 days (Policy_v4.pdf · §3.2). Ready to send.",
    },
  ];

  const current = members[activeIdx];

  return (
    <WindowFrame>
      <div className="grid w-full max-w-[440px] grid-cols-1 items-center gap-2.5 sm:grid-cols-12 sm:gap-3">
        {/* Team Member Queue (3-col pills on mobile, vertical stack on sm+) */}
        <div className="grid grid-cols-3 gap-1.5 sm:col-span-5 sm:flex sm:flex-col sm:gap-2">
          {members.map((m, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={m.name}
                animate={{
                  scale: isActive ? 1.02 : 0.99,
                  borderColor: isActive ? "#7c3aed" : "#e8e3f8",
                  backgroundColor: isActive ? "#ffffff" : "rgba(255,255,255,0.75)",
                }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-1.5 rounded-[10px] border p-1.5 shadow-[0_4px_14px_rgba(109,40,217,0.06)] sm:gap-2 sm:rounded-[11px] sm:p-2"
              >
                <span
                  className="flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white sm:size-6 sm:text-[10px]"
                  style={{ backgroundColor: m.color }}
                >
                  {m.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-[9.5px] font-semibold text-[#18181b] sm:hidden">
                    {m.short}
                  </span>
                  <span className="hidden truncate text-[10px] font-semibold text-[#18181b] sm:block">
                    {m.name}
                  </span>
                  <span className="hidden truncate text-[8.5px] text-[#71717a] sm:block">
                    {m.prompt}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Copilot Response Drawer */}
        <div className="flex min-h-[156px] flex-col justify-between rounded-[14px] border border-[#d8ccfb] bg-white p-3.5 shadow-[0_14px_32px_-12px_rgba(109,40,217,0.22)] sm:col-span-7 sm:h-[176px]">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3efff] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#6d28d9]">
                <span>✦</span> Team Copilot
              </span>
              <span className="font-mono text-[8.5px] text-[#10b981]">
                0.8s
              </span>
            </div>

            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-2.5 space-y-2"
            >
              <div className="rounded-[8px] bg-[#f8f7fc] px-2.5 py-1.5 text-[9.5px] font-medium text-[#52525b]">
                &ldquo;{current.prompt}&rdquo;
              </div>
              <p className="text-[10.5px] leading-[1.45] text-[#18181b]">
                {current.reply}
                <span className="ml-0.5 inline-block h-2.5 w-[1.5px] translate-y-[1px] animate-pulse bg-[#7c3aed]" />
              </p>
            </motion.div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#f1eefb] pt-2">
            <span className="text-[9px] text-[#71717a]">Verified context</span>
            <span className="rounded-full bg-[#6d28d9] px-3 py-1 text-[9px] font-semibold text-white shadow-sm">
              Insert Reply →
            </span>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Multi-Agent Workflows — Stage Handoffs + Orchestrator + Review Card    */
/* -------------------------------------------------------------------------- */

export function DiagramMultiAgent() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStage((s) => (s + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const agents = [
    { name: "Researcher", tag: "Collects data" },
    { name: "Analyst", tag: "Synthesizes" },
    { name: "QA Guard", tag: "Verifies rules" },
  ];

  const checks = ["Context verified", "Policy check passed", "Human approved"];

  return (
    <WindowFrame>
      <div className="flex w-full max-w-[430px] flex-col items-center justify-between gap-2 sm:flex-row">
        {/* 3 Specialized Agent Pills */}
        <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:flex-col sm:gap-2.5">
          {agents.map((a, i) => {
            const active = stage === i;
            return (
              <motion.div
                key={a.name}
                animate={{
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                }}
                transition={{ duration: 0.35 }}
                className="flex h-9 items-center gap-1.5 rounded-[10px] border bg-white px-2 shadow-[0_4px_14px_rgba(109,40,217,0.06)] sm:h-10 sm:w-[114px] sm:gap-2 sm:px-2.5"
              >
                <span
                  className={`flex size-4 shrink-0 items-center justify-center rounded-[5px] text-[8.5px] font-bold sm:size-5 sm:rounded-[6px] sm:text-[9px] ${
                    active
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#f3efff] text-[#7c3aed]"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[9px] font-semibold text-[#18181b] sm:text-[10px]">
                    {a.name}
                  </span>
                  <span className="hidden truncate text-[8px] text-[#71717a] sm:block">
                    {a.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <MobileFlowArrow />

        {/* Desktop Animated Flow */}
        <svg viewBox="0 0 36 124" className="hidden h-[120px] w-7 shrink-0 sm:block" fill="none" aria-hidden="true">
          {["M0 18 C18 18, 18 62, 36 62", "M0 62 H36", "M0 106 C18 106, 18 62, 36 62"].map(
            (d, i) => (
              <g key={i}>
                <path d={d} stroke="#ddd6fe" strokeWidth="1.5" />
                <motion.path
                  d={d}
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeDasharray="12 50"
                  animate={{ strokeDashoffset: [62, 0] }}
                  transition={{
                    duration: 1.6,
                    delay: i * 0.4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            )
          )}
        </svg>

        {/* Orchestrator + Review Gate (side-by-side on mobile, inline on sm+) */}
        <div className="flex w-full items-center justify-center gap-3 sm:contents">
          <GlowingBotIcon size="md" />

          {/* Animated Output Arrow */}
          <svg viewBox="0 0 28 24" className="h-5 w-6 shrink-0" fill="none" aria-hidden="true">
            <path d="M0 12h24" stroke="#ddd6fe" strokeWidth="1.8" />
            <motion.path
              d="M0 12h24"
              stroke="#7c3aed"
              strokeWidth="2"
              strokeDasharray="10 24"
              animate={{ strokeDashoffset: [34, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
            />
            <path
              d="m19.5 7.5 4.5 4.5-4.5 4.5"
              stroke="#7c3aed"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Reviewed Approval Card */}
          <div className="relative flex-1 rounded-[14px] border border-[#d8ccfb] bg-white p-3 shadow-[0_14px_30px_-10px_rgba(109,40,217,0.2)] sm:w-[136px] sm:flex-none">
            <motion.span
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#7c3aed] text-[11px] font-bold text-white shadow-md"
            >
              ✓
            </motion.span>
            <span className="block text-[9px] font-semibold tracking-wide text-[#71717a] uppercase">
              Review Gate
            </span>
            <div className="mt-2 space-y-1.5 sm:mt-2.5 sm:space-y-2">
              {checks.map((label, idx) => {
                const done = stage >= idx;
                return (
                  <div key={label} className="flex items-center gap-1.5">
                    <motion.span
                      animate={{
                        backgroundColor: done ? "#7c3aed" : "#ede9fe",
                        color: done ? "#ffffff" : "#7c3aed",
                      }}
                      className="flex size-3.5 shrink-0 items-center justify-center rounded-[4px] text-[8px] font-bold"
                    >
                      ✓
                    </motion.span>
                    <span className="truncate text-[9.5px] font-medium text-[#27272a]">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Business Tool Integration — Live Syncing Real Tool Logos               */
/* -------------------------------------------------------------------------- */

export function DiagramToolIntegration() {
  const [activeTool, setActiveTool] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActiveTool((t) => (t + 1) % 6), 1100);
    return () => clearInterval(id);
  }, []);

  const sources = [
    { badge: "DB", label: "Postgres" },
    { badge: "</>", label: "REST API" },
    { badge: "⚡", label: "Webhooks" },
  ];

  const tools = [
    { name: "Salesforce", src: "/images/ai-services/tools/Salesforce.svg" },
    { name: "HubSpot", src: "/images/ai-services/tools/HubSpot.svg" },
    { name: "Zendesk", src: "/images/ai-services/tools/z-icon.svg" },
    { name: "Slack", src: "/images/ai-services/tools/slack.svg" },
    { name: "Gmail", src: "/images/ai-services/tools/gmail.svg" },
    { name: "Calendar", src: "/images/ai-services/tools/google-Calendar.svg" },
  ];

  return (
    <WindowFrame>
      <div className="flex w-full max-w-[430px] flex-col items-center justify-between gap-2 sm:flex-row">
        {/* System Stack */}
        <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:flex-col sm:gap-2.5">
          {sources.map((src, i) => (
            <motion.div
              key={src.label}
              animate={{
                borderColor: activeTool % 3 === i ? "#7c3aed" : "#e6e0f8",
              }}
              className="flex h-9 items-center gap-1.5 rounded-[10px] border bg-white px-2 shadow-[0_4px_12px_rgba(109,40,217,0.06)] sm:h-10 sm:w-[108px] sm:gap-2 sm:px-2.5"
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-[6px] bg-[#f3efff] font-mono text-[8px] font-bold text-[#6d28d9] sm:text-[8.5px]">
                {src.badge}
              </span>
              <span className="truncate text-[9px] font-semibold text-[#18181b] sm:text-[10px]">
                {src.label}
              </span>
            </motion.div>
          ))}
        </div>

        <MobileFlowArrow />

        {/* Desktop Left Animated Beams */}
        <svg viewBox="0 0 34 124" className="hidden h-[120px] w-7 shrink-0 sm:block" fill="none" aria-hidden="true">
          {["M0 18 C17 18, 17 62, 34 62", "M0 62 H34", "M0 106 C17 106, 17 62, 34 62"].map(
            (d, i) => (
              <g key={i}>
                <path d={d} stroke="#ddd6fe" strokeWidth="1.5" />
                <motion.path
                  d={d}
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeDasharray="12 52"
                  animate={{ strokeDashoffset: [64, 0] }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            )
          )}
        </svg>

        {/* Central AI Hub */}
        <GlowingBotIcon size="md" />

        <MobileFlowArrow />

        {/* Desktop Right Animated Beams */}
        <svg viewBox="0 0 34 124" className="hidden h-[120px] w-7 shrink-0 sm:block" fill="none" aria-hidden="true">
          {["M0 62 C17 62, 17 18, 34 18", "M0 62 H34", "M0 62 C17 62, 17 106, 34 106"].map(
            (d, i) => (
              <g key={i}>
                <path d={d} stroke="#ddd6fe" strokeWidth="1.5" />
                <motion.path
                  d={d}
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeDasharray="12 52"
                  animate={{ strokeDashoffset: [64, 0] }}
                  transition={{
                    duration: 1.5,
                    delay: 0.25 + i * 0.35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </g>
            )
          )}
        </svg>

        {/* Live Syncing Real Tool Logos (6-col row on mobile, 2x3 grid on sm+) */}
        <div className="grid w-full grid-cols-6 gap-1.5 sm:w-auto sm:grid-cols-2 sm:gap-2">
          {tools.map((tool, idx) => {
            const syncing = activeTool === idx;
            return (
              <motion.div
                key={tool.name}
                animate={{
                  scale: syncing ? 1.08 : 1,
                  borderColor: syncing ? "#7c3aed" : "#e6e0f8",
                  boxShadow: syncing
                    ? "0 8px 20px -6px rgba(124,58,237,0.38)"
                    : "0 4px 12px rgba(109,40,217,0.06)",
                }}
                transition={{ duration: 0.3 }}
                className="relative flex h-10 items-center justify-center rounded-[10px] border bg-white p-1.5 sm:size-11 sm:rounded-[11px] sm:p-2"
              >
                <img
                  src={tool.src}
                  alt={tool.name}
                  className="max-h-4 max-w-6 w-auto object-contain sm:max-h-5 sm:max-w-7"
                />
                {syncing && (
                  <span className="absolute -right-1 -top-1 size-2 rounded-full bg-[#22c55e] ring-2 ring-white" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </WindowFrame>
  );
}
