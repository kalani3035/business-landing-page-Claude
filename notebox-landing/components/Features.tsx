const features = [
  {
    icon: "✍️",
    title: "Rich Text Editing",
    description:
      "Write with headings, lists, code blocks, and inline formatting. A distraction-free canvas that stays out of your way.",
  },
  {
    icon: "🏷️",
    title: "Smart Tags & Search",
    description:
      "Tag notes instantly and surface them in seconds. Full-text search finds the exact line you need — even months later.",
  },
  {
    icon: "🌐",
    title: "Offline-First Sync",
    description:
      "Your notes are always available, even without internet. Changes sync seamlessly the moment you reconnect.",
  },
  {
    icon: "🌅",
    title: "Daily Digest",
    description:
      "Start each morning with a gentle summary of your recent notes and a gentle nudge to revisit ideas worth developing.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-cream py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-moss font-semibold text-sm uppercase tracking-widest mb-2">Built for deep work</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-bark">
            Everything you need, nothing you don&apos;t.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon, title, description }) => (
            <div
              key={title}
              className="bg-parchment rounded-2xl p-6 border border-parchment-dark hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="font-serif font-semibold text-bark text-lg mb-2">{title}</h3>
              <p className="text-stone text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
