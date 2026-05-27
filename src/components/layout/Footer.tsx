"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">chinamotor.org</h3>
          <p className="text-sm leading-relaxed text-gray-300">
            Procurement knowledge base and verification service for selected China motor categories. We are not a supplier directory, factory marketplace, or official certification body.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/sourcing-risks" className="hover:text-brand-accent transition-colors">Sourcing Risks</Link></li>
            <li><Link href="/categories" className="hover:text-brand-accent transition-colors">Motor Categories</Link></li>
            <li><Link href="/verification-framework" className="hover:text-brand-accent transition-colors">Verification Framework</Link></li>
            <li><Link href="/knowledge-base" className="hover:text-brand-accent transition-colors">Knowledge Base</Link></li>
            <li><Link href="/request-assessment" className="hover:text-brand-accent transition-colors">Request Assessment</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="mailto:contact@chinamotor.org" className="hover:text-brand-accent transition-colors">contact@chinamotor.org</a></li>
            <li className="pt-2 text-xs text-gray-400">For sourcing assessment and verification requests</li>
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
