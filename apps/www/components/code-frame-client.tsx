"use client";

import { CopyButton } from "@/components/copy-button";

/** Plain (unhighlighted) code frame for code generated on the client. */
export function CodeFrameClient({ code, filename }: { code: string; filename?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-muted/30">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="font-mono text-xs text-muted-foreground">{filename}</span>
        <CopyButton value={code} label="Copy CSS" />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
