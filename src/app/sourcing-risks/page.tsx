import type { Metadata } from "next";
import SourcingRisksPageContent from "@/components/pages/SourcingRisksPageContent";

export const metadata: Metadata = {
  title: "Sourcing Risks | chinamotor.org",
  description:
    "Review common China motor sourcing risks before deposit, production release, or shipment decisions.",
};

export default function SourcingRisksPage() {
  return <SourcingRisksPageContent locale="en" />;
}
