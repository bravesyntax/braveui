"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Code, Eye, Monitor, Smartphone, Tablet } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import type { BlockEntry } from "@/registry/meta";
import { cn } from "@/lib/utils";

const sizes = [
  { id: "desktop", icon: Monitor, width: "100%", label: "Desktop" },
  { id: "tablet", icon: Tablet, width: "768px", label: "Tablet" },
  { id: "mobile", icon: Smartphone, width: "390px", label: "Mobile" },
] as const;

export function BlockPreview({ block, command, code }: { block: BlockEntry; command: string; code: ReactNode }) {
  const [size, setSize] = useState<(typeof sizes)[number]["id"]>("desktop");
  const [view, setView] = useState<"preview" | "code">("preview");
  const width = sizes.find((s) => s.id === size)!.width;
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(block.height);

  // Grow or shrink the iframe to fit the block, so stacked mobile layouts are never cut off.
  useEffect(() => {
    const f = frame.current;
    if (!f) return;
    let ro: ResizeObserver | undefined;
    const attach = () => {
      const doc = f.contentDocument;
      if (!doc?.body) return;
      const measure = () => {
        const bottom = Math.max(0, ...Array.from(doc.body.children).map((c) => c.getBoundingClientRect().bottom));
        if (bottom > 0) setHeight(Math.ceil(bottom));
      };
      measure();
      ro?.disconnect();
      ro = new ResizeObserver(measure);
      ro.observe(doc.body);
      Array.from(doc.body.children).forEach((c) => ro!.observe(c));
    };
    f.addEventListener("load", attach);
    attach();
    return () => {
      f.removeEventListener("load", attach);
      ro?.disconnect();
    };
  }, [view]);

  return (
    <section id={block.name} className="scroll-mt-24">
      <div className="mb-3 flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="mr-auto min-w-0 basis-full lg:basis-auto">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight">{block.title}</h2>
            <span className="rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground">{block.kind}</span>
            {block.isNew && <span className="rounded-full bg-brand/15 px-1.5 py-px text-[10px] font-semibold text-brand">New</span>}
          </div>
          <p className="text-sm text-muted-foreground">{block.description}</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border bg-muted/40 p-0.5">
          {([["preview", Eye], ["code", Code]] as const).map(([v, Icon]) => (
            <button
              key={v}
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className={cn("inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs capitalize", view === v ? "bg-background shadow-sm" : "text-muted-foreground")}
            >
              <Icon className="size-3.5" /> {v}
            </button>
          ))}
        </div>
        {view === "preview" && (
          <div className="hidden items-center gap-1 rounded-lg border bg-muted/40 p-0.5 md:flex">
            {sizes.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setSize(id)}
                aria-pressed={size === id}
                aria-label={label}
                className={cn("rounded-md p-1.5", size === id ? "bg-background shadow-sm" : "text-muted-foreground")}
              >
                <Icon className="size-3.5" />
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center rounded-lg border bg-muted/40 pl-3 font-mono text-xs">
          <span className="max-w-[11rem] truncate text-muted-foreground sm:max-w-56">{command}</span>
          <CopyButton value={command} label="Copy install command" />
        </div>
      </div>
      {view === "preview" ? (
        <div className="overflow-hidden rounded-xl border bg-muted/30 bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="mx-auto transition-[width] duration-300" style={{ width }}>
            <iframe
              ref={frame}
              src={`/view/${block.name}`}
              title={`${block.title} preview`}
              loading="lazy"
              className="block w-full border-x bg-background"
              style={{ height }}
            />
          </div>
        </div>
      ) : (
        code
      )}
    </section>
  );
}
