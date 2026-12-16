"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { DemoRenderer } from "@/components/component-preview";
import { categories, registry, type Category } from "@/registry/meta";
import { cn } from "@/lib/utils";

export function ComponentGallery() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return registry.filter(
      (r) =>
        (cat === "all" || r.category === cat) &&
        (!q || `${r.title} ${r.description} ${r.category}`.toLowerCase().includes(q)),
    );
  }, [query, cat]);

  return (
    <>
      <div className="sticky top-14 z-20 -mx-4 mt-10 flex flex-col gap-3 border-b bg-background/80 px-4 py-3 backdrop-blur-xl md:flex-row md:items-center">
        <label className="relative md:w-72">
          <span className="sr-only">Filter components</span>
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter components…"
            className="h-9 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]" role="group" aria-label="Category">
          {(["all", ...Object.keys(categories)] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c as Category | "all")}
              aria-pressed={cat === c}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors",
                cat === c ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {c === "all" ? "All" : categories[c as Category].title}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="py-24 text-center text-muted-foreground">No components match “{query}”.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.name}
              className="group relative overflow-hidden rounded-2xl border bg-card transition-all focus-within:ring-2 focus-within:ring-ring hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-xl"
            >
              <div inert>
                <LazyThumb name={item.name} />
              </div>
              <div className="border-t p-4">
                <div className="flex items-center gap-2">
                  <h2 className="font-medium">
                    {/* stretched link: the whole card is clickable without nesting the demo's own links */}
                    <Link href={`/components/${item.name}`} className="outline-none after:absolute after:inset-0 after:z-10">
                      {item.title}
                    </Link>
                  </h2>
                  {item.isNew && (
                    <span className="rounded-full bg-brand/15 px-1.5 py-px text-[10px] font-semibold text-brand">New</span>
                  )}
                  <span className="ml-auto text-xs text-muted-foreground">{categories[item.category].title}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/** Renders the live demo scaled down, only once it scrolls near the viewport. */
function LazyThumb({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-56 overflow-hidden bg-background" aria-hidden inert>
      {visible && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[25rem] w-[180%] -translate-x-1/2 -translate-y-1/2 scale-[0.55] items-center justify-center">
          <DemoRenderer name={name} />
        </div>
      )}
    </div>
  );
}
