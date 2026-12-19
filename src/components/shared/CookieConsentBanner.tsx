"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  applyConsentToThirdParties,
  getCookieConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
  saveCookieConsent,
} from "@/lib/cookies";

interface CookieCategoryItem {
  key: "essential" | "analytics" | "marketing";
  title: string;
  badge?: string;
  description: string;
}

const COOKIE_CATEGORIES: CookieCategoryItem[] = [
  {
    key: "essential",
    title: "Strictly Necessary",
    badge: "Always Active",
    description:
      "Required for core site navigation, security, and remembering your privacy preferences. These cannot be disabled.",
  },
  {
    key: "analytics",
    title: "Analytics & Performance",
    description:
      "Helps us understand how visitors interact with PulsePlay Digital using Google Analytics 4 and Microsoft Clarity so we can improve experience and performance.",
  },
  {
    key: "marketing",
    title: "Marketing & Personalization",
    description:
      "Used to measure campaign effectiveness and deliver more relevant brand stories, case studies, and offers.",
  },
];

export function CookieConsentBanner() {
  const reduceMotion = useReducedMotion();
  const [showBanner, setShowBanner] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(true);

  useEffect(() => {
    const existing = getCookieConsent();
    if (existing) {
      setAnalyticsEnabled(existing.analytics);
      setMarketingEnabled(existing.marketing);
      applyConsentToThirdParties(existing);
    } else {
      const timer = window.setTimeout(() => setShowBanner(true), 600);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleOpenSettings = () => {
      const existing = getCookieConsent();
      if (existing) {
        setAnalyticsEnabled(existing.analytics);
        setMarketingEnabled(existing.marketing);
      }
      setModalOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(
        OPEN_COOKIE_SETTINGS_EVENT,
        handleOpenSettings
      );
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const handleAcceptAll = () => {
    saveCookieConsent({ analytics: true, marketing: true });
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setShowBanner(false);
    setModalOpen(false);
  };

  const handleRejectNonEssential = () => {
    saveCookieConsent({ analytics: false, marketing: false });
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setShowBanner(false);
    setModalOpen(false);
  };

  const handleSavePreferences = () => {
    saveCookieConsent({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setShowBanner(false);
    setModalOpen(false);
  };

  return (
    <>
      {/* Floating Theme-Matched Cookie Banner */}
      <AnimatePresence>
        {showBanner && !modalOpen && (
          <motion.aside
            role="dialog"
            aria-label="Cookie consent"
            aria-live="polite"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-[1140px] sm:inset-x-6 sm:bottom-6"
          >
            <div
              className="relative overflow-hidden rounded-[24px] border border-black/[0.08] p-5 shadow-[0_22px_60px_-15px_rgba(17,17,17,0.2)] backdrop-blur-xl md:px-7 md:py-5"
              style={{
                background:
                  "linear-gradient(120deg, #ede9fb 0%, #f6f3fc 42%, #eef7f2 70%, #fcebd9 100%)",
              }}
            >
              {/* Signature PulsePlay pastel radial mesh */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 -top-16 h-[220px] w-[360px] rounded-full opacity-80 blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(220,214,244,0.95) 0%, rgba(220,214,244,0.4) 50%, rgba(220,214,244,0) 75%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-[200px] w-[340px] -translate-x-1/2 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(207,232,218,0.85) 0%, rgba(207,232,218,0.35) 50%, rgba(207,232,218,0) 75%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-10 h-[220px] w-[360px] rounded-full opacity-85 blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(249,220,196,0.95) 0%, rgba(249,220,196,0.4) 50%, rgba(249,220,196,0) 75%)",
                }}
              />

              <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white/85 text-[#111111] shadow-2xs backdrop-blur-sm"
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                      <path d="M8.5 8.5v.01" />
                      <path d="M16 15.5v.01" />
                      <path d="M12 12v.01" />
                      <path d="M11 17v.01" />
                      <path d="M7 14v.01" />
                    </svg>
                  </span>

                  <div className="min-w-0">
                    <p className="text-[17px] font-bold leading-[1.3] tracking-[-0.01em] text-[#111111]">
                      Cookies are{" "}
                      <span className="font-serif-italic text-[19px] font-normal">
                        here!
                      </span>
                    </p>
                    <p className="mt-1 text-[13px] leading-[20px] text-[#555555]">
                      We use cookies on our website to give you the most relevant
                      experience by remembering your preferences and repeat
                      visits. By clicking &ldquo;Accept All&rdquo;, you consent
                      to the use of ALL the cookies. However, you may visit{" "}
                      <button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="cursor-pointer font-semibold text-[#111111] underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-[#111111]"
                      >
                        &ldquo;Cookie Settings&rdquo;
                      </button>{" "}
                      to provide a controlled consent.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="h-[40px] cursor-pointer rounded-full border border-black/[0.1] bg-white/75 px-4 text-[13px] font-semibold text-[#111218] backdrop-blur-sm transition hover:border-black/25 hover:bg-white"
                  >
                    Cookie Settings
                  </button>
                  <button
                    type="button"
                    onClick={handleRejectNonEssential}
                    className="h-[40px] cursor-pointer rounded-full border border-black/[0.14] bg-white/90 px-5 text-[13px] font-semibold text-[#111218] backdrop-blur-sm transition hover:border-black/30 hover:bg-white"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="relative inline-flex h-[40px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-5 text-[13px] font-semibold text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02] active:scale-[0.99]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
                    />
                    <span className="relative z-10 whitespace-nowrap">
                      Accept All
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Cookie Preferences Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              animate={
                reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[560px] overflow-hidden rounded-[26px] border border-black/[0.08] shadow-[0_28px_70px_-18px_rgba(17,17,17,0.28)]"
              style={{
                background:
                  "linear-gradient(135deg, #f2effc 0%, #ffffff 48%, #fdf1e6 100%)",
              }}
            >
              {/* Signature PulsePlay pastel glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 h-[220px] w-[300px] rounded-full opacity-75 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(220,214,244,0.9) 0%, rgba(220,214,244,0) 70%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-[200px] w-[280px] rounded-full opacity-75 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(249,220,196,0.9) 0%, rgba(249,220,196,0) 70%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-1/2 h-[200px] w-[300px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(207,232,218,0.85) 0%, rgba(207,232,218,0) 70%)",
                }}
              />

              {/* Header */}
              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-black/[0.06] px-6 pb-4 pt-6">
                <div>
                  <span className="inline-block rounded-full border border-black/[0.08] bg-[#faf7f2] px-3 py-0.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#555555] uppercase">
                    Privacy Controls
                  </span>
                  <h2
                    id="cookie-modal-title"
                    className="mt-2 text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-[#111111]"
                  >
                    Cookie{" "}
                    <span className="font-serif-italic text-[24px] font-normal">
                      Preferences
                    </span>
                  </h2>
                  <p className="mt-1 text-[13px] leading-[20px] text-[#6f6f6f]">
                    Choose which cookies you allow on PulsePlay Digital. You can
                    update your preferences anytime from the footer.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close cookie preferences"
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#555555] transition hover:border-black/20 hover:text-[#111111]"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 2l8 8M10 2l-8 8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Category toggles */}
              <div className="relative z-10 max-h-[55vh] space-y-3 overflow-y-auto px-6 py-5">
                {COOKIE_CATEGORIES.map((cat) => {
                  const isEssential = cat.key === "essential";
                  const checked =
                    cat.key === "essential"
                      ? true
                      : cat.key === "analytics"
                        ? analyticsEnabled
                        : marketingEnabled;

                  const onToggle = () => {
                    if (cat.key === "analytics") {
                      setAnalyticsEnabled((v) => !v);
                    } else if (cat.key === "marketing") {
                      setMarketingEnabled((v) => !v);
                    }
                  };

                  return (
                    <div
                      key={cat.key}
                      className="flex items-start justify-between gap-4 rounded-[16px] border border-black/[0.06] bg-white/80 p-4 backdrop-blur-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[14.5px] font-bold text-[#111218]">
                            {cat.title}
                          </h3>
                          {cat.badge && (
                            <span className="rounded-full bg-[#111111]/8 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#111111]">
                              {cat.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[19px] text-[#666666]">
                          {cat.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-label={`Toggle ${cat.title} cookies`}
                        disabled={isEssential}
                        onClick={onToggle}
                        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                          isEssential
                            ? "cursor-not-allowed bg-[#111111]/45"
                            : checked
                              ? "cursor-pointer bg-[#111111]"
                              : "cursor-pointer bg-black/[0.15]"
                        }`}
                      >
                        <span
                          className={`inline-block size-4.5 rounded-full bg-white shadow-xs transition-transform ${
                            checked ? "translate-x-[22px]" : "translate-x-[3px]"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Footer actions */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 border-t border-black/[0.06] bg-white/70 px-6 py-4 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={handleRejectNonEssential}
                  className="h-[40px] cursor-pointer rounded-full border border-black/[0.1] bg-white px-4 text-[13px] font-semibold text-[#4a4a4a] transition hover:border-black/25 hover:text-[#111111]"
                >
                  Essential Only
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    className="h-[40px] cursor-pointer rounded-full border border-[#111111] bg-white px-4 text-[13px] font-semibold text-[#111111] transition hover:bg-[#f2f0ec]"
                  >
                    Save Preferences
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="relative inline-flex h-[40px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-5 text-[13px] font-semibold text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
                    />
                    <span className="relative z-10 whitespace-nowrap">
                      Accept All
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

