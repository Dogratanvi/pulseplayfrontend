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
    <div className="relative overflow-hidden rounded-[24px] border border-[rgba(17,17,17,0.08)] bg-gradient-to-br from-[#faf8f6] via-white to-[#f6f3ef] p-[28px] shadow-sm md:p-[36px]">
      <h2 className="mb-6 text-[24px] font-semibold text-[#111111]">
        Get In Touch
      </h2>
      <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
            Your Name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
            Work email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@brand.com"
              className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
            Phone
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter number"
              className="h-[46px] rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
            Enquiry For
            <select
              value={enquiryFor}
              onChange={(e) => setEnquiryFor(e.target.value)}
              className="h-[46px] cursor-pointer rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white px-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
            >
              <option value="">
                {loadingOptions &&
                  aiServiceOptions.length === 0 &&
                  serviceOptions.length === 0
                  ? "Loading..."
                  : "Select"}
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

        <label className="flex flex-col gap-1.5 text-[14px] font-medium text-[#111111]">
          Message
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message"
            className="rounded-[12px] border border-[rgba(17,17,17,0.12)] bg-white p-4 text-[14px] text-[#111111] outline-none transition focus:border-[#111111]"
          />
        </label>

        <div className="mt-2 flex flex-wrap items-center gap-4">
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
