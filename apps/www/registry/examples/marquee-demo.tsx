import { Marquee } from "@/registry/brave/marquee";

const reviews = [
  { name: "Jack", handle: "@jack", body: "Placeholder review text. Swap in your own testimonials, logos or tweets." },
  { name: "Jill", handle: "@jill", body: "Marquees loop seamlessly and pause on hover so people can read." },
  { name: "John", handle: "@john", body: "Use the reverse prop for a second row moving the other way." },
  { name: "Jane", handle: "@jane", body: "Set vertical to scroll a column instead of a row." },
  { name: "Jenny", handle: "@jenny", body: "Edges fade out with a CSS mask, no extra markup needed." },
  { name: "James", handle: "@james", body: "Respects prefers-reduced-motion out of the box." },
];

function Review({ name, handle, body }: (typeof reviews)[number]) {
  return (
    <figure className="w-64 rounded-xl border bg-card p-4">
      <div className="flex items-center gap-2">
        <div className="size-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500" />
        <div>
          <figcaption className="text-sm font-medium">{name}</figcaption>
          <p className="text-xs text-muted-foreground">{handle}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
}

export default function MarqueeDemo() {
  return (
    <div className="flex w-full flex-col gap-4 overflow-hidden">
      <Marquee duration={30}>
        {reviews.slice(0, 3).map((r) => <Review key={r.handle} {...r} />)}
      </Marquee>
      <Marquee duration={30} reverse>
        {reviews.slice(3).map((r) => <Review key={r.handle} {...r} />)}
      </Marquee>
    </div>
  );
}
