const logos = ["Northwind", "Acme", "Globex", "Umbrella", "Initech", "Hooli", "Stark", "Wayne", "Soylent", "Vandelay"];

/** An infinitely scrolling strip of (placeholder) customer wordmarks. Swap in your SVG logos. */
export default function LogoCloud() {
  return (
    <section className="bg-background py-16">
      <p className="text-center text-sm text-muted-foreground">Trusted by teams at</p>
      <div className="group mt-8 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className="flex shrink-0 animate-[logo-scroll_30s_linear_infinite] items-center gap-14 pr-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          >
            {logos.map((l) => (
              <li key={l} className="whitespace-nowrap text-2xl font-semibold tracking-tight text-muted-foreground/70">
                {l}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <style>{`@keyframes logo-scroll{to{transform:translateX(-100%)}}`}</style>
    </section>
  );
}
