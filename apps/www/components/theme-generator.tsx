"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Bell, Check, Moon, Sun } from "lucide-react";
import { CodeFrameClient } from "@/components/code-frame-client";
import { cn } from "@/lib/utils";

const presets = [
  { name: "Emerald", hue: 163, chroma: 0.15 },
  { name: "Cyan", hue: 210, chroma: 0.13 },
  { name: "Blue", hue: 260, chroma: 0.19 },
  { name: "Violet", hue: 292, chroma: 0.2 },
  { name: "Rose", hue: 12, chroma: 0.2 },
  { name: "Orange", hue: 50, chroma: 0.18 },
  { name: "Amber", hue: 80, chroma: 0.16 },
  { name: "Zinc", hue: 286, chroma: 0.01 },
];

const radii = ["0rem", "0.375rem", "0.5rem", "0.75rem", "1rem", "1.5rem"];

function tokens(hue: number, chroma: number, radius: string) {
  const light = {
    "--radius": radius,
    "--brand": `oklch(0.6 ${chroma} ${hue})`,
    "--ring": `oklch(0.62 ${chroma} ${hue})`,
    "--primary": `oklch(0.55 ${chroma} ${hue})`,
    "--primary-foreground": "oklch(0.985 0 0)",
  };
  const dark = {
    "--brand": `oklch(0.79 ${chroma} ${hue})`,
    "--ring": `oklch(0.77 ${chroma} ${hue})`,
    "--primary": `oklch(0.75 ${chroma} ${hue})`,
    "--primary-foreground": `oklch(0.2 ${Math.min(chroma, 0.05)} ${hue})`,
  };
  return { light, dark };
}

const block = (selector: string, vars: Record<string, string>) =>
  `${selector} {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;

/** Pick a brand colour and radius, see components update live, copy the CSS variables. */
export function ThemeGenerator() {
  const [preset, setPreset] = useState(presets[0]!);
  const [hue, setHue] = useState(presets[0]!.hue);
  const [radius, setRadius] = useState("0.75rem");
  const [mode, setMode] = useState<"light" | "dark">("dark");
  const t = useMemo(() => tokens(hue, preset.chroma, radius), [hue, preset.chroma, radius]);
  const css = `${block(":root", t.light)}\n\n${block(".dark", t.dark)}`;
  const vars = (mode === "light" ? t.light : { ...t.light, ...t.dark }) as CSSProperties;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-8">
        <fieldset className="min-w-0">
          <legend className="text-sm font-medium">Colour</legend>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {presets.map((p) => (
              <button
                key={p.name}
                onClick={() => {
                  setPreset(p);
                  setHue(p.hue);
                }}
                aria-pressed={preset.name === p.name}
                className={cn(
                  "flex min-w-0 flex-col items-center gap-1.5 rounded-lg border px-1 py-2 text-xs transition-colors hover:bg-accent",
                  preset.name === p.name && "border-foreground/40 bg-accent",
                )}
              >
                <span className="flex size-6 items-center justify-center rounded-full" style={{ background: `oklch(0.65 ${p.chroma} ${p.hue})` }}>
                  {preset.name === p.name && <Check className="size-3.5 text-white" />}
                </span>
                {p.name}
              </button>
            ))}
          </div>
          <label className="mt-5 block text-xs text-muted-foreground" htmlFor="hue">
            Fine-tune hue: {hue}°
          </label>
          <input
            id="hue"
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(e) => setHue(Number(e.target.value))}
            className="mt-2 w-full"
            style={{ accentColor: `oklch(0.65 ${preset.chroma} ${hue})` }}
          />
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="text-sm font-medium">Radius</legend>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {radii.map((r) => (
              <button
                key={r}
                onClick={() => setRadius(r)}
                aria-pressed={radius === r}
                className={cn("rounded-md border py-1.5 text-xs hover:bg-accent", radius === r && "border-foreground/40 bg-accent")}
              >
                {r.replace("rem", "")}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="text-sm font-medium">Preview mode</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["light", "dark"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={cn("flex items-center justify-center gap-2 rounded-md border py-2 text-sm capitalize hover:bg-accent", mode === m && "border-foreground/40 bg-accent")}
              >
                {m === "light" ? <Sun className="size-4" /> : <Moon className="size-4" />} {m}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="space-y-6">
        <div className={cn(mode, "rounded-2xl border bg-background p-4 text-foreground sm:p-6 md:p-8")} style={vars}>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[var(--radius)] border bg-card p-6">
              <p className="text-sm text-muted-foreground">Total revenue</p>
              <p className="mt-1 text-3xl font-bold tracking-tight">₹4,82,190</p>
              <p className="mt-1 text-sm text-brand">+18.2% this month</p>
              <div className="mt-6 flex h-24 items-end gap-1.5">
                {[40, 65, 45, 80, 55, 90, 70, 100].map((h, i) => (
                  <span key={i} className="flex-1 rounded-t-[calc(var(--radius)/2)] bg-brand/80" style={{ height: `${h}%`, opacity: 0.4 + i * 0.08 }} />
                ))}
              </div>
            </div>
            <div className="rounded-[var(--radius)] border bg-card p-6">
              <p className="font-semibold">Create account</p>
              <p className="text-sm text-muted-foreground">Start your free trial today.</p>
              <label className="mt-4 block text-sm" htmlFor="tg-email">Email</label>
              <input
                id="tg-email"
                placeholder="you@example.com"
                className="mt-1.5 h-10 w-full rounded-[calc(var(--radius)-2px)] border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button className="mt-4 h-10 w-full rounded-[calc(var(--radius)-2px)] bg-primary text-sm font-medium text-primary-foreground">
                Continue
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:col-span-2">
              <button className="h-10 rounded-[calc(var(--radius)-2px)] bg-primary px-4 text-sm font-medium text-primary-foreground">Primary</button>
              <button className="h-10 rounded-[calc(var(--radius)-2px)] border px-4 text-sm font-medium">Outline</button>
              <button className="h-10 rounded-[calc(var(--radius)-2px)] px-4 text-sm font-medium text-brand hover:bg-brand/10">Ghost</button>
              <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-medium text-brand">New</span>
              <span className="flex items-center gap-2 rounded-[var(--radius)] border px-3 py-2 text-sm">
                <Bell className="size-4 text-brand" /> 3 new enquiries
              </span>
              <span className="ml-auto flex items-center gap-2 text-sm">
                <span className="relative h-5 w-9 rounded-full bg-primary">
                  <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-primary-foreground" />
                </span>
                Notifications
              </span>
            </div>
          </div>
        </div>
        <CodeFrameClient code={css} filename="app/globals.css" />
        <p className="text-sm text-muted-foreground">
          Paste these variables into your global stylesheet, after the default shadcn/ui tokens. Every Brave Syntax UI component
          that uses <code className="font-mono text-foreground">brand</code>, <code className="font-mono text-foreground">primary</code> or{" "}
          <code className="font-mono text-foreground">ring</code> will follow.
        </p>
      </div>
    </div>
  );
}
