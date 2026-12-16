import { ArrowRight, ArrowUpRight } from "lucide-react";

const posts = [
  { tag: "Guide", title: "How fast should a small-business website be?", date: "Dec 2026", read: "6 min", color: "from-emerald-500 to-cyan-500", featured: true },
  { tag: "Design", title: "Five hero layouts that actually convert", date: "Nov 2026", read: "4 min", color: "from-violet-500 to-fuchsia-500" },
  { tag: "SEO", title: "Local SEO checklist for service businesses", date: "Nov 2026", read: "8 min", color: "from-amber-500 to-orange-500" },
  { tag: "Engineering", title: "Animations that respect reduced motion", date: "Oct 2026", read: "5 min", color: "from-sky-500 to-indigo-500" },
];

/** A blog index with a featured post and a grid of recent articles. */
export default function BlogGrid() {
  const [featured, ...rest] = posts;
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From the blog</h2>
          <a href="#" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            View all posts <ArrowRight className="size-4" />
          </a>
        </div>
        <a href="#" className="group mt-10 grid overflow-hidden rounded-3xl border bg-card md:grid-cols-2">
          <div className={`min-h-56 bg-gradient-to-br ${featured!.color}`} />
          <div className="flex flex-col justify-center p-8">
            <span className="text-xs font-medium uppercase tracking-wider text-emerald-500">{featured!.tag} · Featured</span>
            <h3 className="mt-3 text-2xl font-bold tracking-tight group-hover:underline">{featured!.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{featured!.date} · {featured!.read} read</p>
          </div>
        </a>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {rest.map((p) => (
            <a key={p.title} href="#" className="group rounded-3xl border bg-card p-3">
              <div className={`aspect-[16/10] rounded-2xl bg-gradient-to-br ${p.color}`} />
              <div className="p-3">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{p.tag}</span>
                <h3 className="mt-2 flex items-start justify-between gap-2 font-semibold">
                  {p.title}
                  <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">{p.date} · {p.read} read</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
