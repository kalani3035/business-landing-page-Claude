"use client";

import { useState } from "react";

const items = [
  {
    q: "Is Notebox really free to start?",
    a: "Yes — the Seedling plan is free forever with no credit card required. You get up to 100 notes, rich text editing, and access to all our apps. Upgrade only when you need more.",
  },
  {
    q: "Can I use Notebox without an internet connection?",
    a: "Absolutely. Notebox is built offline-first. Your notes are stored locally and sync automatically whenever you're back online. You'll never lose a thought due to spotty Wi-Fi.",
  },
  {
    q: "How does the 14-day trial work?",
    a: "When you sign up for Grove or Forest, you get full access for 14 days — no charge. If you decide it's not for you, just cancel before the trial ends and you won't be billed.",
  },
  {
    q: "Is my data private and secure?",
    a: "Your privacy matters deeply to us. All notes are end-to-end encrypted in transit and at rest. We never read your notes, sell your data, or use it to train AI models.",
  },
  {
    q: "Can I export my notes if I want to leave?",
    a: "Always. You can export all your notes as Markdown, plain text, or PDF at any time — on any plan. Your data is yours, and we make it easy to take it with you.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-parchment py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-moss font-semibold text-sm uppercase tracking-widest mb-2">Got questions?</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-bark">We have answers.</h2>
        </div>

        <div className="space-y-3">
          {items.map(({ q, a }, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="bg-cream rounded-2xl border border-parchment-dark overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left text-bark font-medium text-sm sm:text-base hover:text-moss transition-colors"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{q}</span>
                  <span
                    className={`ml-4 flex-shrink-0 text-moss transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-stone text-sm leading-relaxed">{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
