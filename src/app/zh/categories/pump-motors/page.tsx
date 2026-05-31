import type { Metadata } from "next";
import CategoryDetailPageContent from "@/components/pages/CategoryDetailPageContent";

export const metadata: Metadata = {
  title: "泵用电机采购 | chinamotor.org",
  description: "泵用电机采购审查要点，包括应用要求、绝缘、轴承、样品一致性和出货前证据。",
  robots: { index: false, follow: false },
};

export default function ZhPumpMotorsPage() {
  return <CategoryDetailPageContent category="pump-motors" locale="zh" />;
}
