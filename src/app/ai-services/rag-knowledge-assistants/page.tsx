import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import {
  AiServiceDetailTemplate,
  type AiServiceDetailConfig,
} from "@/components/ai-services/AiServiceDetailTemplate";
import {
  DiagramDocumentSearch,
  DiagramInternalKnowledge,
  DiagramKnowledgeIntegration,
  DiagramTechnicalBot,
} from "@/components/ai-services/RagDeliverableVisuals";
import { RagProcessVisual } from "@/components/ai-services/RagProcessVisuals";

export const metadata: Metadata = {
  title: "RAG & Knowledge Assistants | PulsePlay Digital",
  description:
    "Help your clients unlock knowledge from documents, policies, and business data with AI-powered assistants that deliver accurate, context-aware answers in seconds.",
};

const RAG_CONFIG: AiServiceDetailConfig = {
  badge: "RAG & KNOWLEDGE ASSISTANTS",
  heroTitleBold: "Smarter Search.",
  heroTitleItalic: "Better Decisions.",
  heroDescription:
    "Help your clients unlock knowledge from documents, policies, and business data with AI-powered assistants that deliver accurate, context-aware answers in seconds.",
  heroCtaLabel: "Book a Strategy Call",
  heroImage: "/images/ai-services/rag-knowledge-hero.jpg",
  heroImageAlt: "RAG and Knowledge Assistants visual",
  stats: [
    { value: "100", suffix: "%", label: "Factual Source Citations" },
    { value: "<1", suffix: "s", label: "Semantic Retrieval Speed" },
    { value: "SOC2", suffix: "", label: "Data Security & RBAC" },
  ],
  deliverablesHeadingBold: "Engineered Deliverables for",
  deliverablesHeadingItalic: "RAG & Knowledge Assistants",
  deliverablesSubtitle:
    "Explore the modular, turnkey services our engineering pod builds and integrates directly into your client engagements.",
  deliverables: [
    {
      title: "Internal Knowledge Assistants",
      description:
        "Help employees ask questions about company processes, onboarding material, policies and internal documentation.",
      visual: <DiagramInternalKnowledge />,
    },
    {
      title: "Document Search & Q&A",
      description:
        "Make document collections easier to explore with natural-language questions and relevant source references.",
      visual: <DiagramDocumentSearch />,
    },
    {
      title: "Product & Technical Knowledge Bots",
      description:
        "Support customers or internal teams with answers based on product guides, technical documentation and approved resources.",
      visual: <DiagramTechnicalBot />,
    },
    {
      title: "Knowledge Base Integration",
      description:
        "Connect selected content sources and plan how updates, permissions and access rules will be managed.",
      visual: <DiagramKnowledgeIntegration />,
    },
  ],
  processHeadingBold: "How We Make It Happen,",
  processHeadingItalic: "From Ideas to Impact.",
  processSubtitle:
    "A streamlined 4-step framework from initial scoping to live client deployment.",
  processSteps: [
    {
      title: "Content Audit & Sourcing",
      description:
        "We review available documentation and identify the right knowledge sources.",
      visual: <RagProcessVisual index={0} />,
    },
    {
      title: "Retrieval & Permission Setup",
      description:
        "We prepare the retrieval pipeline and configure role-based access and permissions.",
      visual: <RagProcessVisual index={1} />,
    },
    {
      title: "Benchmarking & Citation Checks",
      description:
        "We test the assistant against known questions, verifying answer accuracy and citation quality.",
      visual: <RagProcessVisual index={2} />,
    },
    {
      title: "Handover & Production Deployment",
      description:
        "We package and deploy the verified knowledge solution within the agreed scope.",
      visual: <RagProcessVisual index={3} />,
    },
  ],
};

export default function RagKnowledgeAssistantsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiServiceDetailTemplate config={RAG_CONFIG} />
      </main>
      <Footer />
    </div>
  );
}

