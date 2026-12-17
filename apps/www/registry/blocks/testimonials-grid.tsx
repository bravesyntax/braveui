const quotes = [
  { name: "Customer name", role: "Owner, Your Company", body: "Replace this with a real quote from a happy customer. Keep it short, specific and about the result they got." },
  { name: "Customer name", role: "Founder, Startup", body: "Specific beats generic: mention the problem, what changed, and a number if you have one." },
  { name: "Customer name", role: "Marketing lead", body: "Three to six testimonials work best. Ask permission before you publish anyone's name or photo." },
  { name: "Customer name", role: "Clinic manager", body: "Mix short and long quotes — the masonry layout keeps everything balanced." },
  { name: "Customer name", role: "Store owner", body: "Link to a case study for the strongest stories." },
  { name: "Customer name", role: "Director", body: "Placeholder text. Swap it out before launch." },
];

/** Masonry testimonial wall. Ships with placeholder copy — use real, permitted quotes only. */
export default function TestimonialsGrid() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">Loved by the people we build for</h2>
        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {quotes.map((q, i) => (
            <figure key={i} className="mb-4 break-inside-avoid rounded-2xl border bg-card p-6">
              <blockquote className="text-sm leading-relaxed">“{q.body}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="size-9 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500" />
                <span>
                  <span className="block text-sm font-medium">{q.name}</span>
                  <span className="block text-xs text-muted-foreground">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
