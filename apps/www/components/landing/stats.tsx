"use client";

import { NumberTicker } from "@/registry/brave/number-ticker";

export function Stats({ items }: { items: { value: number; suffix?: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border bg-card md:grid-cols-5">
      {items.map((s, i) => (
        <div key={s.label} className={`p-4 text-center sm:p-6 ${i > 0 ? "border-l" : ""} ${i >= 2 ? "max-md:border-t" : ""} ${i === 2 ? "max-md:border-l-0" : ""} ${i === 4 ? "max-md:col-span-2 max-md:border-l-0" : ""}`}>
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="text-3xl font-bold tracking-tighter sm:text-4xl">
              <NumberTicker value={s.value} />
              {s.suffix}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">{s.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
