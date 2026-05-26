"use client";

import { useState, useEffect, useCallback } from "react";
import { useT } from "@/lib/i18n/LanguageContext";
import { ShieldBadge } from "@/components/svg/ShieldBadge";

const NAV_ITEMS = [
  { id: "home", key: "nav.home" },
  { id: "protection", key: "nav.protection" },
  { id: "model", key: "nav.model" },
  { id: "verify", key: "nav.verify" },
  { id: "standards", key: "nav.standards" },
  { id: "experts", key: "nav.experts" },
  { id: "about", key: "nav.about" },
  { id: "contact", key: "nav.contact" },
];

export default function Navbar() {
  const { t, lang, toggleLang } = useT();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
    const scrollPos = window.scrollY + 100;

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      if (section && section.offsetTop <= scrollPos) {
        setActiveSection(NAV_ITEMS[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/95 backdrop-blur-sm shadow-lg"
          : "bg-brand-dark"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 text-white font-bold text-lg tracking-tight hover:opacity-80 transition-opacity"
        >
          <ShieldBadge className="w-8 h-8" />
          <span>chinamotor.org</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "text-white bg-brand-accent"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {t(item.key)}
            </button>
          ))}
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="ml-2 px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-colors border border-white/20"
            aria-label={t("nav.toggleLang")}
          >
            {lang === "en" ? "中文" : "EN"}
          </button>
        </div>

        {/* Mobile: Lang Toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleLang}
            className="px-2 py-1 rounded text-xs font-medium text-gray-300 hover:text-white border border-white/20"
            aria-label={t("nav.toggleLang")}
          >
            {lang === "en" ? "中文" : "EN"}
          </button>
          <button
            className="text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={t("nav.toggleMenu")}
            aria-expanded={mobileOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-brand-dark border-t border-white/10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`block w-full text-left px-6 py-3 text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "text-white bg-brand-accent"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {t(item.key)}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
