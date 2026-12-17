import { highlight } from "@/lib/highlight";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

export async function CodeBlock({
  code,
  lang = "tsx",
  filename,
  className,
  maxHeight,
}: {
  code: string;
  lang?: string;
  filename?: string;
  className?: string;
  maxHeight?: string;
}) {
  const html = await highlight(code, lang);
  return <CodeFrame html={html} raw={code} filename={filename} className={className} maxHeight={maxHeight} />;
}

export function CodeFrame({
  html,
  raw,
  filename,
  className,
  maxHeight,
}: {
  html: string;
  raw: string;
  filename?: string;
  className?: string;
  maxHeight?: string;
}) {
  return (
    <div className={cn("code-block group relative overflow-hidden rounded-xl border bg-muted/30", className)}>
      {filename && (
        <div className="flex h-10 items-center border-b px-4 font-mono text-xs text-muted-foreground">{filename}</div>
      )}
      <CopyButton value={raw} className={cn("absolute right-2 z-10", filename ? "top-1" : "top-2")} />
      <div
        className="overflow-auto [scrollbar-width:thin]"
        style={maxHeight ? { maxHeight } : undefined}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
