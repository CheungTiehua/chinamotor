"use client";

import { motion } from "framer-motion";

const riskItems = [
  "Material substitution that cannot be detected from a quote sheet",
  "Insulation class claims that require document and test review",
  "Bearing or component changes between sample and batch production",
  "Nameplate data that does not match real operating performance",
];

const controlItems = [
  "Define the application requirement before supplier search",
  "Review supplier claims before deposits or tooling commitments",
  "Lock sample-to-production checkpoints before batch approval",
  "Use pre-shipment evidence to make decisions before goods leave China",
];

export default function ParadoxSection() {
  return (
    <section id="paradox" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-6">The Hidden Cost of the Lowest Motor Quote</h2>

          <div className="grid lg:grid-cols-2 gap-10 mt-10">
            <p className="text-body leading-relaxed mb-6">
              In cross-border motor sourcing, the lowest quote often hides risks that only appear after production starts: material substitution, unclear certification claims, sample-to-batch inconsistency, and limited recourse after shipment.
            </p>
            <p className="text-body leading-relaxed">
              Chinamotor.org is built for buyers who want a clearer sourcing path before they commit. We help identify what should be checked, what can be controlled, and what remains outside any responsible sourcing partner's scope.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 border-l-4 border-brand-alert shadow-md">
              <h3 className="text-lg font-bold text-brand-alert mb-3">Common Hidden Risks</h3>
              <ul className="space-y-2 text-sm text-brand-body">
                {riskItems.map((item) => (
                  <li key={item} className="flex items-start gap-2"><span className="text-brand-alert mt-1">&#10007;</span>{item}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 border-l-4 border-brand-accent shadow-md">
              <h3 className="text-lg font-bold text-brand-accent mb-3">Buyer-Side Control Points</h3>
              <ul className="space-y-2 text-sm text-brand-body">
                {controlItems.map((item) => (
                  <li key={item} className="flex items-start gap-2"><span className="text-brand-accent mt-1">&#10003;</span>{item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
