"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-6 inline-block text-left">Request a Sourcing Assessment</h2>
          <p className="text-body mb-12 max-w-xl mx-auto">
            Tell us what motor category you are sourcing, where you are in the buying process, and what risk you need help understanding or controlling.
          </p>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Link href="/request-assessment" className="inline-flex items-center gap-3 bg-brand-accent text-white font-semibold px-10 py-4 rounded-lg hover:bg-brand-accent/90 transition-colors text-base">
              Start Assessment Request
            </Link>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="mt-6 text-sm text-gray-500">
            Include category, application, target market, expected volume, current supplier stage, and the main risk you want reviewed.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
