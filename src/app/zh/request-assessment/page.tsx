import type { Metadata } from "next";
import RequestAssessmentPageContent from "@/components/pages/RequestAssessmentPageContent";

export const metadata: Metadata = {
  title: "请求评估 | chinamotor.org",
  description: "发送基础电机采购信息，用于初步判断品类范围、采购阶段和证据需求。",
  robots: { index: false, follow: false },
};

export default function ZhRequestAssessmentPage() {
  return <RequestAssessmentPageContent locale="zh" />;
}
