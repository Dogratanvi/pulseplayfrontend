"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useAllCareers } from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaqSection } from "@/components/shared/FaqSection";
import {
  ReCaptchaCheckbox,
  isRecaptchaConfigured,
} from "@/components/shared/ReCaptchaCheckbox";

const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli",
  "Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const ADD_CAREER_FORM_MUTATION = `
  mutation AddCareerForm(
    $candidateCv: Upload!
    $candidateName: String
    $candidateEmail: String
    $candidatePhone: String
    $candidateMessage: String
    $candidatePosition: String
    $referrerName: String
    $referrerEmail: String
    $referrerPhone: String
    $referrerLocation: String
    $amxId: String
    $state: String
  ) {
    addCareerForm(
      amxId: $amxId
      candidateCv: $candidateCv
      candidateName: $candidateName
      candidateEmail: $candidateEmail
      candidatePhone: $candidatePhone
      candidateMessage: $candidateMessage
      candidatePosition: $candidatePosition
      referrerName: $referrerName
      referrerEmail: $referrerEmail
      referrerPhone: $referrerPhone
      referrerLocation: $referrerLocation
      state: $state
    ) {
      candidateName
      candidateEmail
      candidatePhone
      candidateMessage
      candidatePosition
      candidateCv
      createdAt
      state
    }
  }
`;

export function CareersClient() {
  const { data: jobsData } = useAllCareers();
  const jobs = (jobsData?.getAllCarrer ?? []).filter((j) => j.carrer?.trim());

  const [candidateName, setCandidateName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [candidatePhone, setCandidatePhone] = useState("");
  const [candidatePosition, setCandidatePosition] = useState("");
  const [candidateMessage, setCandidateMessage] = useState("");
  const [nativeState, setNativeState] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [recaptchaResetKey, setRecaptchaResetKey] = useState(0);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Resume file size must be 5MB or less.");
      e.target.value = "";
      setResumeFile(null);
      return;
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitted(false);

    if (
      !candidateName.trim() ||
      !candidateEmail.trim() ||
      !candidatePhone.trim() ||
      !candidatePosition.trim() ||
      !candidateMessage.trim() ||
      !nativeState.trim()
    ) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    if (!resumeFile) {
      setErrorMsg("Please attach your resume (PDF or DOC, max 5MB).");
      return;
    }

    if (isRecaptchaConfigured && !recaptchaToken) {
      setErrorMsg("Please verify that you are not a robot.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint =
        process.env.NEXT_PUBLIC_GRAPHQL_URL || "http://localhost:4000/graphql";
      const amxId =
        typeof window !== "undefined"
          ? window.localStorage.getItem("amxId") || ""
          : "";

      const operations = JSON.stringify({
        query: ADD_CAREER_FORM_MUTATION,
        variables: {
          amxId,
          candidateCv: null,
          candidateName: candidateName.trim(),
          candidateEmail: candidateEmail.trim(),
          candidatePhone: candidatePhone.trim(),
          candidateMessage: candidateMessage.trim(),
          candidatePosition: candidatePosition.trim(),
          state: nativeState.trim(),
        },
      });

      const map = JSON.stringify({
        "0": ["variables.candidateCv"],
      });

      const formData = new FormData();
      formData.append("operations", operations);
      formData.append("map", map);
      formData.append("0", resumeFile);

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "apollo-require-preflight": "true",
        },
        body: formData,
      });

      const result = await response.json();
      if (!response.ok || result.errors?.length) {
        throw new Error(
          result.errors?.[0]?.message || "Failed to submit application."
        );
      }

      setSubmitted(true);
      setCandidateName("");
      setCandidateEmail("");
      setCandidatePhone("");
      setCandidatePosition("");
      setCandidateMessage("");
      setNativeState("");
      setResumeFile(null);
      setRecaptchaToken(null);
      setRecaptchaResetKey((prev) => prev + 1);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero + Application Form */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-20 pt-10 md:px-10 md:pt-14">
        <div className="flex max-w-[900px] flex-col items-center gap-[20px] text-center">
          <h1 className="text-[#111111]">
            <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
              The Future Is Being Built,
            </span>
            <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
              Come Build It With Us.
            </span>
          </h1>
          <p className="max-w-[900px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            Join the team of thinkers, creators, and innovators shaping the future
            of digital experiences and Agentic AI. Bring your ideas, explore new
            possibilities, and create work that moves businesses and people
            forward.
          </p>
        </div>

        {/* Application Card */}
        <form
          onSubmit={handleSubmit}
          className="mt-[50px] w-full max-w-[1200px] rounded-[20px] border border-[rgba(17,17,17,0.06)] bg-white p-[25px] shadow-[0_12px_40px_rgba(0,0,0,0.03)]"
        >
          <div className="flex flex-col gap-[20px]">
            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="career-name"
                  className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
                >
                  Your Name
                </label>
                <input
                  id="career-name"
                  type="text"
                  required
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="Enter your name"
                  className="h-[52px] w-full rounded-[10px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] px-[16px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] text-[#111111] outline-none transition placeholder:text-[#9a9a9a] focus:border-black/25 focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="career-email"
                  className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
                >
                  Your Email
                </label>
                <input
                  id="career-email"
                  type="email"
                  required
                  value={candidateEmail}
                  onChange={(e) => setCandidateEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="h-[52px] w-full rounded-[10px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] px-[16px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] text-[#111111] outline-none transition placeholder:text-[#9a9a9a] focus:border-black/25 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="career-phone"
                  className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
                >
                  Phone
                </label>
                <input
                  id="career-phone"
                  type="tel"
                  required
                  value={candidatePhone}
                  onChange={(e) => setCandidatePhone(e.target.value)}
                  placeholder="Enter number"
                  className="h-[52px] w-full rounded-[10px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] px-[16px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] text-[#111111] outline-none transition placeholder:text-[#9a9a9a] focus:border-black/25 focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="career-position"
                  className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
                >
                  Select position
                </label>
                <div className="relative">
                  <select
                    id="career-position"
                    required
                    value={candidatePosition}
                    onChange={(e) => setCandidatePosition(e.target.value)}
                    className={`h-[52px] w-full appearance-none rounded-[10px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] pl-[16px] pr-[44px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] outline-none transition focus:border-black/25 focus:bg-white ${candidatePosition ? "text-[#111111]" : "text-[#9a9a9a]"
                      }`}
                  >
                    <option value="">Select</option>
                    {jobs.map((job) => (
                      <option
                        key={job.id}
                        value={job.carrer || ""}
                        className="text-[#111111]"
                      >
                        {job.carrer}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="pointer-events-none absolute right-[16px] top-1/2 -translate-y-1/2 text-[#6f6f6f]"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="career-message"
                className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
              >
                Message
              </label>
              <textarea
                id="career-message"
                required
                rows={3}
                value={candidateMessage}
                onChange={(e) => setCandidateMessage(e.target.value)}
                placeholder="Enter your message"
                className="min-h-[100px] w-full resize-none rounded-[14px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] px-[16px] py-[14px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] text-[#111111] outline-none transition placeholder:text-[#9a9a9a] focus:border-black/25 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="career-resume"
                  className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
                >
                  Attach Your Resume
                </label>
                <label
                  htmlFor="career-resume"
                  className="flex h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] px-[16px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] transition hover:bg-[#f0f0f0]"
                >
                  <span
                    className={`truncate ${resumeFile ? "text-[#111111]" : "text-[#9a9a9a]"
                      }`}
                  >
                    {resumeFile
                      ? resumeFile.name
                      : "Attach your resume (*Only pdf & doc file type, Max size: 5MB)"}
                  </span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 text-[#4a4a4a]"
                  >
                    <path
                      d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    id="career-resume"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="career-state"
                  className="font-[var(--font-inter)] text-[13px] font-normal leading-[15.6px] text-[#6f6f6f]"
                >
                  Select Native State
                </label>
                <div className="relative">
                  <select
                    id="career-state"
                    required
                    value={nativeState}
                    onChange={(e) => setNativeState(e.target.value)}
                    className={`h-[52px] w-full appearance-none rounded-[10px] border border-[rgba(17,17,17,0.08)] bg-[#f7f7f7] pl-[16px] pr-[44px] font-[var(--font-inter)] text-[15px] tracking-[-0.15px] outline-none transition focus:border-black/25 focus:bg-white ${nativeState ? "text-[#111111]" : "text-[#9a9a9a]"
                      }`}
                  >
                    <option value="">Select</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st} className="text-[#111111]">
                        {st}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="pointer-events-none absolute right-[16px] top-1/2 -translate-y-1/2 text-[#6f6f6f]"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <ReCaptchaCheckbox
              onChange={(token) => {
                setRecaptchaToken(token);
                if (token) setErrorMsg(null);
              }}
              resetKey={recaptchaResetKey}
            />

            {errorMsg && (
              <p className="text-[13px] font-medium text-red-600">{errorMsg}</p>
            )}

            {submitted && (
              <p className="text-[13px] font-medium text-emerald-700">
                Thank you for applying. Our team will review your resume and be
                in touch shortly.
              </p>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="relative inline-flex h-[52px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-[40px] text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.015] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60"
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
                  {submitting ? "Submitting..." : "Apply"}
                </span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* FAQ Section */}
      <FaqSection borderTop />
    </div>
  );
}

