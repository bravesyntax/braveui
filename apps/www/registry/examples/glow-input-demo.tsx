import { GlowInput } from "@/registry/brave/glow-input";

export default function GlowInputDemo() {
  return (
    <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row" action="#">
      <label className="sr-only" htmlFor="glow-email">Email</label>
      <div className="flex-1">
        <GlowInput id="glow-email" type="email" placeholder="you@company.com" />
      </div>
      <button type="button" className="h-11 rounded-xl bg-foreground px-5 text-sm font-medium text-background">
        Subscribe
      </button>
    </form>
  );
}
