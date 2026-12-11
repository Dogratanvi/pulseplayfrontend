import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import {
  AiServiceDetailTemplate,
  type AiServiceDetailConfig,
} from "@/components/ai-services/AiServiceDetailTemplate";
import {
  DiagramCustomerSupport,
  DiagramInternalAssistant,
  DiagramLeadQualification,
  DiagramWebsiteChatbot,
} from "@/components/ai-services/ChatbotDeliverableVisuals";
import { ChatbotProcessVisual } from "@/components/ai-services/ChatbotProcessVisuals";

export const metadata: Metadata = {
  title: "AI Chatbots & Virtual Assistants | PulsePlay Digital",
  description:
    "Help your clients engage visitors, answer enquiries instantly, and deliver seamless 24/7 customer support with intelligent AI chatbots built around their business.",
};

const CHATBOTS_CONFIG: AiServiceDetailConfig = {
  badge: "AI CHATBOTS & VIRTUAL ASSISTANTS",
  heroTitleBold: "Intelligent Chats.",
  heroTitleItalic: "Seamless Support.",
  heroDescription:
    "Help your clients engage visitors, answer enquiries instantly, and deliver seamless 24/7 customer support with intelligent AI chatbots built around their business.",
  heroCtaLabel: "Book a Strategy Call",
  heroImage: "/images/ai-services/ai-chatbots-hero.jpg",
  heroImageAlt: "AI Chatbots and Virtual Assistants visual",
  stats: [
    { value: "24/7", suffix: "", label: "Instant Response Time" },
    { value: "70%", suffix: "+", label: "Common Queries Resolved" },
    { value: "100", suffix: "%", label: "Brand Voice Alignment" },
  ],
  deliverablesHeadingBold: "Engineered Deliverables for",
  deliverablesHeadingItalic: "AI Chatbots & Virtual Assistants",
  deliverablesSubtitle:
    "Explore the modular, turnkey services our engineering pod builds and integrates directly into your client engagements.",
  deliverables: [
    {
      title: "Website AI Chatbots",
      description:
        "Create website assistants that answer common questions, explain services and help visitors find relevant information.",
      visual: <DiagramWebsiteChatbot />,
    },
    {
      title: "Lead Qualification Assistants",
      description:
        "Collect enquiry details through a guided conversation, ask relevant questions and route the information to the appropriate team.",
      visual: <DiagramLeadQualification />,
    },
    {
      title: "Customer Support Assistants",
      description:
        "Help customers find product or service information and resolve common queries, with a clear handover path for more complex issues.",
      visual: <DiagramCustomerSupport />,
    },
    {
      title: "Internal Virtual Assistants",
      description:
        "Give employees a conversational way to access approved company information, internal processes and support resources.",
      visual: <DiagramInternalAssistant />,
    },
  ],
  processHeadingBold: "How We Make It Happen,",
  processHeadingItalic: "From Ideas to Impact.",
  processSubtitle:
    "A streamlined 4-step framework from initial scoping to live client deployment.",
  processSteps: [
    {
      title: "Content & Journey Review",
      description:
        "We review the client's services, content and common questions to understand visitor intent.",
      visual: <ChatbotProcessVisual index={0} />,
    },
    {
      title: "Conversation Paths & Escalation Rules",
      description:
        "We plan the chatbot's role, conversation flows and rules for seamless human team escalation.",
      visual: <ChatbotProcessVisual index={1} />,
    },
    {
      title: "Knowledge Integration & Testing",
      description:
        "We connect the required knowledge sources and rigorously test a wide range of real-world inquiries.",
      visual: <ChatbotProcessVisual index={2} />,
    },
    {
      title: "Refinement & Launch Handover",
      description:
        "We refine the user experience based on test insights before live launch under your brand.",
      visual: <ChatbotProcessVisual index={3} />,
    },
  ],
};

export default function AiChatbotsVirtualAssistantsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiServiceDetailTemplate config={CHATBOTS_CONFIG} />
      </main>
      <Footer />
    </div>
  );
}

