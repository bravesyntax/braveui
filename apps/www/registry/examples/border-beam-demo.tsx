import { BorderBeam } from "@/registry/brave/border-beam";

export default function BorderBeamDemo() {
  return (
    <div className="relative w-full max-w-sm rounded-2xl border bg-card p-6">
      <h3 className="text-lg font-semibold">Login</h3>
      <p className="text-sm text-muted-foreground">Enter your credentials to continue.</p>
      <div className="mt-5 space-y-3">
        <input className="h-10 w-full rounded-lg border bg-background px-3 text-sm" placeholder="you@example.com" />
        <input className="h-10 w-full rounded-lg border bg-background px-3 text-sm" type="password" placeholder="••••••••" />
        <button className="h-10 w-full rounded-lg bg-foreground text-sm font-medium text-background">Sign in</button>
      </div>
      <BorderBeam duration={8} />
      <BorderBeam duration={8} delay={4} colorFrom="#a855f7" colorTo="#ec4899" />
    </div>
  );
}
