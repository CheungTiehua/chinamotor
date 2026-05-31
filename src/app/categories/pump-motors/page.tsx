import type { Metadata } from "next";
import CategoryDetailPageContent from "@/components/pages/CategoryDetailPageContent";

export const metadata: Metadata = {
  title: "Pump Motor Sourcing | chinamotor.org",
  description:
    "Pump motor sourcing review points for application requirements, insulation, bearings, sample consistency, and pre-shipment evidence.",
};

export default function PumpMotorsPage() {
  return <CategoryDetailPageContent category="pump-motors" locale="en" />;
}
