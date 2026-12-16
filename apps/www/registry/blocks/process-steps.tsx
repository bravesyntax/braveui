import { ClipboardList, Code, PenTool, Rocket } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Discovery", body: "We learn your goals and send a written brief, fixed quote and timeline.", tag: "Brief · Quote" },
  { icon: PenTool, title: "Design", body: "High-fidelity designs and a clickable prototype before any code.", tag: "Figma · Sign-off" },
  { icon: Code, title: "Development", body: "Clean, tested code on a staging link you can open any time.", tag: "Staging · Weekly updates" },
  { icon: Rocket, title: "Launch", body: "Zero-downtime deploy, training, docs and a support window.", tag: "Handover · Support" },
];

/** A four-step process section with connecting line. */
export default function ProcessSteps() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-500">How it works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Four clear steps, with your sign-off at each</h2>
        </div>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
          <div aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-emerald-500/60 via-border to-transparent md:block" />
          {steps.map(({ icon: Icon, title, body, tag }, i) => (
            <li key={title} className="relative">
              <span className="relative z-10 flex size-12 items-center justify-center rounded-2xl border bg-background shadow-sm">
                <Icon className="size-5 text-emerald-500" />
              </span>
              <p className="mt-5 font-mono text-xs text-muted-foreground">0{i + 1}</p>
              <h3 className="mt-1 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              <p className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">{tag}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
