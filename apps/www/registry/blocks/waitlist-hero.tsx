"use client";

import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";

/** A launch waitlist hero with an inline success state. Connect `onSubmit` to your own API. */
export default function WaitlistHero() {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <section className="relative isolate flex min-h-[36rem] items-center justify-center overflow-hidden bg-zinc-950 px-6 text-center text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 size-[32rem] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />
      <div className="max-w-xl">
        <span className="inline-flex rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-300">Launching early 2027</span>
        <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-6xl">Something new is coming.</h1>
        <p className="mt-4 text-zinc-400">Be the first to know when we launch. Early members get three months free.</p>
        {done ? (
          <p role="status" className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-emerald-500/15 px-5 py-3 text-sm text-emerald-300">
            <Check className="size-4" /> You&apos;re on the list. Watch your inbox.
          </p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur sm:flex-row">
            <label htmlFor="wl-email" className="sr-only">Email</label>
            <input id="wl-email" type="email" required placeholder="you@example.com" className="h-11 flex-1 rounded-xl bg-transparent px-4 text-sm outline-none placeholder:text-zinc-500" />
            <button className="h-11 rounded-xl bg-white px-5 text-sm font-medium text-zinc-950">Join waitlist</button>
          </form>
        )}
        <div className="mt-8 flex items-center justify-center gap-3 text-sm text-zinc-400">
          <div className="flex -space-x-2">
            {["from-emerald-400 to-teal-500", "from-violet-400 to-fuchsia-500", "from-amber-400 to-orange-500"].map((c) => (
              <span key={c} className={`size-7 rounded-full border-2 border-zinc-950 bg-gradient-to-br ${c}`} />
            ))}
          </div>
          Join the early members
        </div>
      </div>
    </section>
  );
}
