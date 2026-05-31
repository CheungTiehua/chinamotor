"use client";

import { motion } from "framer-motion";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Knowledge Base",
    intro: "The knowledge base explains what should be checked, which evidence matters, and where formal certification or client-side engineering decisions are still required.",
    standards: [
      { title: "Material Risk Review", desc: "Checks focus on claims that affect performance, heat, efficiency, and service life, including winding materials, insulation, bearings, and steel laminations." },
      { title: "Supplier Capability Review", desc: "The supplier's process, equipment, testing setup, and documentation are compared with the category and application requirements." },
      { title: "Sample-to-Production Control", desc: "The framework defines what must remain consistent when moving from approved sample to pilot order or mass production." },
      { title: "Document Claim Review", desc: "Certification and test claims are treated as sourcing evidence, while formal certification remains the responsibility of qualified certification bodies." },
      { title: "Pre-Shipment Evidence", desc: "The review focuses on evidence that can still inform a purchasing decision before the shipment leaves China." },
      { title: "Scope Boundaries", desc: "The framework is not an official certification, insurance product, or guarantee of outcome." },
    ],
  },
  zh: {
    title: "知识库",
    intro: "知识库解释应该检查什么、哪些证据重要，以及哪些地方仍然需要正式认证或客户侧工程决策。",
    standards: [
      { title: "材料风险审查", desc: "检查重点是会影响性能、发热、效率和寿命的声明，包括绕组材料、绝缘、轴承和矽钢片。" },
      { title: "供应商能力审查", desc: "将供应商的流程、设备、测试设置和文件与品类和应用要求进行比较。" },
      { title: "样品到量产控制", desc: "该框架定义从批准样品进入试订单或批量生产时必须保持一致的内容。" },
      { title: "文件声明审查", desc: "认证和测试声明被视为采购证据，而正式认证仍由合格认证机构负责。" },
      { title: "出货前证据", desc: "审查重点是在货物离开中国前仍能支持采购决策的证据。" },
      { title: "范围边界", desc: "该框架不是官方认证、保险产品或结果担保。" },
    ],
  },
};

const icon = "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z";

export default function StandardsSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="standards" className="bg-brand-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-white border-brand-accent mb-4">{t.title}</h2>
          <p className="text-body text-gray-400 mb-16 max-w-2xl">{t.intro}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.standards.map((item) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-brand-accent/20 flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A438A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
