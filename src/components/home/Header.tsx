"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  useAllActiveProducts,
  useAllAiServicesWeb,
  useAllServices,
} from "@/apollo/actions";
import { ActionPill } from "./ActionPill";
import {
  AiMegaMenu,
  AnchoredDropdown,
  MobileNavDrawer,
  ProductsMegaMenu,
  ServicesMegaMenu,
} from "./HeaderMegaMenu";
import {
  TOP_NAV_ITEMS,
  resolveAiMenuItems,
  resolveProductMenuItems,
  resolveServiceCategories,
  resolveServiceMenuItems,
  type NavMenuKey,
} from "./headerMenuData";

function RouteChangeWatcher({ onRouteChange }: { onRouteChange: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    onRouteChange();
  }, [pathname, onRouteChange]);

  return null;
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-[14px] w-[18px] flex-col justify-between"
    >
      <span
        className={`block h-[1.8px] rounded-full bg-[#111111] transition-all duration-250 ease-out origin-center ${open ? "w-[18px] translate-y-[6.1px] rotate-45" : "w-[13px] self-end"
          }`}
      />
      <span
        className={`block h-[1.8px] rounded-full bg-[#111111] transition-all duration-200 ease-out ${open ? "w-0 opacity-0" : "w-[18px] opacity-100"
          }`}
      />
      <span
        className={`block h-[1.8px] rounded-full bg-[#111111] transition-all duration-250 ease-out origin-center ${open ? "w-[18px] -translate-y-[6.1px] -rotate-45" : "w-[11px]"
          }`}
      />
    </span>
  );
}

export function Header() {
  const [activeMenu, setActiveMenu] = useState<NavMenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerContainerRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { data: servicesData, loading: loadingServices } = useAllServices();
  const { data: productsData, loading: loadingProducts } =
    useAllActiveProducts();
  const { data: aiServicesData, loading: loadingAi } = useAllAiServicesWeb();

  const aiMenuItems = useMemo(
    () => resolveAiMenuItems(aiServicesData?.getAllAiServicesWeb),
    [aiServicesData]
  );

  const serviceCategories = useMemo(
    () => resolveServiceCategories(servicesData?.getAllServices),
    [servicesData]
  );

  const serviceMenuItems = useMemo(
    () => resolveServiceMenuItems(servicesData?.getAllServices),
    [servicesData]
  );

  const products = useMemo(
    () => resolveProductMenuItems(productsData?.getAllActiveProduct),
    [productsData]
  );

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 260);
  }, [clearCloseTimer]);

  const openMenu = useCallback(
    (key: NavMenuKey) => {
      clearCloseTimer();
      setActiveMenu(key);
    },
    [clearCloseTimer]
  );

  const closeAll = useCallback(() => {
    clearCloseTimer();
    setActiveMenu(null);
    setMobileOpen(false);
  }, [clearCloseTimer]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerContainerRef.current &&
        !headerContainerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    const handleScroll = (event: Event) => {
      if (event.target === document || event.target === window) {
        setActiveMenu(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [closeAll]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <div ref={headerContainerRef} className="sticky top-0 z-50 w-full">
      <Suspense fallback={null}>
        <RouteChangeWatcher onRouteChange={closeAll} />
      </Suspense>

      <header
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleClose}
        className="relative z-50 w-full border-b border-black/[0.04] bg-white/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-4 px-5 py-[14px] md:px-10 md:py-[18px] xl:px-[56px]">
          <motion.div
            whileHover={reduceMotion ? undefined : { scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="flex shrink-0 items-center"
          >
            <Link
              href="/"
              aria-label="PulsePlay Digital home"
              onClick={closeAll}
              className="flex shrink-0 items-center"
            >
              <img
                src="/PulsePlayDigital_logo.svg"
                alt="PulsePlay Digital"
                className="h-[48px] w-auto object-contain md:h-[58px] xl:h-[66px]"
              />
            </Link>
          </motion.div>

          {/* Pill Navigation without arrows */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-[46px] items-center gap-[6px] rounded-full border border-black/[0.04] bg-[rgba(241,241,241,0.65)] p-[5px] md:flex lg:gap-[10px] lg:px-[8px]"
          >
            {TOP_NAV_ITEMS.map((item) => {
              if (item.isDirectLink) {
                return (
                  <div
                    key={item.key}
                    className="relative flex items-center"
                    onMouseEnter={() => {
                      clearCloseTimer();
                      setActiveMenu(null);
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      className="group relative inline-flex h-[36px] cursor-pointer items-center whitespace-nowrap rounded-full px-3.5 text-[14px] font-semibold leading-[24px] tracking-[0.4px] text-[#2b2b2b] transition-colors hover:bg-white hover:text-[#111111] hover:shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)] lg:px-4 lg:text-[15.5px] lg:tracking-[0.45px]"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </div>
                );
              }
              const isActive = activeMenu === item.key;
              return (
                <div
                  key={item.key}
                  className="relative flex items-center"
                  onMouseEnter={() => openMenu(item.key)}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-haspopup="true"
                    onFocus={() => openMenu(item.key)}
                    onClick={() =>
                      setActiveMenu((prev) =>
                        prev === item.key ? null : item.key
                      )
                    }
                    className={`group relative inline-flex h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[14px] font-semibold leading-[24px] tracking-[0.4px] transition-colors lg:px-4 lg:text-[15.5px] lg:tracking-[0.45px] ${isActive
                      ? "text-[#111111]"
                      : "text-[#2b2b2b] hover:text-[#111111]"
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-nav-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 450, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    <svg
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className={`relative z-10 size-3.5 transition-transform duration-200 ${isActive
                        ? "rotate-180 text-[#111111]"
                        : "text-[#444444] group-hover:text-[#111111]"
                        }`}
                    >
                      <path
                        d="M3.5 5.25L7 8.75l3.5-3.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {isActive &&
                      item.key !== "ai" &&
                      item.key !== "services" &&
                      item.key !== "products" && (
                        <AnchoredDropdown
                          menuKey={item.key}
                          aiItems={aiMenuItems}
                          serviceCategories={serviceCategories}
                          services={serviceMenuItems}
                          products={products}
                          onClose={() => setActiveMenu(null)}
                        />
                      )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <div className="hidden sm:inline-flex">
              <ActionPill
                href="/contact"
                className="h-[42px] px-[18px] text-[14px] md:h-[48px] md:px-[22px] md:text-[16px]"
              >
                Book a Call
              </ActionPill>
            </div>

            {/* Custom animated staggered hamburger button */}
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex size-[42px] cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-[#f4f4f6] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-colors hover:bg-[#ebebee] md:hidden"
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>
        <AiMegaMenu
          open={activeMenu === "ai"}
          items={aiMenuItems}
          loading={loadingAi}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
          onClose={() => setActiveMenu(null)}
        />
        <ServicesMegaMenu
          open={activeMenu === "services"}
          categories={serviceCategories}
          loading={loadingServices}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
          onClose={() => setActiveMenu(null)}
        />
        <ProductsMegaMenu
          open={activeMenu === "products"}
          products={products}
          loading={loadingProducts}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
          onClose={() => setActiveMenu(null)}
        />
      </header>

      <MobileNavDrawer
        open={mobileOpen}
        aiItems={aiMenuItems}
        serviceCategories={serviceCategories}
        services={serviceMenuItems}
        products={products}
        onClose={() => setMobileOpen(false)}
      />
    </div>
  );
}
