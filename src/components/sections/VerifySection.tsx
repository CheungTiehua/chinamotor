"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useT } from "@/lib/i18n/LanguageContext";
import { suppliers } from "@/lib/data/suppliers";
import { VerifyResult } from "@/lib/types";

export default function VerifySection() {
  const { t } = useT();
  const [certId, setCertId] = useState("");
  const [result, setResult] = useState<VerifyResult>({ status: "idle" });
  const [loading, setLoading] = useState(false);

  const handleVerify = () => {
    const trimmed = certId.trim();
    if (!trimmed) return;

    setLoading(true);
    setResult({ status: "idle" });

    setTimeout(() => {
      const query = trimmed.toLowerCase();
      const found = suppliers.find(
        (s) =>
          s.cert_id.toLowerCase() === query ||
          s.legal_name.toLowerCase().includes(query)
      );

      if (!found) {
        setResult({ status: "fraud", input: trimmed });
      } else if (found.cert_status === "active") {
        setResult({ status: "active", supplier: found });
      } else {
        setResult({ status: found.cert_status, supplier: found });
      }
      setLoading(false);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleVerify();
  };

  return (
    <section id="verify" className="bg-white py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-h2 text-brand-dark mb-4">{t("verify.title")}</h2>
          <p className="text-body mb-10">
            {t("verify.intro")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-3"
        >
          <div className="flex-1">
            <label htmlFor="cert-search" className="sr-only">
              {t("verify.placeholder")}
            </label>
            <input
              id="cert-search"
              type="text"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t("verify.placeholder")}
              className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
            />
          </div>
          <button
            onClick={handleVerify}
            disabled={loading}
            className="bg-brand-accent text-white font-semibold px-8 py-3 rounded-lg hover:bg-brand-accent/90 transition-colors text-sm disabled:opacity-50 shrink-0"
          >
            {loading ? t("verify.verifying") : t("verify.btn")}
          </button>
        </motion.div>

        <AnimatePresence mode="wait">
          {result.status === "idle" && !loading && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10 text-center py-12 bg-brand-light rounded-xl"
            >
              <p className="text-gray-400 text-sm">{t("verify.idle")}</p>
            </motion.div>
          )}

          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10 text-center py-12"
            >
              <div className="inline-block w-8 h-8 border-4 border-brand-accent border-t-transparent rounded-full animate-spin" />
            </motion.div>
          )}

          {result.status === "active" && (
            <motion.div
              key="active"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-10 bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full uppercase">
                  {t("verify.active.badge")}
                </span>
              </div>
              <p className="text-sm text-brand-body mb-1">
                <strong>{t("verify.certId")}:</strong> {result.supplier.cert_id}
              </p>
              <p className="text-sm text-brand-body mb-1">
                <strong>{t("verify.company")}:</strong> {result.supplier.legal_name}
              </p>
              <p className="text-sm text-brand-body mb-1">
                <strong>{t("verify.scope")}:</strong> {result.supplier.authorized_spec}
              </p>
              <p className="text-sm text-brand-body mb-1">
                <strong>{t("verify.lastInspect")}:</strong> {result.supplier.last_inspect_date}
              </p>
              <p className="text-sm text-brand-body flex items-center gap-1">
                <strong>{t("verify.eval")}:</strong>
                <span className="text-yellow-500 text-lg" role="img" aria-label={`${result.supplier.rating} out of 5 stars`}>
                  {"★".repeat(Math.floor(result.supplier.rating))}
                  {"☆".repeat(5 - Math.floor(result.supplier.rating))}
                </span>
                <span className="font-semibold text-brand-dark">
                  {result.supplier.rating} / 5.0
                </span>
                <span className="text-xs text-gray-500">({t("verify.rawVerified")})</span>
              </p>
            </motion.div>
          )}

          {(result.status === "suspended" || result.status === "expired") && (
            <motion.div
              key="suspended"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-10 bg-white rounded-xl p-8 shadow-lg border-l-4 border-yellow-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full uppercase">
                  {result.status === "suspended" ? t("verify.suspended.badge") : t("verify.expired.badge")}
                </span>
              </div>
              <p className="text-sm text-brand-body mb-1">
                <strong>{t("verify.certId")}:</strong> {result.supplier.cert_id}
              </p>
              <p className="text-sm text-brand-body mb-1">
                <strong>{t("verify.company")}:</strong> {result.supplier.legal_name}
              </p>
              {result.supplier.suspension_reason && (
                <p className="text-sm text-brand-alert mb-3">
                  <strong>{t("verify.reason")}:</strong> {result.supplier.suspension_reason}
                </p>
              )}
              <p className="text-sm text-brand-alert font-medium" role="alert">
                {t("verify.warning")}
              </p>
            </motion.div>
          )}

          {result.status === "fraud" && (
            <motion.div
              key="fraud"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-10 bg-white rounded-xl p-8 shadow-lg border-l-4 border-brand-alert"
              role="alert"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-full uppercase">
                  {t("verify.fraud.badge")}
                </span>
              </div>
              <p className="text-sm text-brand-body mb-3">
                {t("verify.fraud.status")}
              </p>
              <p className="text-sm text-brand-body">
                {t("verify.fraud.action")}{" "}
                <a href="mailto:tracking@chinamotor.org" className="text-brand-accent underline font-medium">
                  tracking@chinamotor.org
                </a>{" "}
                {t("verify.fraud.report")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
