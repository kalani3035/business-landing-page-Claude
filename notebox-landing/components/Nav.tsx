"use client";

import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-parchment-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="#" className="flex items-center gap-2">
          <span className="text-2xl">🌿</span>
          <span className="font-serif text-xl font-bold text-bark">Notebox</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone">
          <a href="#features" className="hover:text-bark transition-colors">Features</a>
          <a href="#pricing" className="hover:text-bark transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-bark transition-colors">FAQ</a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#pricing" className="text-sm font-medium text-stone hover:text-bark transition-colors">
            Log in
          </a>
          <a
            href="#pricing"
            className="bg-moss text-cream text-sm font-semibold px-4 py-2 rounded-full hover:bg-moss-dark transition-colors"
          >
            Get started free
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-stone hover:text-bark"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-parchment-dark bg-cream px-4 py-4 flex flex-col gap-4">
          <a href="#features" className="text-sm font-medium text-stone hover:text-bark" onClick={() => setOpen(false)}>Features</a>
          <a href="#pricing" className="text-sm font-medium text-stone hover:text-bark" onClick={() => setOpen(false)}>Pricing</a>
          <a href="#faq" className="text-sm font-medium text-stone hover:text-bark" onClick={() => setOpen(false)}>FAQ</a>
          <a
            href="#pricing"
            className="bg-moss text-cream text-sm font-semibold px-4 py-2 rounded-full text-center hover:bg-moss-dark transition-colors"
            onClick={() => setOpen(false)}
          >
            Get started free
          </a>
        </div>
      )}
    </header>
  );
}
