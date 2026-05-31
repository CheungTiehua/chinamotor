import type { Metadata } from "next";
import RequestAssessmentPageContent from "@/components/pages/RequestAssessmentPageContent";

export const metadata: Metadata = {
  title: "Request Assessment | chinamotor.org",
  description:
    "Send basic motor sourcing information for an initial review of category scope, sourcing stage, and evidence needs.",
};

export default function RequestAssessmentPage() {
  return <RequestAssessmentPageContent locale="en" />;
}
