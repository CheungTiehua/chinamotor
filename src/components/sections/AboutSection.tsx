"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "About chinamotor.org",
    paragraphs: [
      "chinamotor.org studies sourcing risk in selected motor categories and provides a structured way to review supplier information, technical claims, samples, production evidence, and shipment-stage checkpoints.",
      "The site is not designed as a supplier directory or promotional catalog. Its purpose is to make the purchasing process clearer before deposits, production release, or shipment decisions are made.",
      "Chinamotor Verified is developed as a review framework. It does not replace formal certification, destination-market compliance review, or engineering validation by the purchaser.",
    ],
  },
  zh: {
    title: "关于 chinamotor.org",
    paragraphs: [
      "chinamotor.org 研究选定电机品类中的采购风险，并提供一种结构化方式来审查供应商信息、技术声明、样品、生产证据和出货阶段检查点。",
      "本站不是供应商目录，也不是推广型产品目录。它的目的是在支付定金、放行生产或做出出货决策前，让采购流程更清楚。",
      "Chinamotor Verified 被开发为一个审查框架。它不能替代正式认证、目标市场合规审查，也不能替代采购方的工程验证。",
    ],
  },
};

export default function AboutSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-8 inline-block text-left">{t.title}</h2>
          <div className="space-y-5 text-body leading-relaxed max-w-3xl">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
