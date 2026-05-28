"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Is chinamotor.org a supplier directory or marketplace?",
    a: "No. The site does not publish supplier lists, sell factory advertising, or rank factories. It focuses on sourcing questions, evidence review, category risks, and defined scope boundaries.",
  },
  {
    q: "Can a sourcing review remove all risk?",
    a: "No. A sourcing review can reduce avoidable uncertainty by moving supplier, sample, document, production, and shipment checks earlier. It cannot remove every commercial, technical, or compliance risk.",
  },
  {
    q: "What does Chinamotor Verified mean?",
    a: "It is a structured review framework for supplier capability, claims, samples, documents, and production-stage evidence. It does not replace CE, UL, IEC, ISO, or any formal certification body.",
  },
  {
    q: "Why not work directly with factories?",
    a: "Some buyers can work directly with factories. The challenge is knowing which claims require evidence, which assumptions should be fixed before production, and which risks should be reviewed before shipment.",
  },
  {
    q: "Which motor categories are reviewed first?",
    a: "The first focus areas are categories where sourcing risks can be described and checked with practical evidence, especially pump motors and fan / HVAC motors. Broader industrial, gear, and limited-scope BLDC categories may follow after review.",
  },
  {
    q: "Are supplier or client names published?",
    a: "No. The public site does not publish supplier lists, factory rankings, named customer stories, or specific company references. It explains methods, risk patterns, boundaries, and review logic.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-brand-light py-24">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-12 text-center">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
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
