"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";

const stats = [
  { valueKey: "trust.founded.value", labelKey: "trust.founded" },
  { valueKey: "trust.experience.value", labelKey: "trust.experience" },
  { valueKey: "trust.motors.value", labelKey: "trust.motors" },
  { valueKey: "trust.zeroclaims.value", labelKey: "trust.zeroclaims" },
];

export default function TrustBar() {
  const { t } = useT();

  return (
    <section className="bg-brand-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {t(stat.valueKey)}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">
                {t(stat.labelKey)}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
