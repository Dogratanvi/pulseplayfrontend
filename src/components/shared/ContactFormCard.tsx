"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import {
  useAddContactusForm,
  useAllAiServicesWeb,
  useAllServices,
} from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import {
  ReCaptchaCheckbox,
  isRecaptchaConfigured,
} from "@/components/shared/ReCaptchaCheckbox";
import { sortMainServices } from "@/lib/services";

interface SubOption {
  id: string;
  label: string;
  slug?: string;
}

interface CategoryOption {
  key: string;
  label: string;
  slug?: string;
  isAi?: boolean;
  children: SubOption[];
}

const INPUT_CLASS =
  "h-[44px] w-full rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9a9da6] outline-none transition focus:border-[#111111] focus:bg-white";

const SELECT_CLASS =
  "h-[44px] w-full appearance-none truncate rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] pl-3.5 pr-10 text-[14px] text-[#111111] outline-none transition focus:border-[#111111] focus:bg-white cursor-pointer";

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#555555]"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactFormCard() {
  const pathname = usePathname();
  const hasAutoSelectedRef = useRef(false);

  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedInnerService, setSelectedInnerService] = useState("");
  const [otherService, setOtherService] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [recaptchaError, setRecaptchaError] = useState<string | null>(null);
  const [recaptchaResetKey, setRecaptchaResetKey] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [submitContact, { loading, error }] = useAddContactusForm();
  const { data: servicesData } = useAllServices();
  const { data: aiServicesData } = useAllAiServicesWeb();

  const categoryOptions = useMemo<CategoryOption[]>(() => {
    const categories: CategoryOption[] = [];

    // 1. AI Services + its inner services
    const aiSeen = new Set<string>();
    const aiChildren: SubOption[] = (aiServicesData?.getAllAiServicesWeb ?? [])
      .filter(
        (item) =>
          item.status !== false && (item.badge?.trim() || item.title?.trim())
      )
      .map((item) => ({
        id: item.id,
        label: item.badge?.trim() || item.title.trim(),
        slug: item.slug?.trim().toLowerCase(),
      }))
      .filter((item) => {
        const key = item.label.toLowerCase();
        if (aiSeen.has(key)) return false;
        aiSeen.add(key);
        return true;
      });

    if (aiChildren.length > 0) {
      categories.push({
        key: "ai",
        label: "AI Services",
        slug: "ai",
        isAi: true,
        children: aiChildren,
      });
    }

    // 2. Parent services + their inner sub-services
    const activeServices = (servicesData?.getAllServices ?? []).filter(
      (s) => s.status !== false && s.servicesName?.trim()
    );
    const parentServices = sortMainServices(
      activeServices.filter((s) => !s.parentCategory?.id)
    );

    parentServices.forEach((parent) => {
      const seenChild = new Set<string>();
      const children: SubOption[] = activeServices
        .filter((s) => s.parentCategory?.id === parent.id)
        .map((child) => ({
          id: child.id,
          label: child.servicesName!.trim(),
          slug: child.slug?.trim().toLowerCase(),
        }))
        .filter((item) => {
          const key = item.label.toLowerCase();
          if (seenChild.has(key)) return false;
          seenChild.add(key);
          return true;
        });

      categories.push({
        key: `service:${parent.id}`,
        label: parent.servicesName!.trim(),
        slug: parent.slug?.trim().toLowerCase(),
        children,
      });
    });

    return categories;
  }, [servicesData, aiServicesData]);

  // Reset auto-select guard when navigating between pages
  useEffect(() => {
    hasAutoSelectedRef.current = false;
  }, [pathname]);

  // Auto-select matching AI Service / Service / Sub-Service based on URL query params or current path
  useEffect(() => {
    if (!pathname || hasAutoSelectedRef.current || categoryOptions.length === 0) {
      return;
    }

    // 1. Check query params (?service=ai&sub=<slug>) when navigated to /contact
    const searchParams =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : null;
    const queryService = searchParams?.get("service")?.trim().toLowerCase();
    const querySub = searchParams?.get("sub")?.trim().toLowerCase();

    if (queryService === "ai") {
      const aiCat = categoryOptions.find((c) => c.isAi);
      if (aiCat) {
        const matchedChild = querySub
          ? aiCat.children.find((ch) => ch.slug === querySub)
          : undefined;
        setSelectedCategory(aiCat.key);
        setSelectedInnerService(
          matchedChild ? matchedChild.label : "All AI Services"
        );
        hasAutoSelectedRef.current = true;
        return;
      }
    }

    if (queryService) {
      const matchedParent = categoryOptions.find(
        (c) => !c.isAi && c.slug === queryService
      );
      if (matchedParent) {
        setSelectedCategory(matchedParent.key);
        const matchedChild = querySub
          ? matchedParent.children.find((ch) => ch.slug === querySub)
          : undefined;
        setSelectedInnerService(
          matchedChild
            ? matchedChild.label
            : `All ${matchedParent.label} Services`
        );
        hasAutoSelectedRef.current = true;
        return;
      }
    }

    const segments = pathname
      .split("?")[0]
      .split("/")
      .filter(Boolean)
      .map((s) => decodeURIComponent(s).toLowerCase());

    if (segments[0] === "ai") {
      const aiCat = categoryOptions.find((c) => c.isAi);
      if (!aiCat) return;
      const aiSlug = segments[1];
      const matchedChild = aiSlug
        ? aiCat.children.find((ch) => ch.slug === aiSlug)
        : undefined;
      setSelectedCategory(aiCat.key);
      setSelectedInnerService(
        matchedChild ? matchedChild.label : "All AI Services"
      );
      hasAutoSelectedRef.current = true;
      return;
    }

    if (segments[0] === "services" && segments[1]) {
      const parentSlug = segments[1];
      const childSlug = segments[2];
      const matchedParent = categoryOptions.find(
        (c) => !c.isAi && c.slug === parentSlug
      );
      if (matchedParent) {
        setSelectedCategory(matchedParent.key);
        if (childSlug) {
          const matchedChild = matchedParent.children.find(
            (ch) => ch.slug === childSlug
          );
          setSelectedInnerService(
            matchedChild
              ? matchedChild.label
              : `All ${matchedParent.label} Services`
          );
        } else {
          setSelectedInnerService(`All ${matchedParent.label} Services`);
        }
        hasAutoSelectedRef.current = true;
      }
    }
  }, [pathname, categoryOptions]);

  const activeCategory = useMemo(
    () => categoryOptions.find((cat) => cat.key === selectedCategory) ?? null,
    [categoryOptions, selectedCategory]
  );

  const handleCategoryChange = (nextKey: string) => {
    setSelectedCategory(nextKey);
    setSelectedInnerService("");
    if (nextKey !== "other") {
      setOtherService("");
    }
  };

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    setRecaptchaError(null);

    if (isRecaptchaConfigured && !recaptchaToken) {
      setRecaptchaError("Please verify that you are not a robot.");
      return;
    }

    try {
      const amxId =
        typeof window !== "undefined"
          ? window.localStorage.getItem("amxId") || undefined
          : undefined;

      const composedMessage = subject.trim()
        ? `Subject: ${subject.trim()}\n\n${message.trim()}`
        : message.trim();

      const resolvedService =
        selectedCategory === "other"
          ? otherService.trim() || "Other"
          : activeCategory?.label || undefined;

      await submitContact({
        variables: {
          name: name.trim(),
          organization: website.trim() || undefined,
          email: email.trim(),
          phone: phone.trim(),
          services: resolvedService,
          solutions:
            selectedCategory === "other"
              ? otherService.trim() || undefined
              : selectedInnerService.trim() || undefined,
          message: composedMessage,
          amxId,
        },
      });
      setSubmitted(true);
      setName("");
      setWebsite("");
      setEmail("");
      setPhone("");
      setSubject("");
      setSelectedCategory("");
      setSelectedInnerService("");
      setOtherService("");
      setMessage("");
      setRecaptchaToken(null);
      setRecaptchaResetKey((prev) => prev + 1);
    } catch {
      // Handled via Apollo error state
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[20px] border border-black/[0.05] bg-white p-6 shadow-[0_12px_36px_-14px_rgba(17,17,17,0.08)] sm:p-8">
      <h3 className="mb-5 text-[20px] font-semibold text-[#111111]">
        Get In Touch
      </h3>
      <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
        {/* Row 1: Your Name | Website */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Your Name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className={INPUT_CLASS}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Website
            <input
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://yourbrand.com"
              className={INPUT_CLASS}
            />
          </label>
        </div>

        {/* Row 2: Work Email | Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Work Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@brand.com"
              className={INPUT_CLASS}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Phone
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter number"
              className={INPUT_CLASS}
            />
          </label>
        </div>

        {/* Row 3: Subject */}
        <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
          Subject
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject"
            className={INPUT_CLASS}
          />
        </label>

        {/* Row 4: Service / AI Service -> Dynamic Inner Service or Other */}
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Service / AI Service
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className={SELECT_CLASS}
              >
                <option value="">Your Query</option>
                {mounted &&
                  categoryOptions.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.label}
                    </option>
                  ))}
                <option value="other">Other</option>
              </select>
              <SelectChevron />
            </div>
          </label>

          {selectedCategory === "other" && (
            <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
              Please Specify
              <input
                type="text"
                value={otherService}
                onChange={(e) => setOtherService(e.target.value)}
                placeholder="Tell us what you need help with"
                className={INPUT_CLASS}
              />
            </label>
          )}

          {activeCategory && activeCategory.children.length > 0 && (
            <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
              {activeCategory.isAi ? "AI Service Detail" : "Service Detail"}
              <div className="relative">
                <select
                  value={selectedInnerService}
                  onChange={(e) => setSelectedInnerService(e.target.value)}
                  className={SELECT_CLASS}
                >
                  <option value="">
                    {activeCategory.isAi
                      ? "Select AI Service"
                      : `Select ${activeCategory.label} Service`}
                  </option>
                  <option
                    value={
                      activeCategory.isAi
                        ? "All AI Services"
                        : `All ${activeCategory.label} Services`
                    }
                  >
                    {activeCategory.isAi
                      ? "All AI Services"
                      : `All ${activeCategory.label} Services`}
                  </option>
                  {activeCategory.children.map((child) => (
                    <option key={child.id} value={child.label}>
                      {child.label}
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </div>
            </label>
          )}
        </div>

        {/* Row 5: Message */}
        <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
          Message
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message"
            className="rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] p-3.5 text-[14px] text-[#111111] placeholder:text-[#9a9da6] outline-none transition focus:border-[#111111] focus:bg-white"
          />
        </label>

        <ReCaptchaCheckbox
          onChange={(token) => {
            setRecaptchaToken(token);
            if (token) setRecaptchaError(null);
          }}
          resetKey={recaptchaResetKey}
        />

        {recaptchaError && (
          <p className="text-[13px] font-medium text-red-600">
            {recaptchaError}
          </p>
        )}

        <div className="mt-1 flex flex-wrap items-center gap-4">
          <ActionPill
            type="submit"
            className={loading ? "pointer-events-none opacity-75" : ""}
          >
            {loading ? "Sending..." : "Start a Conversation"}
          </ActionPill>
          {submitted && (
            <span className="text-[14px] font-medium text-[#365e48]">
              Thank you! Our team will be in touch shortly.
            </span>
          )}
          {error && (
            <span className="text-[14px] font-medium text-red-600">
              {error.message || "Could not send message. Please try again."}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
