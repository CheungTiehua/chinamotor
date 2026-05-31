import type { Metadata } from "next";
import VerificationFrameworkPageContent from "@/components/pages/VerificationFrameworkPageContent";

export const metadata: Metadata = {
  title: "Verification Framework | chinamotor.org",
  description:
    "A structured review framework for supplier capability, documents, samples, production evidence, and sourcing scope limits.",
};

export default function VerificationFrameworkPage() {
  return <VerificationFrameworkPageContent locale="en" />;
}
