const tiers = [
  {
    name: "Seedling",
    price: "Free",
    period: "forever",
    description: "Perfect for getting started. No credit card needed.",
    features: [
      "Up to 100 notes",
      "Rich text editor",
      "3 notebooks",
      "Mobile & desktop apps",
      "Community support",
    ],
    cta: "Get started free",
    highlight: false,
  },
  {
    name: "Grove",
    price: "$8",
    period: "per month",
    description: "For writers and thinkers who mean business.",
    features: [
      "Unlimited notes",
      "Smart tags & search",
      "Unlimited notebooks",
      "Offline sync",
      "Daily Digest",
      "Priority support",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Forest",
    price: "$18",
    period: "per month",
    description: "For teams and power users who need it all.",
    features: [
      "Everything in Grove",
      "Team workspaces",
      "Version history (90 days)",
      "API access",
      "Custom integrations",
      "Dedicated support",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-cream py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-moss font-semibold text-sm uppercase tracking-widest mb-2">Simple pricing</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-bark mb-3">
            Grow at your own pace.
          </h2>
          <p className="text-stone text-base max-w-md mx-auto">
            Every plan includes a 14-day free trial. No surprises, no lock-in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map(({ name, price, period, description, features, cta, highlight }) => (
            <div
              key={name}
              className={`rounded-2xl p-7 flex flex-col border ${
                highlight
                  ? "bg-moss text-cream border-moss-dark shadow-lg scale-105"
                  : "bg-parchment text-bark border-parchment-dark"
              }`}
            >
              {highlight && (
                <span className="self-start bg-cream text-moss text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-4">
                  Most popular
                </span>
              )}
              <h3 className={`font-serif text-xl font-bold mb-1 ${highlight ? "text-cream" : "text-bark"}`}>
                {name}
              </h3>
              <div className="flex items-end gap-1 mb-1">
                <span className={`text-4xl font-bold font-serif ${highlight ? "text-cream" : "text-bark"}`}>
                  {price}
                </span>
                {period && (
                  <span className={`text-sm pb-1.5 ${highlight ? "text-cream/70" : "text-stone"}`}>
                    / {period}
                  </span>
                )}
              </div>
              <p className={`text-sm mb-6 ${highlight ? "text-cream/80" : "text-stone"}`}>{description}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {features.map((f) => (
                  <li key={f} className={`flex items-start gap-2 text-sm ${highlight ? "text-cream/90" : "text-stone"}`}>
                    <span className={highlight ? "text-cream" : "text-moss"}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`text-center font-semibold text-sm px-5 py-3 rounded-full transition-colors ${
                  highlight
                    ? "bg-cream text-moss hover:bg-parchment"
                    : "bg-moss text-cream hover:bg-moss-dark"
                }`}
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
