"use client";

import { useT } from "@/lib/i18n/LanguageContext";

export default function Footer() {
  const { t } = useT();

  return (
    <footer className="bg-brand-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">{t("footer.about.title")}</h3>
          <p className="text-sm leading-relaxed text-gray-300">
            {t("footer.about.desc")}
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">{t("footer.links.title")}</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-brand-accent transition-colors">{t("footer.links.privacy")}</a></li>
            <li><a href="#" className="hover:text-brand-accent transition-colors">{t("footer.links.terms")}</a></li>
            <li><a href="/files/sla-framework-draft.pdf" className="hover:text-brand-accent transition-colors">{t("footer.links.sla")}</a></li>
            <li><a href="mailto:fraud-alert@chinamotor.org" className="hover:text-brand-accent transition-colors">{t("footer.links.report")}</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">{t("footer.contact.title")}</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="mailto:contact@chinamotor.org" className="hover:text-brand-accent transition-colors">contact@chinamotor.org</a></li>
            <li><a href="mailto:fraud-alert@chinamotor.org" className="hover:text-brand-accent transition-colors">fraud-alert@chinamotor.org</a></li>
            <li className="pt-2 text-xs text-gray-400">
              {t("footer.contact.location")}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-xs text-gray-500">
          {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
