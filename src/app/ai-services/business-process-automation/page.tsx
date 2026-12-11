import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import {
  AiServiceDetailTemplate,
  type AiServiceDetailConfig,
} from "@/components/ai-services/AiServiceDetailTemplate";
import {
  DiagramApprovalsWorkflow,
  DiagramDataDocuments,
  DiagramLeadEnquiry,
  DiagramWorkflowAnalysis,
} from "@/components/ai-services/BpaDeliverableVisuals";
import { BpaProcessVisual } from "@/components/ai-services/BpaProcessVisuals";

export const metadata: Metadata = {
  title: "Business Process Automation | PulsePlay Digital",
  description:
    "Streamline repetitive tasks, simplify complex workflows, and connect business operations with intelligent automation—all delivered under your agency's brand.",
};

const BPA_CONFIG: AiServiceDetailConfig = {
  badge: "WHITE-LABEL BUSINESS PROCESS AUTOMATION",
  heroTitleBold: "Less Manual Work.",
  heroTitleItalic: "More Meaningful Growth.",
  heroDescription:
    "Streamline repetitive tasks, simplify complex workflows, and connect business operations with intelligent automation—all delivered under your agency's brand.",
  heroCtaLabel: "Book a Strategy Call",
  heroImage: "/images/ai-services/ai-agents-hero.png",
  heroImageAlt: "White-Label Business Process Automation visual",
  stats: [
    { value: "90", suffix: "%", label: "Manual Tasks Cut" },
    { value: "<100", suffix: "ms", label: "Trigger Execution Speed" },
    { value: "100", suffix: "%", label: "White-Label Delivery" },
  ],
  deliverablesHeadingBold: "Engineered Deliverables for",
  deliverablesHeadingItalic: "Business Process Automation",
  deliverablesSubtitle:
    "Explore the modular, turnkey services our engineering pod builds and integrates directly into your client engagements.",
  deliverables: [
    {
      title: "Workflow Analysis & Mapping",
      description:
        "We review how a process currently works, identify delays and repeated tasks, and map where automation can make the biggest difference.",
      visual: <DiagramWorkflowAnalysis />,
    },
    {
      title: "Lead & Enquiry Automation",
      description:
        "Capture enquiries, check required details, route leads to the right team and trigger timely notifications or follow-ups.",
      visual: <DiagramLeadEnquiry />,
    },
    {
      title: "Approvals & Request Workflows",
      description:
        "Organise internal requests, approval stages, task assignments and status updates so work is easier to follow.",
      visual: <DiagramApprovalsWorkflow />,
    },
    {
      title: "Data & Document Automation",
      description:
        "Move information between systems, organise incoming documents and reduce repetitive administration while keeping checks in place.",
      visual: <DiagramDataDocuments />,
    },
  ],
  processHeadingBold: "How We Make It Happen,",
  processHeadingItalic: "From Ideas to Impact.",
  processSubtitle:
    "A streamlined 4-step framework from initial scoping to live client deployment.",
  processSteps: [
    {
      title: "Process Discovery & Goal Alignment",
      description:
        "We discover the current process, identify friction points and align on the desired operational result.",
      visual: <BpaProcessVisual index={0} />,
    },
    {
      title: "Workflow Mapping & Integrations",
      description:
        "We map the workflow step-by-step, plan integrations and establish exception-handling protocols.",
      visual: <BpaProcessVisual index={1} />,
    },
    {
      title: "Pipeline Build & Scenario Testing",
      description:
        "We build the automation pipeline and test it extensively against realistic production test cases.",
      visual: <BpaProcessVisual index={2} />,
    },
    {
      title: "Handover Notes & SLA Reporting",
      description:
        "Once validated, we prepare clear handover notes, documentation and reporting based on the agreed project scope.",
      visual: <BpaProcessVisual index={3} />,
    },
  ],
};

export default function BusinessProcessAutomationPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiServiceDetailTemplate config={BPA_CONFIG} />
      </main>
      <Footer />
    </div>
  );
}

