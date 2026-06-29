"use client";

import { useState } from "react";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section className="bg-moss py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block bg-moss-dark/40 text-cream text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
          Stay in the loop
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream leading-snug mb-4">
          Thoughtful notes on thinking,<br className="hidden sm:block" /> writing & creativity.
        </h2>
        <p className="text-cream/80 text-base sm:text-lg mb-8 max-w-md mx-auto">
          Join 12,000+ readers. No spam — just occasional insight, delivered to your inbox.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2 bg-parchment text-bark font-semibold px-6 py-3 rounded-full text-base">
            <span>🌿</span> You&apos;re on the list — welcome aboard!
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-72 px-5 py-3 rounded-full bg-cream text-bark placeholder:text-stone-light text-base focus:outline-none focus:ring-2 focus:ring-parchment-dark"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-bark text-cream font-semibold px-7 py-3 rounded-full hover:bg-bark/80 transition-colors text-base whitespace-nowrap"
            >
              Subscribe free
            </button>
          </form>
        )}

        <p className="mt-5 text-cream/50 text-xs">Unsubscribe anytime. We respect your inbox.</p>
      </div>
    </section>
  );
}
