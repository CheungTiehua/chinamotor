"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";

const standardIcons = [
  "M20 7l-8 8-4-4",
  "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  "M13 10V3L4 14h7v7l9-11h-7z",
  "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
];

export default function StandardsSection() {
  const { t } = useT();

  const standards = [
    { title: t("standards.s1.title"), desc: t("standards.s1.desc") },
    { title: t("standards.s2.title"), desc: t("standards.s2.desc") },
    { title: t("standards.s3.title"), desc: t("standards.s3.desc") },
    { title: t("standards.s4.title"), desc: t("standards.s4.desc") },
    { title: t("standards.s5.title"), desc: t("standards.s5.desc") },
    { title: t("standards.s6.title"), desc: t("standards.s6.desc") },
  ];

  return (
    <section id="standards" className="bg-brand-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-white border-brand-accent mb-4">
            {t("standards.title")}
          </h2>
          <p className="text-body text-gray-400 mb-16 max-w-2xl">
            {t("standards.intro")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A438A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={standardIcons[i]} />
                </svg>
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
