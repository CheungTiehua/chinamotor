"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const stats = {
  en: [
    { value: "Risk", label: "reviewed before purchase" },
    { value: "Claims", label: "checked with evidence" },
    { value: "Samples", label: "matched to production" },
    { value: "Scope", label: "defined before work" },
  ],
  zh: [
    { value: "风险", label: "购买前审查" },
    { value: "声明", label: "用证据核对" },
    { value: "样品", label: "对应到量产" },
    { value: "范围", label: "工作前定义" },
  ],
};

export default function TrustBar({ locale = "en" }: { locale?: Locale }) {
  const items = stats[locale];

  return (
    <section className="bg-brand-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
