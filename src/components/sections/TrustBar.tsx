"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "Buyer-side", label: "not supplier advertising" },
  { value: "Selected", label: "motor categories only" },
  { value: "Verified", label: "claims before commitment" },
  { value: "English-first", label: "multilingual roadmap" },
];

export default function TrustBar() {
  return (
    <section className="bg-brand-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
