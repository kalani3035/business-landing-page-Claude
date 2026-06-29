const links = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-bark text-cream/80">
      {/* CTA strip */}
      <div className="bg-moss py-14 px-4 sm:px-6 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream mb-3">
          Your best ideas are waiting.
        </h2>
        <p className="text-cream/80 text-sm mb-7 max-w-sm mx-auto">
          Join thousands of writers, researchers, and thinkers who call Notebox home.
        </p>
        <a
          href="#pricing"
          className="inline-block bg-cream text-moss font-semibold text-sm px-7 py-3 rounded-full hover:bg-parchment transition-colors"
        >
          Start for free — no card needed
        </a>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🌿</span>
              <span className="font-serif text-lg font-bold text-cream">Notebox</span>
            </div>
            <p className="text-xs leading-relaxed max-w-xs">
              A quiet place for your best ideas. Built with care for writers who think deeply.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-cream text-xs font-bold uppercase tracking-widest mb-3">{section}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs hover:text-cream transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <span>© {new Date().getFullYear()} Notebox, Inc. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="mailto:hello@notebox.app" className="hover:text-cream/70 transition-colors">
              hello@notebox.app
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-cream/70 transition-colors">
              𝕏
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
