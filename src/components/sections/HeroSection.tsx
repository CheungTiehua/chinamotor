"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";
import { ShieldBadge } from "@/components/svg/ShieldBadge";

export default function HeroSection() {
  const { t } = useT();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen bg-brand-dark flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-h1 text-white mb-4">
            {t("hero.h1")}
          </h1>
          <p className="text-brand-accent font-medium text-lg mb-6">
            {t("hero.tagline")}
          </p>
          <p className="text-gray-300 text-base mb-10 leading-relaxed max-w-xl">
            {t("hero.h2")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={() => scrollTo("contact")}
              className="bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm"
            >
              {t("hero.cta1")}
            </button>
            <button
              onClick={() => scrollTo("verify")}
              className="border-2 border-brand-accent text-brand-accent font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent hover:text-white transition-colors text-sm"
            >
              {t("hero.cta2")}
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A438A" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {t("hero.trust.fee")}
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A438A" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {t("hero.trust.precomp")}
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A438A" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {t("hero.trust.hk")}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center"
        >
          <ShieldBadge className="w-64 h-64 lg:w-80 lg:h-80" />
        </motion.div>
      </div>
    </section>
  );
}
