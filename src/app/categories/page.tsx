import type { Metadata } from "next";
import CategoriesPageContent from "@/components/pages/CategoriesPageContent";

export const metadata: Metadata = {
  title: "Motor Categories | chinamotor.org",
  description:
    "Selected China motor categories for sourcing review, including pump motors and fan or HVAC motors.",
};

export default function CategoriesPage() {
  return <CategoriesPageContent locale="en" />;
}
