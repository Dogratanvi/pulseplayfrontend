"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  01. System & API Review                                                   */
/* -------------------------------------------------------------------------- */

function ApiProcessReview() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const items = [
    { label: "REST & GraphQL Specs", tag: "Audited" },
    { label: "Data Formats & Schemas", tag: "Mapped" },
    { label: "Auth & Rate Quotas", tag: "Verified" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          API spec review
        </span>
        <span className="rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#6d28d9]">
          Discovery
        </span>
      </div>

      <div className="space-y-1.5">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            animate={{
              scale: idx === i ? 1.02 : 1,
              borderColor: idx === i ? "#7c3aed" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {item.label}
            </span>
            <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[8.5px] font-semibold text-[#059669]">
              {item.tag} ✓
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Systems compatibility</span>
        <span className="font-mono font-semibold text-[#18181b]">100%</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. Integration Architecture                                              */
/* -------------------------------------------------------------------------- */

function ApiProcessArchitecture() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const layers = [
    { role: "INGEST", desc: "Signed Webhooks & Auth" },
    { role: "TRANSFORM", desc: "AI Enrichment & Validation" },
    { role: "DISPATCH", desc: "Target CRM / DB / Fallback" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Data flow &amp; auth
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          SOC2
        </span>
      </div>

      <div className="space-y-1.5">
        {layers.map((l, i) => (
          <motion.div
            key={l.role}
            animate={{
              borderColor: step === i ? "#7c3aed" : "#e4e4e7",
              backgroundColor: step === i ? "#faf8ff" : "#fafafa",
            }}
            className="flex items-center gap-2 rounded-[10px] border px-3 py-2"
          >
            <span className="rounded bg-[#18181b] px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">
              {l.role}
            </span>
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {l.desc}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Exception protocols</span>
        <span className="font-semibold text-[#059669]">Configured ✓</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. Implementation & End-to-End Testing                                   */
/* -------------------------------------------------------------------------- */

function ApiProcessTesting() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 3), 1600);
    return () => clearInterval(id);
  }, []);

  const tests = [
    { name: "E2E Payload Roundtrip", metric: "138ms" },
    { name: "429 Rate-Limit Backoff", metric: "Handled" },
    { name: "Malformed Schema Guard", metric: "Blocked" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          E2E payload suite
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          &lt;200ms
        </span>
      </div>

      <div className="space-y-1.5">
        {tests.map((t, i) => (
          <motion.div
            key={t.name}
            animate={{
              scale: tick === i ? 1.02 : 1,
              borderColor: tick === i ? "#10b981" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {t.name}
            </span>
            <span className="font-mono text-[9px] font-bold text-[#059669]">
              {t.metric} ✓
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>API Pipeline SLA</span>
        <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-white">
          99.9% Verified
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. Documentation & Handover                                              */
/* -------------------------------------------------------------------------- */

function ApiProcessHandover() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse((p) => (p + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const deliverables = [
    "OpenAPI / Postman Spec",
    "Health & Monitoring Hooks",
    "Error Path & Retry Playbook",
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="block font-serif text-[19px] leading-none text-[#111111]">
            API handover
          </span>
          <span className="mt-1 block font-mono text-[9px] text-[#71717a]">
            White-label ready
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[9px] font-semibold text-[#059669]">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[#10b981]" />
          </span>
          Production
        </span>
      </div>

      <div className="space-y-1.5">
        {deliverables.map((d, i) => (
          <motion.div
            key={d}
            animate={{
              borderColor: pulse === i ? "#18181b" : "#e4e4e7",
            }}
            className="flex items-center gap-2 rounded-[9px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-[8.5px] font-bold text-white">
              ✓
            </span>
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {d}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Client-ready docs</span>
        <span className="font-semibold text-[#059669]">Complete ✓</span>
      </div>
    </div>
  );
}

export function ApiIntegrationsProcessVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <ApiProcessReview />;
    case 1:
      return <ApiProcessArchitecture />;
    case 2:
      return <ApiProcessTesting />;
    case 3:
    default:
      return <ApiProcessHandover />;
  }
}

