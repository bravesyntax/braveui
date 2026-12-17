import { Plus } from "lucide-react";

const faqs = [
  { q: "How long does a project take?", a: "Most marketing websites launch in 2–4 weeks. Online stores and web apps take longer; you get a timeline with your quote." },
  { q: "Do I own the website?", a: "Yes. The code, design files, domain and hosting are all in your name, with a documented handover." },
  { q: "Can I update content myself?", a: "Absolutely. We set up an editor you're comfortable with and walk you through it." },
  { q: "What happens after launch?", a: "Every project includes a support window. After that, maintenance plans are optional." },
];

/** Two-column FAQ built on native <details>, so it works without JavaScript. */
export default function FaqSection() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Questions, answered</h2>
          <p className="mt-4 text-muted-foreground">
            Can&apos;t find what you need? <a href="#" className="font-medium text-foreground underline underline-offset-4">Talk to us</a>.
          </p>
        </div>
        <div className="divide-y rounded-2xl border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <Plus className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
