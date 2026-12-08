import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us — Every Great Idea Starts With a Conversation | PulsePlay Digital",
  description:
    "Get in touch with PulsePlay Digital or book a demo directly on Calendly to discuss AI solutions, digital products, and growth strategy.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <ContactClient />
      </main>
      <Footer />
    </div>
  );
}

