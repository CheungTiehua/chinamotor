"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Locale = "en" | "zh";

const copy = {
  en: {
    description:
      "Procurement knowledge base and verification service for selected China motor categories. We are not a supplier directory, factory marketplace, or official certification body.",
    quickLinks: "Quick Links",
    links: [
      { href: "/sourcing-risks", label: "Sourcing Risks" },
      { href: "/categories", label: "Motor Categories" },
      { href: "/verification-framework", label: "Verification Framework" },
      { href: "/knowledge-base", label: "Knowledge Base" },
      { href: "/request-assessment", label: "Request Assessment" },
    ],
    contact: "Contact",
    note: "For sourcing assessment and verification requests",
  },
  zh: {
    description:
      "面向选定中国电机品类的采购知识库与审查服务。本中文站仅作内部脚手架和审批展示，不作为公开中文前台。",
    quickLinks: "快速入口",
    links: [
      { href: "/sourcing-risks", label: "采购风险" },
      { href: "/categories", label: "电机品类" },
      { href: "/verification-framework", label: "审查框架" },
      { href: "/knowledge-base", label: "知识库" },
      { href: "/request-assessment", label: "评估入口" },
    ],
    contact: "联系",
    note: "用于采购评估和审查需求沟通",
  },
};

function resolveHref(href: string, locale: Locale, isZhHost: boolean) {
  if (locale !== "zh") return href;
  return isZhHost ? href : `/zh${href}`;
}

export default function Footer({ locale: forcedLocale }: { locale?: Locale }) {
  const pathname = usePathname();
  const [host, setHost] = useState("");

  useEffect(() => {
    setHost(window.location.hostname);
  }, []);

  const isZhHost = host.startsWith("zh.chinamotor.org");
  const isZhPath = pathname.startsWith("/zh");
  const locale: Locale = forcedLocale || isZhHost || isZhPath ? "zh" : "en";
  const t = copy[locale];

  return (
    <footer className="bg-brand-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">chinamotor.org</h3>
          <p className="text-sm leading-relaxed text-gray-300">{t.description}</p>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">{t.quickLinks}</h3>
          <ul className="space-y-2 text-sm">
            {t.links.map((item) => (
              <li key={item.href}><Link href={resolveHref(item.href, locale, isZhHost)} className="hover:text-brand-accent transition-colors">{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">{t.contact}</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="mailto:contact@chinamotor.org" className="hover:text-brand-accent transition-colors">contact@chinamotor.org</a></li>
            <li className="pt-2 text-xs text-gray-400">{t.note}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-xs text-gray-500">
          © 2026 chinamotor.org. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
