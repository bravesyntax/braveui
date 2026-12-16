import { CircularProgress } from "@/registry/brave/circular-progress";

export default function CircularProgressDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      {[
        { label: "Performance", value: 100 },
        { label: "Accessibility", value: 98, colors: ["#a78bfa", "#f472b6"] as [string, string] },
        { label: "SEO", value: 92, colors: ["#fbbf24", "#f97316"] as [string, string] },
      ].map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-3">
          <CircularProgress value={s.value} label={s.label} colors={s.colors} size={120} />
          <span className="text-sm text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
