"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Verification Framework",
    intro:
      "Chinamotor Verified is a structured review framework for supplier capability, technical claims, documents, samples, and production-stage evidence. It is not a public supplier directory and does not replace CE, UL, IEC, ISO, or other formal certifications.",
    scopeTitle: "Review Scope",
    limitTitle: "Scope Limits",
    checks: [
      "Supplier capability review",
      "Document and certification-claim review",
      "Sample performance and consistency checkpoints",
      "Production-stage review points",
      "Pre-shipment evidence review",
      "Defined limits: not a substitute for formal certification",
    ],
    limits: [
      "No supplier ranking or advertising.",
      "No public company verification on this page.",
      "No claim of official certification authority.",
      "No replacement for destination-market compliance review.",
      "No guarantee of outcome.",
    ],
  },
  zh: {
    title: "审查框架",
    intro:
      "Chinamotor Verified 是用于供应商能力、技术声明、文件、样品和生产阶段证据的结构化审查框架。它不是公开供应商目录，也不能替代 CE、UL、IEC、ISO 或其他正式认证。",
    scopeTitle: "审查范围",
    limitTitle: "范围限制",
    checks: [
      "供应商能力审查",
      "文件和认证声明审查",
      "样品性能和一致性检查点",
      "生产阶段审查点",
      "出货前证据审查",
      "已定义限制：不能替代正式认证",
    ],
    limits: [
      "不做供应商排名或广告。",
      "本页不做公开公司验证。",
      "不声称拥有官方认证权威。",
      "不替代目标市场合规审查。",
      "不保证结果。",
    ],
  },
};

export default function VerifySection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="verify" className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-4">{t.title}</h2>
          <p className="text-body mb-10 max-w-3xl">{t.intro}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-xl border border-gray-200 bg-brand-light p-8">
            <h3 className="font-bold text-xl text-brand-dark mb-4">{t.scopeTitle}</h3>
            <ul className="space-y-3 text-sm text-brand-body">
              {t.checks.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-xl border border-gray-200 bg-white p-8 shadow-md">
            <h3 className="font-bold text-xl text-brand-dark mb-4">{t.limitTitle}</h3>
            <ul className="space-y-3 text-sm text-brand-body">
              {t.limits.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
