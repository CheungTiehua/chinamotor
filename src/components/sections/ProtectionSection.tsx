"use client";

import { motion } from "framer-motion";
import ProtectionIllustration from "@/components/svg/ProtectionIllustration";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Procurement Control Points",
    intro: "The goal is not to promise perfect outcomes. The goal is to move important checks earlier, before deposits, production release, and shipment.",
    controls: [
      { title: "Requirement Review", subtitle: "Before supplier search", description: "Application needs, duty cycles, environment, efficiency targets, and documentation requirements are organized into a sourcing brief that suppliers can be measured against." },
      { title: "Supplier and Sample Review", subtitle: "Before deposit and mass production", description: "Supplier capability, quotation assumptions, critical documents, sample performance, and hard-to-see sourcing risks are reviewed before larger commitments are made." },
      { title: "Production and Shipment Checkpoints", subtitle: "Before goods leave the factory", description: "Sample-to-production consistency, material substitution risk, inspection checkpoints, and pre-shipment evidence are reviewed while the buyer still has room to decide." },
    ],
  },
  zh: {
    title: "采购控制点",
    intro: "目标不是承诺完美结果，而是把重要检查提前到定金、生产放行和出货之前。",
    controls: [
      { title: "需求审查", subtitle: "供应商搜索前", description: "应用需求、工作制、环境、效率目标和文件要求会被整理成采购简报，用于衡量供应商。" },
      { title: "供应商和样品审查", subtitle: "定金和量产前", description: "在做出更大承诺前，审查供应商能力、报价假设、关键文件、样品性能和不易发现的采购风险。" },
      { title: "生产和出货检查点", subtitle: "货物离开工厂前", description: "在买方仍有决策空间时，审查样品到量产一致性、材料替换风险、检验节点和出货前证据。" },
    ],
  },
};

export default function ProtectionSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="protection" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-4">{t.title}</h2>
          <p className="text-body max-w-3xl mb-16">{t.intro}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex justify-center">
            <ProtectionIllustration />
          </motion.div>

          <div className="space-y-6">
            {t.controls.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.2 }} className="bg-white rounded-xl p-6 shadow-md border-l-4 border-brand-accent hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center text-sm font-bold">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-brand-dark">{item.title}</h3>
                    <p className="text-xs text-brand-accent font-medium">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-body leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
