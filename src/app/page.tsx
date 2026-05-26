import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ParadoxSection from "@/components/sections/ParadoxSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import ProtectionSection from "@/components/sections/ProtectionSection";
import ModelSection from "@/components/sections/ModelSection";
import VerifySection from "@/components/sections/VerifySection";
import StandardsSection from "@/components/sections/StandardsSection";
import ExpertsSection from "@/components/sections/ExpertsSection";
import CasesSection from "@/components/sections/CasesSection";
import FAQSection from "@/components/sections/FAQSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustBar />
      <ParadoxSection />
      <ComparisonSection />
      <ProtectionSection />
      <ModelSection />
      <VerifySection />
      <StandardsSection />
      <ExpertsSection />
      <CasesSection />
      <FAQSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
