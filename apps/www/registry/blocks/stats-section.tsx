const stats = [
  { value: "0.8s", label: "Median load time" },
  { value: "100", label: "Lighthouse score" },
  { value: "3×", label: "More enquiries" },
  { value: "24h", label: "Support response" },
];

/** A four-up stats band with gradient numerals. Replace with your own numbers. */
export default function StatsSection() {
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border bg-card sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`p-8 text-center ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} ${i === 2 ? "sm:border-l-0 sm:border-t lg:border-l lg:border-t-0" : ""} ${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}>
            <p className="bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-5xl font-bold tracking-tighter text-transparent">
              {s.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
