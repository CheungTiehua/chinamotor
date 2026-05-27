"use client";

import { motion } from "framer-motion";

const standards = [
  {
    title: "Material Risk Review",
    desc: "Checks focus on claims that affect performance, heat, efficiency, and service life, including winding materials, insulation, bearings, and steel laminations.",
  },
  {
    title: "Supplier Capability Review",
    desc: "We review whether the supplier's process, equipment, testing setup, and documentation match the buyer's category and application requirements.",
  },
  {
    title: "Sample-to-Production Control",
    desc: "The framework defines what must remain consistent when moving from approved sample to pilot order or mass production.",
  },
  {
    title: "Document Claim Review",
    desc: "Certification and test claims are reviewed as sourcing evidence, while formal certification remains the responsibility of qualified certification bodies.",
  },
  {
    title: "Pre-Shipment Evidence",
    desc: "Inspection logic focuses on evidence that can still change a buyer's decision before the shipment leaves China.",
  },
  {
    title: "Scope Boundaries",
    desc: "Chinamotor Verified is a buyer-side verification framework. It is not an official certification, insurance product, or zero-risk guarantee.",
  },
];

const icon = "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z";

export default function StandardsSection() {
  return (
    <section id="standards" className="bg-brand-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-white border-brand-accent mb-4">Buyer Knowledge Base</h2>
          <p className="text-body text-gray-400 mb-16 max-w-2xl">
            The knowledge base is built for overseas buyers, not supplier promotion. It explains what should be checked, what can be controlled, and where formal certification or client-side decisions are still required.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((item) => (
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
