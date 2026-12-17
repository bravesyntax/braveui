import { Mail } from "lucide-react";

/** A newsletter sign-up panel with social proof line. */
export default function NewsletterSection() {
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-3xl rounded-3xl border bg-card px-6 py-12 text-center sm:px-12">
        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500">
          <Mail className="size-6" />
        </span>
        <h2 className="mt-6 text-3xl font-bold tracking-tight">Tips for growing online, once a month</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">Practical advice on websites, SEO and design. No spam, unsubscribe any time.</p>
        <form className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row" action="#">
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input id="nl-email" type="email" required placeholder="you@example.com" className="h-11 flex-1 rounded-xl border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40" />
          <button className="h-11 rounded-xl bg-foreground px-5 text-sm font-medium text-background">Subscribe</button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">We care about your data. Read our privacy policy.</p>
      </div>
    </section>
  );
}
