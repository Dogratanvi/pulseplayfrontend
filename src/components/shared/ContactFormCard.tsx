"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  useAddContactusForm,
  useAllAiServicesWeb,
  useAllServices,
} from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";

export function ContactFormCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryFor, setEnquiryFor] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [submitContact, { loading, error }] = useAddContactusForm();
  const { data: servicesData, loading: loadingServices } = useAllServices();
  const { data: aiServicesData, loading: loadingAiServices } =
    useAllAiServicesWeb();

  const serviceOptions = useMemo(() => {
    const seen = new Set<string>();
    return (servicesData?.getAllServices ?? [])
      .filter((s) => s.status !== false && s.servicesName?.trim())
      .map((s) => ({
        id: s.id,
        label: s.servicesName!.trim(),
      }))
      .filter((item) => {
        const key = item.label.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }, [servicesData]);

  const aiServiceOptions = useMemo(() => {
    const seen = new Set<string>();
    return (aiServicesData?.getAllAiServicesWeb ?? [])
      .filter(
        (item) =>
          item.status !== false && (item.badge?.trim() || item.title?.trim())
      )
      .map((item) => ({
        id: item.id,
        label: item.badge?.trim() || item.title.trim(),
      }))
      .filter((item) => {
        const key = item.label.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }, [aiServicesData]);

  const loadingOptions = loadingServices || loadingAiServices;

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);
    try {
      const amxId =
        typeof window !== "undefined"
          ? window.localStorage.getItem("amxId") || undefined
          : undefined;

      const isAi = enquiryFor.startsWith("ai:");
      const selectedLabel = enquiryFor.replace(/^(ai|service):/, "").trim();

      await submitContact({
        variables: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services: selectedLabel || undefined,
          solutions: isAi ? selectedLabel : undefined,
          message: message.trim(),
          amxId,
        },
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setEnquiryFor("");
      setMessage("");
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Your Name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="h-[44px] rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9a9da6] outline-none transition focus:border-[#111111] focus:bg-white"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Work email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@brand.com"
              className="h-[44px] rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9a9da6] outline-none transition focus:border-[#111111] focus:bg-white"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Phone
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter number"
              className="h-[44px] rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9a9da6] outline-none transition focus:border-[#111111] focus:bg-white"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[12.5px] font-medium text-[#555555]">
            Subject
            <select
              value={enquiryFor}
              onChange={(e) => setEnquiryFor(e.target.value)}
              className="h-[44px] cursor-pointer rounded-[10px] border border-black/[0.06] bg-[#f4f4f6] px-3.5 text-[14px] text-[#111111] outline-none transition focus:border-[#111111] focus:bg-white"
            >
              <option value="">
                {loadingOptions &&
                  aiServiceOptions.length === 0 &&
                  serviceOptions.length === 0
                  ? "Loading..."
                  : "Your query"}
              </option>
              {aiServiceOptions.length > 0 && (
                <optgroup label="AI Services">
                  {aiServiceOptions.map((item) => (
                    <option key={`ai-${item.id}`} value={`ai:${item.label}`}>
                      {item.label}
                    </option>
                  ))}
                </optgroup>
              )}
              {serviceOptions.length > 0 && (
                <optgroup label="Services">
                  {serviceOptions.map((item) => (
                    <option
                      key={`service-${item.id}`}
                      value={`service:${item.label}`}
                    >
                      {item.label}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </label>
        </div>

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
