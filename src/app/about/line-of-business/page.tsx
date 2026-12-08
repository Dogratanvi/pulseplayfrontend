import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { LineOfBusinessClient } from "@/components/about/LineOfBusinessClient";

export const metadata: Metadata = {
  title: "Lines of Business — Ventures & Platforms | PulsePlay Digital",
  description:
    "Explore the diverse portfolio of digital brands, creative studios, media platforms, and growth initiatives built under PulsePlay Digital — including Thrico, PulsePlay Films, Himalayas Digital, Pulse100x, PulsePlay Academy, and Thriving Communities.",
};

export default function LineOfBusinessPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <LineOfBusinessClient />
      </main>
      <Footer />
    </div>
  );
}

