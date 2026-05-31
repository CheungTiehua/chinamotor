"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Common Sourcing Scenarios",
    intro: "We do not publish supplier names, factory rankings, or client identities. Instead, we explain repeatable risk patterns that overseas buyers should control before committing to production.",
    scenarios: [
      { title: "Approved sample, unstable batch", desc: "A buyer receives a good sample, but production changes materials, bearings, or test discipline after the first purchase commitment." },
      { title: "Low quote, unclear assumptions", desc: "The lowest offer looks attractive until insulation class, efficiency target, duty cycle, testing method, or component brands are reviewed in detail." },
      { title: "Documents without sourcing control", desc: "Certificates and test reports may exist, but the buyer still needs to know whether the exact product, batch, and application are covered." },
    ],
    ruleTitle: "Public Positioning Rules",
    principles: ["No supplier directory", "No public factory rankings", "No named customer stories", "No official certification claims", "No zero-risk promises", "Buyer-side evidence before commitment"],
  },
  zh: {
    title: "常见采购场景",
    intro: "我们不公布供应商名称、工厂排名或客户身份。相反，我们解释海外买方在承诺生产前应控制的可重复风险模式。",
    scenarios: [
      { title: "样品已批准，批次不稳定", desc: "买方收到合格样品，但第一次采购承诺后，生产改变了材料、轴承或测试纪律。" },
      { title: "低报价，假设不清", desc: "最低报价看起来很有吸引力，直到绝缘等级、效率目标、工作制、测试方法或零部件品牌被详细审查。" },
      { title: "有文件，但缺少采购控制", desc: "证书和测试报告可能存在，但买方仍需要知道准确产品、批次和应用是否被覆盖。" },
    ],
    ruleTitle: "公开定位规则",
    principles: ["不做供应商目录", "不做公开工厂排名", "不发布具名客户故事", "不声称官方认证", "不承诺零风险", "承诺前的买方侧证据"],
  },
};

export default function CasesSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="cases" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="section-h2 text-brand-dark mb-3">{t.title}</h2>
          <p className="text-body text-gray-500 mb-8 max-w-3xl">{t.intro}</p>

          <div className="grid md:grid-cols-3 gap-6">
            {t.scenarios.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center font-bold text-lg mb-4">{i + 1}</div>
                <h3 className="font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-body leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-8">{t.ruleTitle}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {t.principles.map((item) => (
              <div key={item} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-sm font-medium text-brand-dark">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
