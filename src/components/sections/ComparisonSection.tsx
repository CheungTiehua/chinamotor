"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Marketplace Sourcing vs Buyer-Side Control",
    leftTitle: "Supplier Discovery Alone",
    rightTitle: "With Chinamotor",
    marketplaceItems: [
      "Supplier lists without buyer-side accountability",
      "Factory claims that still require independent verification",
      "Quote comparisons that hide material, process, or testing assumptions",
      "Limited visibility between sample approval and batch shipment",
    ],
    buyerSideItems: [
      "Requirement review before supplier shortlisting",
      "Supplier claims checked against documents, samples, and production reality",
      "Category-specific risk checkpoints before deposit and mass production",
      "Pre-shipment evidence reviewed before avoidable risks leave the factory",
    ],
  },
  zh: {
    title: "平台式采购 vs 买方侧控制",
    leftTitle: "仅做供应商发现",
    rightTitle: "通过 Chinamotor",
    marketplaceItems: [
      "供应商列表不承担买方侧责任",
      "工厂声明仍需要独立核验",
      "报价比较可能隐藏材料、工艺或测试假设",
      "从样品批准到批量出货之间可见度有限",
    ],
    buyerSideItems: [
      "在筛选供应商前审查需求",
      "将供应商声明与文件、样品和生产现实核对",
      "在定金和量产前设置品类特定风险检查点",
      "在可避免风险离开工厂前审查出货前证据",
    ],
  },
};

export default function ComparisonSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-12 text-center">{t.title}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-brand-light rounded-xl p-8 border-l-4 border-gray-300">
            <h3 className="text-lg font-bold text-gray-500 mb-6">{t.leftTitle}</h3>
            <ul className="space-y-4">
              {t.marketplaceItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-gray-400 mt-0.5 shrink-0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg></span>
                  <span className="text-body text-gray-500">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-brand-accent/5 rounded-xl p-8 border-l-4 border-brand-accent">
            <h3 className="text-lg font-bold text-brand-accent mb-6">{t.rightTitle}</h3>
            <ul className="space-y-4">
              {t.buyerSideItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-brand-accent mt-0.5 shrink-0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7" /></svg></span>
                  <span className="text-body text-brand-dark">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
