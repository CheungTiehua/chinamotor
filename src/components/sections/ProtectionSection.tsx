"use client";

import { motion } from "framer-motion";
import ProtectionIllustration from "@/components/svg/ProtectionIllustration";

const controls = [
  {
    title: "Requirement Review",
    subtitle: "Before supplier search",
    description:
      "We help buyers turn application needs, duty cycles, environment, efficiency targets, and documentation requirements into a sourcing brief that factories can actually be measured against.",
  },
  {
    title: "Supplier & Sample Verification",
    subtitle: "Before deposit and mass production",
    description:
      "We review supplier capability, quotation assumptions, critical documents, sample performance, and the risks that usually remain invisible in platform-based sourcing.",
  },
  {
    title: "Production & Pre-Shipment Control",
    subtitle: "Before avoidable risks leave the factory",
    description:
      "We focus on sample-to-production consistency, material substitution risk, inspection checkpoints, and pre-shipment evidence so buyers can make decisions before goods are already on the water.",
  },
];

export default function ProtectionSection() {
  return (
    <section id="protection" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-4">What We Help Buyers Control</h2>
          <p className="text-body max-w-3xl mb-16">
            We do not promise zero risk. We reduce avoidable sourcing risks by moving verification earlier in the buying process.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex justify-center">
            <ProtectionIllustration />
          </motion.div>

          <div className="space-y-6">
            {controls.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.2 }} className="bg-white rounded-xl p-6 shadow-md border-l-4 border-brand-accent hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-8 rounded-full bg-brand-accent text-white flex items-center justify-center text-sm font-bold">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-brand-dark">{item.title}</h3>
                    <p className="text-xs text-brand-accent font-medium">{item.subtitle}</p>
                  </div>
                </div>
                <p className="text-body leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
