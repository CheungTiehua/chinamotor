import type { Metadata } from "next";
import CategoriesPageContent from "@/components/pages/CategoriesPageContent";

export const metadata: Metadata = {
  title: "电机品类 | chinamotor.org",
  description: "用于采购审查的选定中国电机品类，包括泵用电机、风机和 HVAC 电机。",
  robots: { index: false, follow: false },
};

export default function ZhCategoriesPage() {
  return <CategoriesPageContent locale="zh" />;
}
