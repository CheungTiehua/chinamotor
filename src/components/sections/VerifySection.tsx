"use client";

import { motion } from "framer-motion";

const checks = [
  "Supplier capability review",
  "Document and certification-claim review",
  "Sample performance and consistency checkpoints",
  "Production-stage review points",
  "Pre-shipment evidence review",
  "Defined limits: not a substitute for formal certification",
];

export default function VerifySection() {
  return (
    <section id="verify" className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-4">Verification Framework</h2>
          <p className="text-body mb-10 max-w-3xl">
            Chinamotor Verified is a structured review framework for supplier capability, technical claims, documents, samples, and production-stage evidence. It is not a public supplier directory and does not replace CE, UL, IEC, ISO, or other formal certifications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-xl border border-gray-200 bg-brand-light p-8">
            <h3 className="font-bold text-xl text-brand-dark mb-4">Review Scope</h3>
            <ul className="space-y-3 text-sm text-brand-body">
              {checks.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-xl border border-gray-200 bg-white p-8 shadow-md">
            <h3 className="font-bold text-xl text-brand-dark mb-4">Scope Limits</h3>
            <ul className="space-y-3 text-sm text-brand-body">
              <li>• No supplier ranking or advertising.</li>
              <li>• No public company verification on this page.</li>
              <li>• No claim of official certification authority.</li>
              <li>• No replacement for destination-market compliance review.</li>
              <li>• No guarantee of outcome.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
