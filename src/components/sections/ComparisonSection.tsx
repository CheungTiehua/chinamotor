"use client";

import { motion } from "framer-motion";

const marketplaceItems = [
  "Supplier lists without buyer-side accountability",
  "Factory claims that still require independent verification",
  "Quote comparisons that hide material, process, or testing assumptions",
  "Limited visibility between sample approval and batch shipment",
];

const buyerSideItems = [
  "Requirement review before supplier shortlisting",
  "Supplier claims checked against documents, samples, and production reality",
  "Category-specific risk checkpoints before deposit and mass production",
  "Pre-shipment evidence reviewed before avoidable risks leave the factory",
];

export default function ComparisonSection() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-12 text-center">Marketplace Sourcing vs Buyer-Side Control</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-brand-light rounded-xl p-8 border-l-4 border-gray-300">
            <h3 className="text-lg font-bold text-gray-500 mb-6">Supplier Discovery Alone</h3>
            <ul className="space-y-4">
              {marketplaceItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-gray-400 mt-0.5 shrink-0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg></span>
                  <span className="text-body text-gray-500">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-brand-accent/5 rounded-xl p-8 border-l-4 border-brand-accent">
            <h3 className="text-lg font-bold text-brand-accent mb-6">With Chinamotor</h3>
            <ul className="space-y-4">
              {buyerSideItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-brand-accent mt-0.5 shrink-0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7" /></svg></span>
                  <span className="text-body text-brand-dark">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
