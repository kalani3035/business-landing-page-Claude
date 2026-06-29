const testimonials = [
  {
    initials: "AM",
    name: "Adrienne Marsh",
    role: "Freelance Copywriter",
    quote:
      "Notebox replaced three apps for me. Everything I write starts here now — from client briefs to half-baked midnight ideas.",
  },
  {
    initials: "JO",
    name: "James Osei",
    role: "Product Designer",
    quote:
      "The daily digest is my favorite feature. It surfaces notes I wrote weeks ago that suddenly feel relevant. It's like having a second brain.",
  },
  {
    initials: "RL",
    name: "Rachel Lund",
    role: "PhD Researcher",
    quote:
      "I've tried every note app out there. Notebox is the first one that doesn't fight me. The offline sync alone is worth it.",
  },
];

const logos = ["The Write Life", "Notion Alternatives", "Hacker News", "Product Hunt", "Remote Work Weekly"];

export default function SocialProof() {
  return (
    <section className="bg-parchment py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* As seen in */}
        <div className="text-center mb-14">
          <p className="text-stone-light text-xs font-semibold uppercase tracking-widest mb-6">As featured in</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {logos.map((l) => (
              <span key={l} className="text-stone font-semibold text-sm opacity-60">{l}</span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-parchment-dark mb-14" />

        {/* Testimonials */}
        <div className="text-center mb-10">
          <p className="text-moss font-semibold text-sm uppercase tracking-widest mb-2">From the community</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-bark">Writers love Notebox.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ initials, name, role, quote }) => (
            <div key={name} className="bg-cream rounded-2xl p-6 border border-parchment-dark">
              <p className="text-stone text-sm leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-moss flex items-center justify-center text-cream text-xs font-bold flex-shrink-0">
                  {initials}
                </div>
                <div>
                  <p className="text-bark text-sm font-semibold">{name}</p>
                  <p className="text-stone text-xs">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
