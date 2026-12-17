import { NumberTicker } from "@/registry/brave/number-ticker";

export default function NumberTickerDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
      {[
        { value: 12480, label: "Active users" },
        { value: 99.9, label: "Uptime %", decimals: 1 },
        { value: 2400000, label: "Requests / day" },
      ].map((s) => (
        <div key={s.label} className="rounded-xl border bg-card p-5 text-center">
          <NumberTicker value={s.value} decimalPlaces={s.decimals ?? 0} className="text-3xl font-bold" />
          <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
