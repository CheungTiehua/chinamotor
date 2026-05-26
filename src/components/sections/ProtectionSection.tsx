"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";
import ProtectionIllustration from "@/components/svg/ProtectionIllustration";

export default function ProtectionSection() {
  const { t } = useT();

  const layers = [
    {
      title: t("protection.layer1.title"),
      subtitle: t("protection.layer1.sub"),
      description: t("protection.layer1.desc"),
    },
    {
      title: t("protection.layer2.title"),
      subtitle: t("protection.layer2.sub"),
      description: t("protection.layer2.desc"),
    },
    {
      title: t("protection.layer3.title"),
      subtitle: t("protection.layer3.sub"),
      description: t("protection.layer3.desc"),
    },
  ];

  return (
    <section id="protection" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-16">
            {t("protection.title")}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <ProtectionIllustration />
          </motion.div>

          <div className="space-y-6">
            {layers.map((layer, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-white rounded-xl p-6 shadow-md border-l-4 border-brand-accent hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-brand-dark">{layer.title}</h3>
                    <p className="text-xs text-brand-accent font-medium">{layer.subtitle}</p>
                  </div>
                </div>
                <p className="text-body leading-relaxed">
                  {layer.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
