"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldBadge } from "@/components/svg/ShieldBadge";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Motor sourcing from China, reviewed before purchase.",
    subtitle: "A procurement knowledge base and verification service for selected motor categories.",
    description:
      "We help overseas companies review supplier information, sample consistency, production evidence, and shipment-stage risk before major purchasing decisions are made.",
    assessment: "Request a Sourcing Assessment",
    knowledge: "Explore the Knowledge Base",
    badges: ["Supplier information review", "Selected motor categories", "Verification framework"],
    assessmentHref: "/request-assessment",
    knowledgeHref: "/knowledge-base",
  },
  zh: {
    title: "从中国采购电机，在购买前先完成审查。",
    subtitle: "面向选定电机品类的采购知识库与审查服务。",
    description:
      "我们帮助海外公司在重大采购决策前审查供应商信息、样品一致性、生产证据和出货阶段风险。",
    assessment: "请求采购审查",
    knowledge: "浏览知识库",
    badges: ["供应商信息审查", "选定电机品类", "审查框架"],
    assessmentHref: "/zh/request-assessment",
    knowledgeHref: "/zh/knowledge-base",
  },
};

export default function HeroSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="home" className="min-h-screen bg-brand-dark flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-h1 text-white mb-4">{t.title}</h1>
          <p className="text-brand-accent font-medium text-lg mb-6">{t.subtitle}</p>
          <p className="text-gray-300 text-base mb-10 leading-relaxed max-w-xl">{t.description}</p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link href={t.assessmentHref} className="bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm text-center">{t.assessment}</Link>
            <Link href={t.knowledgeHref} className="border-2 border-brand-accent text-brand-accent font-semibold px-8 py-3.5 rounded-lg hover:bg-brand-accent hover:text-white transition-colors text-sm text-center">{t.knowledge}</Link>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            {t.badges.map((badge) => (
              <span key={badge} className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A438A" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{badge}</span>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex justify-center">
          <ShieldBadge className="w-64 h-64 lg:w-80 lg:h-80" />
        </motion.div>
      </div>
    </section>
  );
}
