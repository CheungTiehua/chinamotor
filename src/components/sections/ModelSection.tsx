"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";

export default function ModelSection() {
  const { t } = useT();

  return (
    <section id="model" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-6">
            {t("model.title")}
          </h2>
          <p className="text-body mb-12 max-w-2xl">
            {t("model.intro")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Fee Model */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl p-8 shadow-md"
          >
            <h3 className="font-bold text-xl text-brand-dark mb-4">{t("model.fee.title")}</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-bold text-brand-accent">{t("model.fee.range")}</span>
              <span className="text-sm text-gray-500">{t("model.fee.unit")}</span>
            </div>
            <p className="text-sm text-brand-body leading-relaxed mb-6">
              {t("model.fee.desc")}
            </p>
          </motion.div>

          {/* SLA Framework */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl p-8 shadow-md"
          >
            <h3 className="font-bold text-xl text-brand-dark mb-4">
              {t("model.sla.title")}
            </h3>
            <p className="text-sm text-brand-body leading-relaxed mb-6">
              {t("model.sla.desc")}
            </p>
            <a
              href="/files/sla-framework-draft.pdf"
              download
              className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-6 py-3 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              {t("model.sla.btn")}
            </a>
          </motion.div>
        </div>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 bg-white rounded-xl p-8 shadow-md"
        >
          <h3 className="font-bold text-lg text-brand-dark mb-8 text-center">{t("model.flow.title")}</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {[
              { label: t("model.flow.1.label"), sub: t("model.flow.1.sub") },
              { label: t("model.flow.2.label"), sub: t("model.flow.2.sub") },
              { label: t("model.flow.3.label"), sub: t("model.flow.3.sub") },
            ].map((step, i) => (
              <div key={i} className="flex items-center">
                <div className="bg-brand-dark text-white rounded-xl px-6 py-4 text-center min-w-40">
                  <p className="font-bold text-sm">{step.label}</p>
                  <p className="text-xs text-gray-400 mt-1">{step.sub}</p>
                </div>
                {i < 2 && (
                  <div className="flex items-center text-brand-accent mx-2">
                    <svg width="32" height="16" viewBox="0 0 32 16" className="hidden md:block">
                      <path d="M0 8h28M22 2l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                    <span className="md:hidden text-2xl mx-4">&darr;</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
