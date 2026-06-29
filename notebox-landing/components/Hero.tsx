export default function Hero() {
  return (
    <>
      {/* Panel 1 — Main hero */}
      <section className="bg-cream pt-20 pb-16 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-parchment text-bark text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
            ✨ Now with AI-assisted organization
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-bark leading-tight mb-6">
            Where Your Thoughts<br className="hidden sm:block" /> Take Root.
          </h1>
          <p className="text-stone text-lg sm:text-xl max-w-xl mx-auto mb-10">
            Notebox gives your ideas a quiet, beautiful home. Write freely, organize effortlessly, and grow your knowledge — one note at a time.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#pricing"
              className="bg-moss text-cream font-semibold px-7 py-3 rounded-full hover:bg-moss-dark transition-colors text-base"
            >
              Start for free
            </a>
            <a
              href="#features"
              className="bg-parchment text-bark font-semibold px-7 py-3 rounded-full hover:bg-parchment-dark transition-colors text-base border border-parchment-dark"
            >
              See how it works
            </a>
          </div>

          {/* Mock note card */}
          <div className="mt-14 mx-auto max-w-lg bg-parchment rounded-2xl shadow-md p-6 text-left border border-parchment-dark">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">🍂</span>
              <span className="font-serif font-semibold text-bark text-base">Morning Reflections</span>
              <span className="ml-auto text-xs text-stone-light">Today, 7:42 am</span>
            </div>
            <p className="text-stone text-sm leading-relaxed">
              The best ideas come when the mind is still. This morning I mapped out the entire product roadmap over a single cup of tea...
            </p>
            <div className="flex gap-2 mt-4">
              <span className="bg-moss/15 text-moss-dark text-xs px-2 py-0.5 rounded-full font-medium">#ideas</span>
              <span className="bg-moss/15 text-moss-dark text-xs px-2 py-0.5 rounded-full font-medium">#morning</span>
              <span className="bg-moss/15 text-moss-dark text-xs px-2 py-0.5 rounded-full font-medium">#roadmap</span>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 2 — Sub-hero strip */}
      <section className="bg-parchment py-14 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <p className="text-moss font-semibold text-sm uppercase tracking-widest mb-3">A better way to think</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-bark mb-4 leading-snug">
              Capture, Organize,<br /> Flourish.
            </h2>
            <p className="text-stone text-base max-w-md">
              Whether you&apos;re jotting down a shower thought or building a second brain, Notebox grows with you. No clutter, no noise — just you and your words.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4 w-full max-w-sm">
            {[
              { icon: "📝", label: "10k+ notes created daily" },
              { icon: "🌲", label: "Loved by 40k+ writers" },
              { icon: "⚡", label: "Syncs in under 200ms" },
              { icon: "🔒", label: "End-to-end encrypted" },
            ].map(({ icon, label }) => (
              <div key={label} className="bg-cream rounded-xl p-4 flex flex-col items-center text-center gap-1 border border-parchment-dark">
                <span className="text-2xl">{icon}</span>
                <span className="text-xs font-medium text-stone leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
