"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-h2 text-brand-dark mb-8 inline-block text-left">About chinamotor.org</h2>
          <div className="space-y-5 text-body leading-relaxed max-w-3xl">
            <p>
              chinamotor.org studies sourcing risk in selected motor categories and provides a structured way to review supplier information, technical claims, samples, production evidence, and shipment-stage checkpoints.
            </p>
            <p>
              The site is not designed as a supplier directory or promotional catalog. Its purpose is to make the purchasing process clearer before deposits, production release, or shipment decisions are made.
            </p>
            <p>
              Chinamotor Verified is developed as a review framework. It does not replace formal certification, destination-market compliance review, or engineering validation by the purchaser.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
