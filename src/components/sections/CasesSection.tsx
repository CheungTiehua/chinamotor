"use client";

import { motion } from "framer-motion";

const scenarios = [
  {
    title: "Approved sample, unstable batch",
    desc: "A buyer receives a good sample, but production changes materials, bearings, or test discipline after the first purchase commitment.",
  },
  {
    title: "Low quote, unclear assumptions",
    desc: "The lowest offer looks attractive until insulation class, efficiency target, duty cycle, testing method, or component brands are reviewed in detail.",
  },
  {
    title: "Documents without sourcing control",
    desc: "Certificates and test reports may exist, but the buyer still needs to know whether the exact product, batch, and application are covered.",
  },
];

const principles = [
  "No supplier directory",
  "No public factory rankings",
  "No named customer stories",
  "No official certification claims",
  "No zero-risk promises",
  "Buyer-side evidence before commitment",
];

export default function CasesSection() {
  return (
    <section id="cases" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="section-h2 text-brand-dark mb-3">Common Sourcing Scenarios</h2>
          <p className="text-body text-gray-500 mb-8 max-w-3xl">
            We do not publish supplier names, factory rankings, or client identities. Instead, we explain repeatable risk patterns that overseas buyers should control before committing to production.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="bg-white rounded-xl p-6 shadow-md">
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center font-bold text-lg mb-4">{i + 1}</div>
                <h3 className="font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-body leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-8">Public Positioning Rules</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {principles.map((item) => (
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
