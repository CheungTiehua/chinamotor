import type { Metadata } from "next";
import CategoryDetailPageContent from "@/components/pages/CategoryDetailPageContent";

export const metadata: Metadata = {
  title: "风机和 HVAC 电机采购 | chinamotor.org",
  description: "风机和 HVAC 电机采购审查要点，包括噪音、振动、发热、轴承、平衡、批次一致性和出货前证据。",
  robots: { index: false, follow: false },
};

export default function ZhFanHvacMotorsPage() {
  return <CategoryDetailPageContent category="fan-hvac-motors" locale="zh" />;
}
