"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  01. Content & Journey Review                                              */
/* -------------------------------------------------------------------------- */

function ChatbotProcessReview() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % 3), 1900);
    return () => clearInterval(id);
  }, []);

  const intents = [
    { topic: "Service & Pricing FAQs", share: 42 },
    { topic: "Booking & Availability", share: 31 },
    { topic: "Order & Support Help", share: 27 },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Visitor intent map
        </span>
        <span className="rounded-full bg-[#f3efff] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#6d28d9]">
          Top Intents
        </span>
      </div>

      <div className="space-y-2.5">
        {intents.map((item, i) => {
          const active = idx === i;
          return (
            <div key={item.topic}>
              <div className="mb-1 flex items-center justify-between text-[10.5px]">
                <span className="font-semibold text-[#18181b]">{item.topic}</span>
                <span className="font-mono font-semibold text-[#6d28d9]">
                  {item.share}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#ececf2]">
                <motion.div
                  animate={{
                    width: `${item.share * 2}%`,
                    backgroundColor: active ? "#7c3aed" : "#a78bfa",
                  }}
                  transition={{ duration: 0.45 }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3.5 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>70%+ auto-resolvable</span>
        <span className="font-semibold text-[#18181b]">Mapped ✓</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02. Conversation Paths & Escalation Rules                                 */
/* -------------------------------------------------------------------------- */

function ChatbotProcessPaths() {
  const [activePath, setActivePath] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActivePath((p) => (p + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const paths = [
    { trigger: "Common FAQ", action: "Instant Grounded Reply", tone: "#059669" },
    { trigger: "Sales Enquiry", action: "Qualify & Book Call", tone: "#7c3aed" },
    { trigger: "Complex Issue", action: "Escalate to Live Agent", tone: "#d97706" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Dialogue &amp; handover
        </span>
        <span className="rounded-full bg-[#f4f4f6] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#52525b]">
          3 Rules
        </span>
      </div>

      <div className="space-y-2">
        {paths.map((p, i) => {
          const active = activePath === i;
          return (
            <motion.div
              key={p.trigger}
              animate={{
                scale: active ? 1.02 : 1,
                borderColor: active ? p.tone : "#e4e4e7",
              }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between gap-2 rounded-[10px] border bg-[#fafafa] px-3 py-2"
            >
              <span className="text-[10.5px] font-semibold text-[#18181b]">
                {p.trigger}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[9px] font-semibold text-white"
                style={{ backgroundColor: p.tone }}
              >
                {p.action}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Zero dead-end chats</span>
        <span className="font-semibold text-[#059669]">Live Escalation</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03. Knowledge Integration & Testing                                       */
/* -------------------------------------------------------------------------- */

function ChatbotProcessKnowledge() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 1600);
    return () => clearInterval(id);
  }, []);

  const sources = [
    { name: "Website Pages", count: "184 synced" },
    { name: "Help Center FAQs", count: "420 synced" },
    { name: "Brand Voice Guide", count: "100% aligned" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-serif text-[19px] leading-none text-[#111111]">
          Knowledge &amp; QA
        </span>
        <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#059669]">
          100% Tone
        </span>
      </div>

      <div className="space-y-1.5">
        {sources.map((src, i) => (
          <motion.div
            key={src.name}
            animate={{
              borderColor: active === i ? "#7c3aed" : "#e4e4e7",
            }}
            className="flex items-center justify-between rounded-[10px] border bg-[#fafafa] px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span className="flex size-4 items-center justify-center rounded-full bg-[#7c3aed] text-[8.5px] font-bold text-white">
                ✓
              </span>
              <span className="text-[10.5px] font-semibold text-[#18181b]">
                {src.name}
              </span>
            </div>
            <span className="font-mono text-[9px] text-[#71717a]">
              {src.count}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Real-world query tests</span>
        <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-white">
          250 / 250 PASS
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04. Refinement & Launch Handover                                          */
/* -------------------------------------------------------------------------- */

function ChatbotProcessLaunch() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse((p) => (p + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  const channels = [
    { name: "Website Chat Widget", status: "Live" },
    { name: "WhatsApp Business", status: "Live" },
    { name: "Internal Slack Bot", status: "Live" },
  ];

  return (
    <div className="w-full max-w-[330px] rounded-[18px] border border-white/85 bg-white/95 p-4.5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <span className="block font-serif text-[19px] leading-none text-[#111111]">
            Channel launch
          </span>
          <span className="mt-1 block font-mono text-[9px] text-[#71717a]">
            White-label ready
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[9.5px] font-semibold text-[#059669]">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-[#10b981]" />
          </span>
          24/7 Active
        </span>
      </div>

      <div className="space-y-1.5">
        {channels.map((ch, i) => (
          <motion.div
            key={ch.name}
            animate={{
              borderColor: pulse === i ? "#18181b" : "#e4e4e7",
              backgroundColor: pulse === i ? "#ffffff" : "#fafafa",
            }}
            className="flex items-center justify-between rounded-[9px] border px-3 py-2"
          >
            <span className="text-[11px] font-semibold text-[#18181b]">
              {ch.name}
            </span>
            <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#059669]">
              <span className="size-1.5 rounded-full bg-[#10b981]" />
              {ch.status}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#f1f1f4] pt-2.5 text-[9.5px] font-medium text-[#71717a]">
        <span>Under your brand</span>
        <span className="font-mono font-semibold text-[#18181b]">
          Avg 0.8s reply
        </span>
      </div>
    </div>
  );
}

export function ChatbotProcessVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <ChatbotProcessReview />;
    case 1:
      return <ChatbotProcessPaths />;
    case 2:
      return <ChatbotProcessKnowledge />;
    case 3:
    default:
      return <ChatbotProcessLaunch />;
  }
}

