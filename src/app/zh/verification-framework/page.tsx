import type { Metadata } from "next";
import VerificationFrameworkPageContent from "@/components/pages/VerificationFrameworkPageContent";

export const metadata: Metadata = {
  title: "审查框架 | chinamotor.org",
  description: "用于供应商能力、文件、样品、生产证据和采购边界的结构化审查框架。",
  robots: { index: false, follow: false },
};

export default function ZhVerificationFrameworkPage() {
  return <VerificationFrameworkPageContent locale="zh" />;
}
