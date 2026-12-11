import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import {
  AiServiceDetailTemplate,
  type AiServiceDetailConfig,
} from "@/components/ai-services/AiServiceDetailTemplate";
import {
  DiagramAiAutomations,
  DiagramAppIntegrations,
  DiagramLeadManagement,
  DiagramScheduledEvents,
} from "@/components/ai-services/WorkflowDeliverableVisuals";
import { WorkflowProcessVisual } from "@/components/ai-services/WorkflowProcessVisuals";

export const metadata: Metadata = {
  title: "Workflow Automation | PulsePlay Digital",
  description:
    "Deliver connected workflows that move information between apps, trigger actions and reduce manual effort—without adding in-house development overhead.",
};

const WORKFLOW_CONFIG: AiServiceDetailConfig = {
  badge: "WORKFLOW AUTOMATION",
  heroTitleBold: "Automate Tasks.",
  heroTitleItalic: "Accelerate Growth.",
  heroDescription:
    "Deliver connected workflows that move information between apps, trigger actions and reduce manual effort—without adding in-house development overhead.",
  heroCtaLabel: "Book a Strategy Call",
  heroImage: "/images/ai-services/workflow-automation-hero.jpg",
  heroImageAlt: "Workflow Automation visual",
  stats: [
    { value: "400", suffix: "+", label: "Supported Integrations" },
    { value: "Zero", suffix: "", label: "Per-Task SaaS Tax" },
    { value: "100", suffix: "%", label: "White-Label Delivery" },
  ],
  deliverablesHeadingBold: "Engineered Deliverables for",
  deliverablesHeadingItalic: "Workflow Automation",
  deliverablesSubtitle:
    "Explore the modular, turnkey services our engineering pod builds and integrates directly into your client engagements.",
  deliverables: [
    {
      title: "App & Platform Integrations",
      description:
        "Connect supported CRMs, forms, email platforms, spreadsheets, databases and other business applications.",
      visual: <DiagramAppIntegrations />,
    },
    {
      title: "Lead Management Workflows",
      description:
        "Capture new leads, validate details, check for duplicates, assign owners and trigger follow-up actions.",
      visual: <DiagramLeadManagement />,
    },
    {
      title: "AI-Powered Automations",
      description:
        "Add AI steps for tasks such as content processing, information extraction, classification and structured summaries.",
      visual: <DiagramAiAutomations />,
    },
    {
      title: "Scheduled & Event-Based Workflows",
      description:
        "Run recurring tasks, synchronise records and trigger actions when a defined event takes place.",
      visual: <DiagramScheduledEvents />,
    },
  ],
  processHeadingBold: "How We Make It Happen,",
  processHeadingItalic: "From Ideas to Impact.",
  processSubtitle:
    "A streamlined 4-step framework from initial scoping to live client deployment.",
  processSteps: [
    {
      title: "Trigger & Schema Definition",
      description:
        "We define the trigger event, connected systems, data payload fields and expected outcome.",
      visual: <WorkflowProcessVisual index={0} />,
    },
    {
      title: "Workflow Logic & Authentication",
      description:
        "Our team builds the workflow logic and securely configures all required API connections.",
      visual: <WorkflowProcessVisual index={1} />,
    },
    {
      title: "Validation & Error Handlers",
      description:
        "We incorporate data validation checks, error-catching paths, and retry mechanisms.",
      visual: <WorkflowProcessVisual index={2} />,
    },
    {
      title: "Edge-Case Testing & Deployment",
      description:
        "We test normal and edge-case execution scenarios before deploying the pipeline to production.",
      visual: <WorkflowProcessVisual index={3} />,
    },
  ],
};

export default function WorkflowAutomationPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiServiceDetailTemplate config={WORKFLOW_CONFIG} />
      </main>
      <Footer />
    </div>
  );
}

