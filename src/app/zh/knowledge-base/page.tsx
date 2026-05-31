import type { Metadata } from "next";
import KnowledgeBasePageContent from "@/components/pages/KnowledgeBasePageContent";

export const metadata: Metadata = {
  title: "知识库 | chinamotor.org",
  description: "电机采购知识库，覆盖采购风险、选定品类、审查框架和评估准备。",
  robots: { index: false, follow: false },
};

export default function ZhKnowledgeBasePage() {
  return <KnowledgeBasePageContent locale="zh" />;
}
