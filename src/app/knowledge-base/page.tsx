import type { Metadata } from "next";
import KnowledgeBasePageContent from "@/components/pages/KnowledgeBasePageContent";

export const metadata: Metadata = {
  title: "Knowledge Base | chinamotor.org",
  description:
    "Motor sourcing knowledge base covering procurement risk, selected categories, verification framework, and sourcing assessment preparation.",
};

export default function KnowledgeBasePage() {
  return <KnowledgeBasePageContent locale="en" />;
}
