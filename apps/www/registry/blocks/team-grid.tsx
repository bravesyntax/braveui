const team = [
  { name: "Team member", role: "Founder & Lead Developer", color: "from-emerald-400 to-teal-600" },
  { name: "Team member", role: "Product Designer", color: "from-violet-400 to-fuchsia-600" },
  { name: "Team member", role: "Frontend Engineer", color: "from-sky-400 to-indigo-600" },
  { name: "Team member", role: "Project Manager", color: "from-amber-400 to-orange-600" },
];

/** A team section with gradient avatars. Swap the placeholders for real photos and names. */
export default function TeamGrid() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-500">Our team</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Small team. Senior people. No hand-offs.</h2>
          <p className="mt-4 text-muted-foreground">The people who plan your project are the people who build it.</p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={i} className="group">
              <div className={`aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br ${m.color}`}>
                <div className="flex size-full items-end justify-center">
                  <div className="h-3/5 w-3/5 translate-y-4 rounded-t-full bg-white/25 transition-transform duration-500 group-hover:translate-y-0" />
                </div>
              </div>
              <p className="mt-4 font-semibold">{m.name}</p>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
