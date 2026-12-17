import { ArrowRight, Sparkles } from "lucide-react";

/** Centered SaaS hero with an email capture and a product window. */
export default function HeroSaas() {
  return (
    <section className="relative isolate overflow-hidden bg-background px-6 pb-20 pt-24 text-center">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[32rem] w-[64rem] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,#8b5cf6_25%,transparent),transparent)] blur-2xl"
      />
      <a href="#" className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs backdrop-blur hover:bg-accent">
        <Sparkles className="size-3.5 text-violet-500" /> Introducing AI summaries <ArrowRight className="size-3" />
      </a>
      <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-6xl">
        The calm workspace for teams that ship
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
        Plan, write and track work in one fast, keyboard-first app. Free for teams up to ten.
      </p>
      <form className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row" action="#">
        <label htmlFor="hero-saas-email" className="sr-only">Work email</label>
        <input
          id="hero-saas-email"
          type="email"
          placeholder="you@company.com"
          className="h-11 flex-1 rounded-xl border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
        />
        <button className="h-11 rounded-xl bg-violet-600 px-5 text-sm font-medium text-white hover:bg-violet-600/90">
          Start free
        </button>
      </form>
      <p className="mt-3 text-xs text-muted-foreground">No credit card required</p>

      <div className="relative mx-auto mt-16 max-w-5xl">
        <div className="rounded-2xl border bg-card/70 p-2 shadow-2xl backdrop-blur">
          <div className="grid h-80 grid-cols-[180px_1fr] overflow-hidden rounded-xl border bg-background text-left text-sm">
            <aside className="hidden border-r p-4 sm:block">
              {["Inbox", "My issues", "Projects", "Roadmap", "Docs"].map((x, i) => (
                <div key={x} className={i === 1 ? "mb-1 rounded-md bg-accent px-2 py-1.5 font-medium" : "mb-1 px-2 py-1.5 text-muted-foreground"}>
                  {x}
                </div>
              ))}
            </aside>
            <div className="col-span-2 p-5 sm:col-span-1">
              <p className="font-semibold">My issues</p>
              <div className="mt-4 space-y-2">
                {[
                  ["BS-142", "Polish pricing page", "In progress", "bg-amber-500"],
                  ["BS-139", "Ship dark mode", "Done", "bg-emerald-500"],
                  ["BS-137", "Onboarding emails", "Todo", "bg-zinc-400"],
                  ["BS-131", "Fix mobile nav", "In review", "bg-violet-500"],
                ].map(([id, title, status, dot]) => (
                  <div key={id} className="flex items-center gap-3 rounded-lg border px-3 py-2">
                    <span className="font-mono text-xs text-muted-foreground">{id}</span>
                    <span className="flex-1 truncate">{title}</span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className={`size-2 rounded-full ${dot}`} /> {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
