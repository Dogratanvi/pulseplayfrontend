import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { AboutUsClient } from "@/components/about/AboutUsClient";

export const metadata: Metadata = {
  title: "About Us | PulsePlay Digital",
  description:
    "We imagine what's next and build what moves you forward. Discover PulsePlay Digital's values, functions, SAMRAF Digital Framework, and journey.",
};

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AboutUsClient />
      </main>
      <Footer />
    </div>
  );
}

