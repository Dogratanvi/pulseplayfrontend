import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import {
  AiServiceDetailTemplate,
  type AiServiceDetailConfig,
} from "@/components/ai-services/AiServiceDetailTemplate";
import {
  DiagramAiApiIntegration,
  DiagramCrmDbSync,
  DiagramCustomWebhooks,
  DiagramSecurityHandling,
} from "@/components/ai-services/ApiIntegrationsDeliverableVisuals";
import { ApiIntegrationsProcessVisual } from "@/components/ai-services/ApiIntegrationsProcessVisuals";

export const metadata: Metadata = {
  title: "AI Integrations & API Automation | PulsePlay Digital",
  description:
    "Help your clients connect AI with their existing websites, apps, and business systems through seamless API integrations that streamline operations and extend functionality.",
};

const API_INTEGRATIONS_CONFIG: AiServiceDetailConfig = {
  badge: "AI INTEGRATIONS & API AUTOMATION",
  heroTitleBold: "Integrate AI.",
  heroTitleItalic: "Expand Possibilities.",
  heroDescription:
    "Help your clients connect AI with their existing websites, apps, and business systems through seamless API integrations that streamline operations and extend functionality.",
  heroCtaLabel: "Book a Strategy Call",
  heroImage: "/images/ai-services/ai-integrations-hero.jpg",
  heroImageAlt: "AI Integrations and API Automation visual",
  stats: [
    { value: "99.9", suffix: "%", label: "API Pipeline SLA" },
    { value: "<200", suffix: "ms", label: "Webhook Latency" },
    { value: "SOC2", suffix: "", label: "White-Label Execution" },
  ],
  deliverablesHeadingBold: "Engineered Deliverables for",
  deliverablesHeadingItalic: "AI Integrations & API Automation",
  deliverablesSubtitle:
    "Explore the modular, turnkey services our engineering pod builds and integrates directly into your client engagements.",
  deliverables: [
    {
      title: "AI API Integration",
      description:
        "Connect supported AI services with websites, applications and internal platforms to support specific business use cases.",
      visual: <DiagramAiApiIntegration />,
    },
    {
      title: "CRM, CMS & Database Connections",
      description:
        "Exchange information between business systems and keep relevant records in sync.",
      visual: <DiagramCrmDbSync />,
    },
    {
      title: "Custom Webhooks & Automation",
      description:
        "Trigger actions when defined events occur and pass structured information between connected services.",
      visual: <DiagramCustomWebhooks />,
    },
    {
      title: "Secure Data Handling & Error Management",
      description:
        "Plan authentication, permissions, data validation, logging and failure handling as part of the integration.",
      visual: <DiagramSecurityHandling />,
    },
  ],
  processHeadingBold: "How We Make It Happen,",
  processHeadingItalic: "From Ideas to Impact.",
  processSubtitle:
    "A streamlined 4-step framework from initial scoping to live client deployment.",
  processSteps: [
    {
      title: "System & API Review",
      description:
        "We review the systems involved, API documentation, data formats and access requirements.",
      visual: <ApiIntegrationsProcessVisual index={0} />,
    },
    {
      title: "Integration Architecture",
      description:
        "We design data flows, authentication handlers and exception management protocols.",
      visual: <ApiIntegrationsProcessVisual index={1} />,
    },
    {
      title: "Implementation & End-to-End Testing",
      description:
        "Our team implements the integration and rigorously tests end-to-end payload scenarios.",
      visual: <ApiIntegrationsProcessVisual index={2} />,
    },
    {
      title: "Documentation & Handover",
      description:
        "We document key dependencies, monitoring hooks and error paths for a smooth client handover.",
      visual: <ApiIntegrationsProcessVisual index={3} />,
    },
  ],
};

export default function AiIntegrationsApiAutomationPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiServiceDetailTemplate config={API_INTEGRATIONS_CONFIG} />
      </main>
      <Footer />
    </div>
  );
}

