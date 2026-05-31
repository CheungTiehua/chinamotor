import type { Metadata } from "next";
import CategoryDetailPageContent from "@/components/pages/CategoryDetailPageContent";

export const metadata: Metadata = {
  title: "Fan and HVAC Motor Sourcing | chinamotor.org",
  description:
    "Fan and HVAC motor sourcing review points for noise, vibration, heat, bearings, balancing, batch consistency, and pre-shipment evidence.",
};

export default function FanHvacMotorsPage() {
  return <CategoryDetailPageContent category="fan-hvac-motors" locale="en" />;
}
