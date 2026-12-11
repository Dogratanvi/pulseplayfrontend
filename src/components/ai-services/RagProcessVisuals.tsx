"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  01. Content Audit & Sourcing                                              */
/* -------------------------------------------------------------------------- */

function RagProcessAudit() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const collections = [
    { label: "Policy PDFs", count: "142 files", status: "Clean" },
    { label: "Product Manuals", count: "86 docs", status: "Indexed" },
    { label: "Internal Wiki", count: "310 pages", status: "Verified" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Source audit
        </span>
        <span className="rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#6d28d9]">
          538 Docs
        </span>
      </div>

      <div className="space-y-1.5">
        {collections.map((c, i) => (
          <motion.div
            key={c.label}
            animate={{
              scale: idx === i ? 1.02 : 1,
              borderColor: idx === i ? "#7c3aed" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <div>
              <span className="block text-[10.5px] font-semibold text-[#18181b]">
                {c.label}
              </span>
              <span className="font-mono text-[8.5px] text-[#71717a]">
                {c.count}
              </span>
            </div>
            <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[8.5px] font-semibold text-[#059669]">
              {c.status} ✓
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Deduplicated &amp; chunked</span>
        <span className="font-semibold text-[#18181b]">Ready</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. Retrieval & Permission Setup                                          */
/* -------------------------------------------------------------------------- */

function RagProcessRbac() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const roles = [
    { group: "Engineering", access: "Tech Docs & APIs" },
    { group: "Sales & CS", access: "Playbooks & FAQs" },
    { group: "Leadership", access: "Finance & HR (Locked)" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          RBAC &amp; retrieval
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          SOC2
        </span>
      </div>

      <div className="space-y-1.5">
        {roles.map((r, i) => (
          <motion.div
            key={r.group}
            animate={{
              borderColor: active === i ? "#18181b" : "#e4e4e7",
              backgroundColor: active === i ? "#ffffff" : "#fafafa",
            }}
            className="flex items-center justify-between rounded-[10px] border px-3 py-2"
          >
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {r.group}
            </span>
            <span className="rounded bg-[#f4f4f6] px-2 py-0.5 text-[8.5px] font-medium text-[#3f3f46]">
              {r.access}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Vector index latency</span>
        <span className="font-mono font-semibold text-[#059669]">&lt;1s</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. Benchmarking & Citation Checks                                        */
/* -------------------------------------------------------------------------- */

function RagProcessCitations() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 3), 1700);
    return () => clearInterval(id);
  }, []);

  const metrics = [
    { label: "Source Citation Rate", val: "100%" },
    { label: "Hallucination Rate", val: "0.0%" },
    { label: "Semantic Retrieval", val: "420ms" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Citation QA
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          VERIFIED
        </span>
      </div>

      <div className="space-y-1.5">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            animate={{
              scale: tick === i ? 1.02 : 1,
              borderColor: tick === i ? "#7c3aed" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-medium text-[#18181b]">
              {m.label}
            </span>
            <span className="font-mono text-[10.5px] font-bold text-[#6d28d9]">
              {m.val}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Benchmark Q&amp;A suite</span>
        <span className="font-mono font-semibold text-[#059669]">
          300 / 300 PASS
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. Handover & Production Deployment                                      */
/* -------------------------------------------------------------------------- */

function RagProcessDeploy() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse((p) => (p + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const rows = [
    { label: "4,820 Vector Chunks", badge: "Synced" },
    { label: "Role-Based Access", badge: "Enforced" },
    { label: "White-Label Portal", badge: "Live" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="block font-serif text-[19px] leading-none text-[#111111]">
            Knowledge live
          </span>
          <span className="mt-1 block font-mono text-[9px] text-[#71717a]">
            docs.yourbrand.com
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[9px] font-semibold text-[#059669]">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[#10b981]" />
          </span>
          Online
        </span>
      </div>

      <div className="space-y-1.5">
        {rows.map((r, i) => (
          <motion.div
            key={r.label}
            animate={{
              borderColor: pulse === i ? "#18181b" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[9px] border bg-[#fafafa] px-3 py-2"
          >
            <span className="text-[10.5px] font-semibold text-[#18181b]">
              {r.label}
            </span>
            <span className="font-mono text-[8.5px] font-semibold text-[#059669]">
              {r.badge} ✓
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Auto-reindexing active</span>
        <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-semibold text-white">
          Deployed
        </span>
      </div>
    </div>
  );
}

export function RagProcessVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <RagProcessAudit />;
    case 1:
      return <RagProcessRbac />;
    case 2:
      return <RagProcessCitations />;
    case 3:
    default:
      return <RagProcessDeploy />;
  }
}

