"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "The Hidden Cost of the Lowest Motor Quote",
    paragraphs: [
      "In cross-border motor sourcing, the lowest quote often hides risks that only appear after production starts: material substitution, unclear certification claims, sample-to-batch inconsistency, and limited recourse after shipment.",
      "Chinamotor.org is built for buyers who want a clearer sourcing path before they commit. We help identify what should be checked, what can be controlled, and what remains outside any responsible sourcing review scope.",
    ],
    riskTitle: "Common Hidden Risks",
    controlTitle: "Procurement Control Points",
    riskItems: [
      "Material substitution that cannot be detected from a quote sheet",
      "Insulation class claims that require document and test review",
      "Bearing or component changes between sample and batch production",
      "Nameplate data that does not match real operating performance",
    ],
    controlItems: [
      "Define the application requirement before supplier search",
      "Review supplier claims before deposits or tooling commitments",
      "Lock sample-to-production checkpoints before batch approval",
      "Use pre-shipment evidence to make decisions before goods leave China",
    ],
  },
  zh: {
    title: "最低电机报价背后的隐藏成本",
    paragraphs: [
      "在跨境电机采购中，最低报价往往隐藏着只有在生产开始后才会显现的风险：材料替换、认证声明不清、样品到批次不一致，以及出货后追索空间有限。",
      "Chinamotor.org 面向那些希望在承诺采购前获得更清晰采购路径的买方。我们帮助识别应检查什么、能控制什么，以及哪些内容超出负责任采购审查的范围。",
    ],
    riskTitle: "常见隐藏风险",
    controlTitle: "采购控制点",
    riskItems: [
      "从报价单上无法发现的材料替换",
      "需要通过文件和测试审查确认的绝缘等级声明",
      "样品和批量生产之间的轴承或零部件变化",
      "铭牌数据与真实运行性能不匹配",
    ],
    controlItems: [
      "在搜索供应商前定义应用要求",
      "在支付定金或开模承诺前审查供应商声明",
      "在批量批准前锁定样品到量产检查点",
      "利用出货前证据，在货物离开中国前做决策",
    ],
  },
};

export default function ParadoxSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="paradox" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-6">{t.title}</h2>

          <div className="grid lg:grid-cols-2 gap-10 mt-10">
            <p className="text-body leading-relaxed mb-6">{t.paragraphs[0]}</p>
            <p className="text-body leading-relaxed">{t.paragraphs[1]}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 border-l-4 border-brand-alert shadow-md">
              <h3 className="text-lg font-bold text-brand-alert mb-3">{t.riskTitle}</h3>
              <ul className="space-y-2 text-sm text-brand-body">
                {t.riskItems.map((item) => (
                  <li key={item} className="flex items-start gap-2"><span className="text-brand-alert mt-1">&#10007;</span>{item}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 border-l-4 border-brand-accent shadow-md">
              <h3 className="text-lg font-bold text-brand-accent mb-3">{t.controlTitle}</h3>
              <ul className="space-y-2 text-sm text-brand-body">
                {t.controlItems.map((item) => (
                  <li key={item} className="flex items-start gap-2"><span className="text-brand-accent mt-1">&#10003;</span>{item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
