"use client";

import { motion } from "framer-motion";

export default function ModelSection() {
  return (
    <section id="model" className="bg-brand-light py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-6">Buyer-Side Service Model</h2>
          <p className="text-body mb-12 max-w-3xl">
            We are not a supplier directory or a trading-company storefront. We work from the buyer side: define the requirement, screen the sourcing path, verify critical claims, and help control production risk before shipment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="font-bold text-xl text-brand-dark mb-4">Transparent Engagement</h3>
            <p className="text-sm text-brand-body leading-relaxed mb-4">
              Service fees are agreed in advance based on scope, category complexity, order stage, and the level of verification required.
            </p>
            <ul className="space-y-2 text-sm text-brand-body">
              <li>• No public supplier advertising model</li>
              <li>• No factory ranking marketplace</li>
              <li>• No hidden supplier promotion inside the service scope</li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="font-bold text-xl text-brand-dark mb-4">Quality Response Framework</h3>
            <p className="text-sm text-brand-body leading-relaxed mb-4">
              For selected engagements, we define issue-response rules before production starts. This is a commercial response framework, not an insurance product or a promise of zero risk.
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Exact responsibilities depend on the agreed scope, product category, inspection plan, and contract structure.
            </p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="mt-16 bg-white rounded-xl p-8 shadow-md">
          <h3 className="font-bold text-lg text-brand-dark mb-8 text-center">How the Service Works</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {[
              { label: "Overseas Buyer", sub: "Requirement & risk concern" },
              { label: "chinamotor.org", sub: "Buyer-side control partner" },
              { label: "Selected Supplier Path", sub: "Reviewed, verified, monitored" },
            ].map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="bg-brand-dark text-white rounded-xl px-6 py-4 text-center min-w-44">
                  <p className="font-bold text-sm">{step.label}</p>
                  <p className="text-xs text-gray-400 mt-1">{step.sub}</p>
                </div>
                {i < 2 && (
                  <div className="flex items-center text-brand-accent mx-2">
                    <svg width="32" height="16" viewBox="0 0 32 16" className="hidden md:block">
                      <path d="M0 8h28M22 2l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                    <span className="md:hidden text-2xl mx-4">&darr;</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
