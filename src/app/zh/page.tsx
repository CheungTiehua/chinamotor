import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ParadoxSection from "@/components/sections/ParadoxSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import ProtectionSection from "@/components/sections/ProtectionSection";
import ModelSection from "@/components/sections/ModelSection";
import VerifySection from "@/components/sections/VerifySection";
import StandardsSection from "@/components/sections/StandardsSection";
import CasesSection from "@/components/sections/CasesSection";
import FAQSection from "@/components/sections/FAQSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "chinamotor.org | 中国电机采购审查",
  description: "面向选定中国电机品类的采购知识库与审查服务。",
  robots: { index: false, follow: false },
};

export default function ZhHomePage() {
  return (
    <main>
      <HeroSection locale="zh" />
      <TrustBar locale="zh" />
      <ParadoxSection locale="zh" />
      <ComparisonSection locale="zh" />
      <ProtectionSection locale="zh" />
      <ModelSection locale="zh" />
      <VerifySection locale="zh" />
      <StandardsSection locale="zh" />
      <CasesSection locale="zh" />
      <FAQSection locale="zh" />
      <AboutSection locale="zh" />
      <ContactSection locale="zh" />
    </main>
  );
}
