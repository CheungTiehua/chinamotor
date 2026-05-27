"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Are you a supplier directory or marketplace?",
    a: "No. Chinamotor.org is not a supplier directory, advertising platform, or factory ranking site. We work from the buyer side and focus on selected sourcing risks, verification logic, and procurement control.",
  },
  {
    q: "Do you guarantee zero risk?",
    a: "No. No responsible sourcing partner can promise zero risk. Our role is to reduce avoidable risks by moving supplier, sample, document, and production verification earlier in the buying process.",
  },
  {
    q: "What does Chinamotor Verified mean?",
    a: "It is a buyer-side verification framework. It helps review supplier capability, claims, samples, documents, and production evidence. It does not replace CE, UL, IEC, ISO, or any formal certification body.",
  },
  {
    q: "Why not work directly with factories?",
    a: "Some buyers can and should work directly with factories. The challenge is information asymmetry: a supplier controls what it shows, while the buyer carries the cost of verifying claims across distance, language, and production stages.",
  },
  {
    q: "What motor categories do you focus on first?",
    a: "The first focus areas are selected categories where sourcing risks can be reasonably checked and controlled, especially pump motors and fan / HVAC motors. Broader industrial, gear, and limited-scope BLDC categories may follow after review.",
  },
  {
    q: "Do you name suppliers or clients publicly?",
    a: "No. The public site does not publish supplier lists, factory rankings, named customer stories, or specific company references. The site explains methods, risk patterns, boundaries, and service logic.",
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
