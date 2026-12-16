"use client";

import { Suspense, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { demos } from "@/__registry__";
import { cn } from "@/lib/utils";

export function ComponentPreview({
  name,
  code,
  height = "28rem",
}: {
  name: string;
  /** Pre-rendered (server) code view for the "Code" tab. */
  code: ReactNode;
  height?: string;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [key, setKey] = useState(0);

  return (
    <div className="group/preview">
      <div className="mb-3 flex items-center justify-between">
        <div role="tablist" aria-label="View" className="inline-flex rounded-lg border bg-muted/40 p-0.5 text-sm">
          {(["preview", "code"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-md px-3 py-1 capitalize transition-colors",
                tab === t ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        {tab === "preview" && (
          <button
            onClick={() => setKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Replay animation"
          >
            <RotateCcw className="size-3.5" /> Replay
          </button>
        )}
      </div>
      {tab === "preview" ? (
        <div
          className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border bg-background p-4 sm:p-8"
          style={{ minHeight: height === "auto" ? undefined : height }}
        >
          <DemoRenderer key={key} name={name} />
        </div>
      ) : (
        <div>{code}</div>
      )}
    </div>
  );
}

export function DemoRenderer({ name }: { name: string }) {
  const Demo = demos[name];
  if (!Demo) return <p className="text-sm text-muted-foreground">Demo “{name}” not found.</p>;
  return (
    <Suspense fallback={<div className="size-6 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-foreground" />}>
      <Demo />
    </Suspense>
  );
}
