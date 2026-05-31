"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Locale = "en" | "zh";

const copy = {
  en: {
    title: "Request a Sourcing Assessment",
    intro: "Tell us what motor category you are sourcing, where you are in the buying process, and what risk you need help understanding or controlling.",
    button: "Start Assessment Request",
    note: "Include category, application, target market, expected volume, current supplier stage, and the main risk you want reviewed.",
    href: "/request-assessment",
  },
  zh: {
    title: "请求采购审查",
    intro: "请说明你正在采购的电机品类、当前采购阶段，以及你需要理解或控制的风险。",
    button: "开始评估请求",
    note: "请包含品类、应用、目标市场、预计数量、当前供应商阶段，以及你希望审查的主要风险。",
    href: "/zh/request-assessment",
  },
};

export default function ContactSection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section id="contact" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-6 inline-block text-left">{t.title}</h2>
          <p className="text-body mb-12 max-w-xl mx-auto">{t.intro}</p>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Link href={t.href} className="inline-flex items-center gap-3 bg-brand-accent text-white font-semibold px-10 py-4 rounded-lg hover:bg-brand-accent/90 transition-colors text-base">
              {t.button}
            </Link>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="mt-6 text-sm text-gray-500">
            {t.note}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
