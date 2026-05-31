import type { Metadata } from "next";
import SourcingRisksPageContent from "@/components/pages/SourcingRisksPageContent";

export const metadata: Metadata = {
  title: "采购风险 | chinamotor.org",
  description: "在支付定金、放行生产或出货前，审查中国电机采购中的常见风险。",
  robots: { index: false, follow: false },
};

export default function ZhSourcingRisksPage() {
  return <SourcingRisksPageContent locale="zh" />;
}
