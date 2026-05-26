"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

const cases = [
  { titleKey: "cases.1.title", descKey: "cases.1.desc" },
  { titleKey: "cases.2.title", descKey: "cases.2.desc" },
  { titleKey: "cases.3.title", descKey: "cases.3.desc" },
];

const testimonials = [
  { quoteKey: "testimonials.1.quote", authorKey: "testimonials.1.author" },
  { quoteKey: "testimonials.2.quote", authorKey: "testimonials.2.author" },
  { quoteKey: "testimonials.3.quote", authorKey: "testimonials.3.author" },
];

export default function CasesSection() {
  const { t } = useT();

  return (
    <section id="cases" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Case Studies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="section-h2 text-brand-dark mb-3">{t("cases.title")}</h2>
          <p className="text-body text-gray-500 mb-8">{t("cases.subtitle")}</p>

          <ImagePlaceholder label="[Project Photo]" aspectRatio="wide" className="mb-12" />

          <div className="grid md:grid-cols-3 gap-6">
            {cases.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center font-bold text-lg mb-4">
                  {i + 1}
                </div>
                <h3 className="font-bold text-brand-dark mb-2">{t(item.titleKey)}</h3>
                <p className="text-body leading-relaxed">{t(item.descKey)}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-6 italic">{t("cases.note")}</p>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-12">{t("testimonials.title")}</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md border-t-4 border-brand-accent"
              >
                <p className="text-body leading-relaxed italic mb-4 text-brand-body">
                  {t(item.quoteKey)}
                </p>
                <footer className="text-xs text-gray-500 font-medium">
                  — {t(item.authorKey)}
                </footer>
              </motion.blockquote>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-6 italic">{t("testimonials.note")}</p>
        </motion.div>
      </div>
    </section>
  );
}
