"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";

const leftItems = [
  "compare.left.time",
  "compare.left.risk",
  "compare.left.cost",
  "compare.left.quality",
];
const rightItems = [
  "compare.right.time",
  "compare.right.risk",
  "compare.right.cost",
  "compare.right.quality",
];

export default function ComparisonSection() {
  const { t } = useT();

  return (
    <section className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-12 text-center">
            {t("compare.title")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Going It Alone */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-brand-light rounded-xl p-8 border-l-4 border-gray-300"
          >
            <h3 className="text-lg font-bold text-gray-500 mb-6">{t("compare.left.title")}</h3>
            <ul className="space-y-4">
              {leftItems.map((key, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-gray-400 mt-0.5 shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg>
                  </span>
                  <span className="text-body text-gray-500">{t(key)}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: With chinamotor */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-brand-accent/5 rounded-xl p-8 border-l-4 border-brand-accent"
          >
            <h3 className="text-lg font-bold text-brand-accent mb-6">{t("compare.right.title")}</h3>
            <ul className="space-y-4">
              {rightItems.map((key, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-brand-accent mt-0.5 shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7" /></svg>
                  </span>
                  <span className="text-body text-brand-dark">{t(key)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
