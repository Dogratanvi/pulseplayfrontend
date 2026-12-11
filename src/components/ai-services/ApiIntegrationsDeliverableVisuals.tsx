"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

function ApiWindowFrame({ children }: { children: ReactNode }) {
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
/*  1. AI API Integration — Live REST/AI Endpoint Console                     */
/* -------------------------------------------------------------------------- */

export function DiagramAiApiIntegration() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 2100);
    return () => clearInterval(id);
  }, []);

  const calls = [
    {
      method: "POST",
      path: "/v1/ai/enrich-lead",
      ms: "142ms",
      payload: '{ "company": "Acme", "score": 94, "tier": "Enterprise" }',
    },
    {
      method: "POST",
      path: "/v1/ai/classify-ticket",
      ms: "118ms",
      payload: '{ "category": "Billing", "priority": "P1", "route": "Ops" }',
    },
    {
      method: "POST",
      path: "/v1/ai/summarize-doc",
      ms: "164ms",
      payload: '{ "tokens": 412, "citations": 3, "status": "verified" }',
    },
  ];

  const current = calls[idx];

  return (
    <ApiWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        {/* Endpoint Rows */}
        <div className="space-y-1.5 font-mono">
          {calls.map((c, i) => {
            const active = i === idx;
            return (
              <motion.div
                key={c.path}
                animate={{
                  scale: active ? 1.02 : 1,
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                }}
                className="flex items-center justify-between gap-2 rounded-[10px] border bg-white px-2.5 py-1.5 text-[9px] shadow-xs"
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="rounded bg-[#f3efff] px-1.5 py-0.5 text-[8px] font-bold text-[#6d28d9]">
                    {c.method}
                  </span>
                  <span className="truncate font-semibold text-[#18181b]">
                    {c.path}
                  </span>
                </div>
                <span className="shrink-0 text-[#059669]">200 · {c.ms}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Live JSON Response Bar */}
        <motion.div
          key={current.path}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-x-auto rounded-[10px] bg-[#141416] px-3 py-2 font-mono text-[9px] text-[#86efac]"
        >
          {current.payload}
        </motion.div>
      </div>
    </ApiWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. CRM, CMS & Database Connections — Bi-Directional Record Sync           */
/* -------------------------------------------------------------------------- */

export function DiagramCrmDbSync() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const systems = [
    { name: "CRM", sub: "Salesforce / HubSpot", records: "8,420" },
    { name: "CMS", sub: "Headless Content", records: "1,940" },
    { name: "Database", sub: "Postgres / SQL", records: "24,100" },
  ];

  return (
    <ApiWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        <div className="grid grid-cols-3 gap-2">
          {systems.map((sys, i) => {
            const active = phase === i;
            return (
              <motion.div
                key={sys.name}
                animate={{
                  scale: active ? 1.04 : 1,
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center rounded-[12px] border bg-white p-2.5 text-center shadow-[0_4px_14px_rgba(109,40,217,0.06)]"
              >
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[8.5px] font-bold ${
                    active
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#f3efff] text-[#6d28d9]"
                  }`}
                >
                  {sys.name}
                </span>
                <span className="mt-1.5 font-mono text-[12px] font-bold text-[#18181b]">
                  {sys.records}
                </span>
                <span className="mt-0.5 truncate text-[8px] text-[#71717a]">
                  {sys.sub}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bi-Directional Sync Status */}
        <div className="rounded-[12px] border border-[#d8ccfb] bg-white p-3 shadow-[0_10px_24px_-10px_rgba(109,40,217,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[9.5px]">
            <span className="font-semibold text-[#18181b]">
              Bi-Directional Delta Sync
            </span>
            <span className="font-mono font-semibold text-[#059669]">
              0 Conflicts · 99.9% SLA
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ede9fe]">
            <motion.div
              animate={{ x: ["-40%", "140%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#22c55e]"
            />
          </div>
        </div>
      </div>
    </ApiWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Custom Webhooks & Automation — Signed Event Dispatch Stream            */
/* -------------------------------------------------------------------------- */

export function DiagramCustomWebhooks() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const events = [
    { name: "stripe.invoice.paid", target: "Update ERP + Notify Slack", ms: "94ms" },
    { name: "crm.deal.closed_won", target: "Provision Client Workspace", ms: "128ms" },
    { name: "app.ticket.escalated", target: "Trigger AI Triage + Pager", ms: "112ms" },
  ];

  return (
    <ApiWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2">
        {events.map((ev, i) => {
          const active = tick === i;
          return (
            <motion.div
              key={ev.name}
              animate={{
                scale: active ? 1.02 : 1,
                borderColor: active ? "#7c3aed" : "#e6e0f8",
              }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[11px] border bg-white px-3 py-2 shadow-[0_4px_12px_rgba(109,40,217,0.06)]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-[#7c3aed]">⚡</span>
                  <span className="truncate font-mono text-[9.5px] font-bold text-[#18181b]">
                    {ev.name}
                  </span>
                </div>
                <span className="mt-0.5 block text-[8.5px] text-[#71717a]">
                  → {ev.target}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="font-mono text-[8.5px] text-[#71717a]">
                  {ev.ms}
                </span>
                <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[8px] font-semibold text-[#059669]">
                  HMAC ✓
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </ApiWindowFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  4. Secure Data Handling & Error Management — Guardrail Matrix             */
/* -------------------------------------------------------------------------- */

export function DiagramSecurityHandling() {
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFocus((f) => (f + 1) % 4), 1500);
    return () => clearInterval(id);
  }, []);

  const guards = [
    { title: "OAuth 2.0 & JWT", status: "Encrypted" },
    { title: "Payload Schema", status: "Validated" },
    { title: "Auto-Retry Queue", status: "3x Backoff" },
    { title: "Audit Logging", status: "SOC2 Ready" },
  ];

  return (
    <ApiWindowFrame>
      <div className="flex w-full max-w-[420px] flex-col gap-2.5">
        <div className="grid grid-cols-2 gap-2">
          {guards.map((g, i) => {
            const active = focus === i;
            return (
              <motion.div
                key={g.title}
                animate={{
                  scale: active ? 1.03 : 1,
                  borderColor: active ? "#7c3aed" : "#e6e0f8",
                }}
                transition={{ duration: 0.3 }}
                className="rounded-[11px] border bg-white p-2.5 shadow-[0_4px_12px_rgba(109,40,217,0.06)]"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-bold text-[#18181b]">
                    {g.title}
                  </span>
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#22c55e] text-[8.5px] font-bold text-white">
                    ✓
                  </span>
                </div>
                <span className="mt-1 inline-block rounded bg-[#f3efff] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#6d28d9]">
                  {g.status}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#d8ccfb] bg-white px-3 py-1.5 text-[9px] shadow-xs">
          <span className="font-semibold text-[#18181b]">
            Zero unhandled failures · Dead-letter alerts
          </span>
          <span className="font-mono font-semibold text-[#059669]">
            Protected ✓
          </span>
        </div>
      </div>
    </ApiWindowFrame>
  );
}

