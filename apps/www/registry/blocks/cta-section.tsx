import { ArrowRight } from "lucide-react";

/** A bold gradient call-to-action panel. */
export default function CtaSection() {
  return (
    <section className="bg-background px-6 py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-zinc-950 px-8 py-16 text-center text-white sm:px-16">
        <div aria-hidden className="absolute -left-20 -top-20 size-80 rounded-full bg-emerald-500/40 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -right-10 size-80 rounded-full bg-cyan-500/30 blur-3xl" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            Ready to launch something you&apos;re proud of?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-zinc-300">Tell us about your project and get a fixed quote within 24 hours.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-950">
              Start a project <ArrowRight className="size-4" />
            </a>
            <a href="#" className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-sm font-medium hover:bg-white/10">
              Book a call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
