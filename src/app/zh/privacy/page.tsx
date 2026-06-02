import type { Metadata } from "next";
import PrivacyPageContent from "@/components/pages/PrivacyPageContent";

export const metadata: Metadata = {
  title: "隐私说明 | chinamotor.org",
  description: "chinamotor.org 如何处理采购审查请求和邮件沟通信息。",
  robots: { index: false, follow: false },
};

export default function ZhPrivacyPage() {
  return <PrivacyPageContent locale="zh" />;
}
