"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";

export default function ParadoxSection() {
  const { t } = useT();

  return (
    <section id="paradox" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-6">
            {t("paradox.title")}
          </h2>

          <div className="grid lg:grid-cols-2 gap-10 mt-10">
            <div>
              <p className="text-body leading-relaxed mb-6">
                {t("paradox.body1")}
              </p>
            </div>
            <div>
              <p className="text-body leading-relaxed">
                {t("paradox.body2")}
              </p>
            </div>
          </div>

          {/* Before/After Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 border-l-4 border-brand-alert shadow-md"
            >
              <h3 className="text-lg font-bold text-brand-alert mb-3">{t("paradox.bad.title")}</h3>
              <ul className="space-y-2 text-sm text-brand-body">
                <li className="flex items-start gap-2">
                  <span className="text-brand-alert mt-1">&#10007;</span>
                  {t("paradox.bad.1")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-alert mt-1">&#10007;</span>
                  {t("paradox.bad.2")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-alert mt-1">&#10007;</span>
                  {t("paradox.bad.3")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-alert mt-1">&#10007;</span>
                  {t("paradox.bad.4")}
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 border-l-4 border-brand-accent shadow-md"
            >
              <h3 className="text-lg font-bold text-brand-accent mb-3">{t("paradox.good.title")}</h3>
              <ul className="space-y-2 text-sm text-brand-body">
                <li className="flex items-start gap-2">
                  <span className="text-brand-accent mt-1">&#10003;</span>
                  {t("paradox.good.1")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-accent mt-1">&#10003;</span>
                  {t("paradox.good.2")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-accent mt-1">&#10003;</span>
                  {t("paradox.good.3")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-accent mt-1">&#10003;</span>
                  {t("paradox.good.4")}
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
