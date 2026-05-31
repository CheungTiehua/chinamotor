"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Locale = "en" | "zh";

const faqs = {
  en: [
    { q: "Is chinamotor.org a supplier directory or marketplace?", a: "No. The site does not publish supplier lists, sell factory advertising, or rank factories. It focuses on sourcing questions, evidence review, category risks, and defined scope boundaries." },
    { q: "Can a sourcing review remove all risk?", a: "No. A sourcing review can reduce avoidable uncertainty by moving supplier, sample, document, production, and shipment checks earlier. It cannot remove every commercial, technical, or compliance risk." },
    { q: "What does Chinamotor Verified mean?", a: "It is a structured review framework for supplier capability, claims, samples, documents, and production-stage evidence. It does not replace CE, UL, IEC, ISO, or any formal certification body." },
    { q: "Why not work directly with factories?", a: "Some buyers can work directly with factories. The challenge is knowing which claims require evidence, which assumptions should be fixed before production, and which risks should be reviewed before shipment." },
    { q: "Which motor categories are reviewed first?", a: "The first focus areas are categories where sourcing risks can be described and checked with practical evidence, especially pump motors and fan / HVAC motors. Broader industrial, gear, and limited-scope BLDC categories may follow after review." },
    { q: "Are supplier or client names published?", a: "No. The public site does not publish supplier lists, factory rankings, named customer stories, or specific company references. It explains methods, risk patterns, boundaries, and review logic." },
  ],
  zh: [
    { q: "chinamotor.org 是供应商目录或交易平台吗？", a: "不是。本站不发布供应商列表，不销售工厂广告，也不对工厂排名。它聚焦采购问题、证据审查、品类风险和已定义的范围边界。" },
    { q: "采购审查能消除所有风险吗？", a: "不能。采购审查可以通过把供应商、样品、文件、生产和出货检查提前，减少可避免的不确定性。它不能消除所有商业、技术或合规风险。" },
    { q: "Chinamotor Verified 是什么意思？", a: "它是针对供应商能力、声明、样品、文件和生产阶段证据的结构化审查框架。它不替代 CE、UL、IEC、ISO 或任何正式认证机构。" },
    { q: "为什么不直接和工厂合作？", a: "有些买方可以直接和工厂合作。挑战在于知道哪些声明需要证据，哪些假设应在生产前固定，以及哪些风险应在出货前审查。" },
    { q: "首先审查哪些电机品类？", a: "第一批重点是那些采购风险可以通过实际证据描述和检查的品类，尤其是泵用电机和风机 / HVAC 电机。更广泛的工业电机、齿轮电机和有限范围的 BLDC 品类可能在审查后加入。" },
    { q: "会公布供应商或客户名称吗？", a: "不会。公开网站不发布供应商列表、工厂排名、具名客户故事或具体公司引用。它解释方法、风险模式、边界和审查逻辑。" },
  ],
};

const title = {
  en: "Frequently Asked Questions",
  zh: "常见问题",
};

export default function FAQSection({ locale = "en" }: { locale?: Locale }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = faqs[locale];

  return (
    <section className="bg-brand-light py-24">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-12 text-center">{title[locale]}</h2>
        </motion.div>

        <div className="space-y-3">
          {items.map((faq, i) => (
            <motion.div key={faq.q} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.05 }} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors" aria-expanded={openIndex === i}>
                <span className="text-sm font-medium text-brand-dark">{faq.q}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`shrink-0 text-gray-400 transition-transform duration-200 ${openIndex === i ? "rotate-45" : ""}`}>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                    <p className="px-6 pb-4 text-body leading-relaxed text-brand-body">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
