"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "@/config/docs";
import { cn } from "@/lib/utils";

export function DocsSidebarNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="grid gap-6 text-sm">
      {docsNav.map((section) => (
        <div key={section.title}>
          <h4 className="mb-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">
            {section.title}
          </h4>
          <ul className="grid gap-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors",
                      active
                        ? "bg-accent font-medium text-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                    )}
                  >
                    {item.title}
                    {item.isNew && (
                      <span className="rounded-full bg-brand/15 px-1.5 py-px text-[10px] font-semibold leading-4 text-brand">
                        New
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsSidebar() {
  return (
    <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r py-8 pr-4 md:block [scrollbar-width:thin]">
      <DocsSidebarNav />
    </aside>
  );
}
