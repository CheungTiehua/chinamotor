"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldBadge } from "@/components/svg/ShieldBadge";

const NAV_ITEMS = [
  { href: "/sourcing-risks", label: "Risks" },
  { href: "/categories", label: "Categories" },
  { href: "/verification-framework", label: "Framework" },
  { href: "/knowledge-base", label: "Knowledge" },
  { href: "/request-assessment", label: "Assessment" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-brand-dark/95 backdrop-blur-sm shadow-lg" : "bg-brand-dark"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg tracking-tight hover:opacity-80 transition-opacity" onClick={() => setMobileOpen(false)}>
          <ShieldBadge className="w-8 h-8" />
          <span>chinamotor.org</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 rounded-md text-sm font-medium transition-colors text-gray-300 hover:text-white hover:bg-white/10">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button className="text-white p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-brand-dark border-t border-white/10">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="block w-full text-left px-6 py-3 text-sm font-medium transition-colors text-gray-300 hover:text-white hover:bg-white/5">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
