"use client";

import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

const managers = ["pnpm", "npm", "yarn", "bun"] as const;
type Manager = (typeof managers)[number];

const STORAGE_KEY = "bsui-pm";

/**
 * Shows one command per package manager. `command` uses the npm form:
 *   "npx shadcn@latest add …"  or  "npm install motion"
 */
export function InstallTabs({ command }: { command: string }) {
  const [pm, setPm] = useState<Manager>("pnpm");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Manager | null;
      if (saved && managers.includes(saved)) setPm(saved);
    } catch {}
  }, []);

  const choose = (m: Manager) => {
    setPm(m);
    try {
      localStorage.setItem(STORAGE_KEY, m);
    } catch {}
  };

  const value = convert(command, pm);

  return (
    <div className="overflow-hidden rounded-xl border bg-muted/30">
      <div className="flex items-center gap-1 border-b px-2">
        <Terminal className="ml-2 mr-1 size-3.5 text-muted-foreground" />
        {managers.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => choose(m)}
            aria-pressed={pm === m}
            className={cn(
              "relative px-2.5 py-2 font-mono text-xs transition-colors",
              pm === m ? "text-foreground after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:bg-brand" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {m}
          </button>
        ))}
        <CopyButton value={value} className="ml-auto" label="Copy command" />
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px]">
        <code>{value}</code>
      </pre>
    </div>
  );
}

function convert(cmd: string, pm: Manager) {
  if (cmd.startsWith("npx ")) {
    const rest = cmd.slice(4);
    return { npm: `npx ${rest}`, pnpm: `pnpm dlx ${rest}`, yarn: `yarn dlx ${rest}`, bun: `bunx --bun ${rest}` }[pm];
  }
  if (cmd.startsWith("npm install ")) {
    const rest = cmd.slice(12);
    return { npm: `npm install ${rest}`, pnpm: `pnpm add ${rest}`, yarn: `yarn add ${rest}`, bun: `bun add ${rest}` }[pm];
  }
  return cmd;
}
