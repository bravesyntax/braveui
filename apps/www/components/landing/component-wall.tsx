"use client";

import Link from "next/link";
import { Marquee } from "@/registry/brave/marquee";
import { categories, registry } from "@/registry/meta";

const gradients = [
  "from-emerald-500/25 to-teal-500/5",
  "from-cyan-500/25 to-sky-500/5",
  "from-violet-500/25 to-fuchsia-500/5",
  "from-amber-500/25 to-orange-500/5",
  "from-rose-500/25 to-pink-500/5",
];

/** Tilted 3D wall of component tiles scrolling in alternating directions. */
export function ComponentWall() {
  const cols = [0, 1, 2, 3].map((c) => registry.filter((_, i) => i % 4 === c));
  return (
    <div className="relative h-[22rem] w-full sm:h-[28rem] md:h-[34rem] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_70%,transparent)] [perspective:1400px]">
      <div className="absolute left-1/2 top-1/2 grid w-[140%] -translate-x-1/2 -translate-y-1/2 grid-cols-4 gap-4 [transform:rotateX(48deg)_rotateZ(-22deg)] [transform-style:preserve-3d] md:w-[110%]">
        {cols.map((items, c) => (
          <Marquee key={c} vertical reverse={c % 2 === 1} duration={38 + c * 6} fade={false} repeat={3} className="h-[60rem]">
            {items.map((item, i) => (
              <Link
                key={item.name}
                href={`/components/${item.name}`}
                tabIndex={-1}
                className={`group relative block h-40 overflow-hidden rounded-2xl border bg-card p-4 shadow-xl transition-transform hover:-translate-y-1`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[(i + c) % gradients.length]}`} />
                <div className="absolute inset-0 bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:14px_14px] opacity-60" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="w-fit rounded-full border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground backdrop-blur">
                    {categories[item.category].title}
                  </span>
                  <span className="text-lg font-semibold tracking-tight">{item.title}</span>
                </div>
              </Link>
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
}
