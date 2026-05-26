"use client";

import { motion } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";

export default function ContactSection() {
  const { t } = useT();

  return (
    <section id="contact" className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-6 inline-block text-left">
            {t("contact.title")}
          </h2>
          <p className="text-body mb-12 max-w-xl mx-auto">
            {t("contact.intro")}
          </p>

          <motion.a
            href="mailto:contact@chinamotor.org"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-3 bg-brand-accent text-white font-semibold px-10 py-4 rounded-lg hover:bg-brand-accent/90 transition-colors text-base"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            {t("contact.email")}: contact@chinamotor.org
          </motion.a>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 text-sm text-gray-500"
          >
            {t("contact.phone")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
