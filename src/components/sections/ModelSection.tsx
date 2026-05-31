"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Service Model",
    intro: "The service is structured around defined scope, evidence review, production-stage checkpoints, and clear responsibility boundaries. It is not a supplier listing service or a factory promotion channel.",
    definedTitle: "Defined Engagement",
    definedText: "Service fees and responsibilities are agreed in advance based on scope, category complexity, order stage, and the level of review required.",
    bullets: ["No public supplier advertising model", "No factory ranking marketplace", "No undisclosed supplier promotion inside the agreed scope"],
    issueTitle: "Issue Response Framework",
    issueText: "For selected engagements, issue-response rules can be defined before production starts. This is a commercial service framework, not an insurance product or a guarantee of outcome.",
    issueNote: "Exact responsibilities depend on the agreed scope, product category, inspection plan, and contract structure.",
    howTitle: "How the Service Works",
    steps: [
      { label: "Requirement", sub: "Category, application, risk concern" },
      { label: "Review", sub: "Claims, samples, documents, process" },
      { label: "Decision", sub: "Evidence before commitment" },
    ],
  },
  zh: {
    title: "服务模式",
    intro: "服务围绕已定义的范围、证据审查、生产阶段检查点和清晰责任边界展开。它不是供应商列表服务，也不是工厂推广渠道。",
    definedTitle: "明确的服务约定",
    definedText: "服务费用和责任会根据范围、品类复杂度、订单阶段和所需审查层级提前约定。",
    bullets: ["不做公开供应商广告模式", "不做工厂排名平台", "不在约定范围内做未披露的供应商推广"],
    issueTitle: "问题响应框架",
    issueText: "对于选定服务，可以在生产开始前定义问题响应规则。这是商业服务框架，不是保险产品，也不保证结果。",
    issueNote: "具体责任取决于约定范围、产品品类、检验计划和合同结构。",
    howTitle: "服务如何运作",
    steps: [
      { label: "需求", sub: "品类、应用、风险关注点" },
      { label: "审查", sub: "声明、样品、文件、流程" },
      { label: "决策", sub: "承诺前的证据" },
    ],
  },
};

export default function ModelSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="model" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-6">{t.title}</h2>
          <p className="text-body mb-12 max-w-3xl">{t.intro}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="font-bold text-xl text-brand-dark mb-4">{t.definedTitle}</h3>
            <p className="text-sm text-brand-body leading-relaxed mb-4">{t.definedText}</p>
            <ul className="space-y-2 text-sm text-brand-body">
              {t.bullets.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="font-bold text-xl text-brand-dark mb-4">{t.issueTitle}</h3>
            <p className="text-sm text-brand-body leading-relaxed mb-4">{t.issueText}</p>
            <p className="text-xs text-gray-500 leading-relaxed">{t.issueNote}</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="mt-16 bg-white rounded-xl p-8 shadow-md">
          <h3 className="font-bold text-lg text-brand-dark mb-8 text-center">{t.howTitle}</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {t.steps.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="bg-brand-dark text-white rounded-xl px-6 py-4 text-center min-w-44">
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
