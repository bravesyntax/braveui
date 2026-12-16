"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { FileText, LayoutTemplate, Search, Sparkles, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { componentSections, gettingStarted } from "@/config/docs";
import { blocks } from "@/registry/meta";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isTyping(e))) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    fn();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center gap-2 rounded-lg border bg-muted/40 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted md:w-56 lg:w-64"
      >
        <Search className="size-4" />
        <span className="hidden md:inline">Search components…</span>
        <kbd className="ml-auto hidden rounded border bg-background px-1.5 font-mono text-[10px] md:inline">Ctrl K</kbd>
      </button>
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Search documentation"
        className="fixed left-1/2 top-[15vh] z-[100] w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-2xl"
        overlayClassName="fixed inset-0 z-[99] bg-black/50 backdrop-blur-sm"
      >
        <div className="flex items-center gap-2 border-b px-4">
          <Search className="size-4 text-muted-foreground" />
          <Command.Input
            placeholder="Search components, blocks and docs…"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto p-2">
          <Command.Empty className="py-8 text-center text-sm text-muted-foreground">No results found.</Command.Empty>
          <Group heading={gettingStarted.title}>
            {gettingStarted.items.map((item) => (
              <Item key={item.href} value={item.title} onSelect={() => run(() => router.push(item.href))}>
                <FileText className="size-4 text-muted-foreground" />
                {item.title}
              </Item>
            ))}
          </Group>
          {componentSections.map((section) => (
            <Group key={section.title} heading={section.title}>
              {section.items.map((item) => (
                <Item
                  key={item.href}
                  value={`${item.title} ${section.title}`}
                  onSelect={() => run(() => router.push(item.href))}
                >
                  <Sparkles className="size-4 text-muted-foreground" />
                  {item.title}
                </Item>
              ))}
            </Group>
          ))}
          <Group heading="Blocks">
            {blocks.map((b) => (
              <Item
                key={b.name}
                value={`${b.title} ${b.kind} block`}
                onSelect={() => run(() => router.push(`/blocks#${b.name}`))}
              >
                <LayoutTemplate className="size-4 text-muted-foreground" />
                {b.title}
                <span className="ml-auto text-xs text-muted-foreground">{b.kind}</span>
              </Item>
            ))}
          </Group>
          <Group heading="Theme">
            <Item value="Light theme" onSelect={() => run(() => setTheme("light"))}>
              <Sun className="size-4 text-muted-foreground" /> Light
            </Item>
            <Item value="Dark theme" onSelect={() => run(() => setTheme("dark"))}>
              <Moon className="size-4 text-muted-foreground" /> Dark
            </Item>
          </Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}

function isTyping(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null;
  return !!t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));
}

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
    >
      {children}
    </Command.Group>
  );
}

function Item({ children, ...props }: React.ComponentProps<typeof Command.Item>) {
  return (
    <Command.Item
      className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm aria-selected:bg-accent aria-selected:text-accent-foreground"
      {...props}
    >
      {children}
    </Command.Item>
  );
}
