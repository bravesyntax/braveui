import { ArrowRight, Check } from "lucide-react";

/**
 * Agency / studio hero: headline, trust points and a live-looking browser mock.
 * Replace the copy and the mock with your own.
 */
export default function HeroStudio() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_0%,color-mix(in_oklab,#10b981_22%,transparent),transparent),radial-gradient(40%_40%_at_90%_30%,color-mix(in_oklab,#22d3ee_14%,transparent),transparent)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Taking on new projects
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Websites that <span className="text-emerald-500">win customers</span>, not just compliments.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Fast, mobile-first websites and online stores for growing businesses — designed, built and launched by the
            people you actually talk to.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#" className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background">
              Get a fixed quote <ArrowRight className="size-4" />
            </a>
            <a href="#" className="inline-flex h-11 items-center rounded-full border px-6 text-sm font-medium hover:bg-accent">
              See our work
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Fixed quote, no surprises", "Weekly progress updates", "You own the code"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-500" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-2xl border bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b px-4 py-3">
              <span className="size-2.5 rounded-full bg-red-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 flex-1 rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground">yourbusiness.com</span>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Your Business</span>
                <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-white">Book now</span>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">Welcome</p>
                <p className="mt-2 text-2xl font-bold leading-tight">Fresh every day. Order online in seconds.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Menu", "Offers", "Visit us"].map((x) => (
                  <div key={x} className="rounded-lg border p-3 text-xs font-medium">
                    <div className="mb-2 h-10 rounded-md bg-muted" />
                    {x}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border bg-card px-4 py-3 shadow-xl sm:block">
            <p className="text-xs text-muted-foreground">Lighthouse</p>
            <p className="text-xl font-bold text-emerald-500">100</p>
          </div>
        </div>
      </div>
    </section>
  );
}
