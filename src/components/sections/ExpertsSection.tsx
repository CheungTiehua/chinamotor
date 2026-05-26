"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";
import { experts } from "@/lib/data/experts";
import ExpertCard from "@/components/ui/ExpertCard";

export default function ExpertsSection() {
  const { t } = useT();

  return (
    <section id="experts" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-4">{t("experts.title")}</h2>
          <p className="text-body mb-12 max-w-2xl">
            {t("experts.intro")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experts.map((expert, i) => (
            <motion.div
              key={expert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <ExpertCard expert={expert} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
