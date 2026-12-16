import { AuroraBackground } from "@/registry/brave/aurora-background";

export default function AuroraBackgroundDemo() {
  return (
    <AuroraBackground className="h-full min-h-[26rem] rounded-xl">
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <h3 className="text-3xl font-bold tracking-tight md:text-5xl">Ship interfaces that glow.</h3>
        <p className="max-w-md text-muted-foreground">Aurora backgrounds add depth without stealing attention from your content.</p>
        <button className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background">Get started</button>
      </div>
    </AuroraBackground>
  );
}
