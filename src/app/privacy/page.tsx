import type { Metadata } from "next";
import PrivacyPageContent from "@/components/pages/PrivacyPageContent";

export const metadata: Metadata = {
  title: "Privacy Notice | chinamotor.org",
  description: "How chinamotor.org handles sourcing assessment requests and email communication.",
};

export default function PrivacyPage() {
  return <PrivacyPageContent locale="en" />;
}
