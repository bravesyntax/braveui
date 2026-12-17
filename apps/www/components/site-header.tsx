"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { GitHubIcon, Wordmark } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandMenu } from "@/components/command-menu";
import { DocsSidebarNav } from "@/components/docs-sidebar";
import { mainNav } from "@/config/docs";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-transparent transition-colors",
        scrolled || open ? "border-border bg-background/75 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-2 px-3 sm:gap-4 sm:px-4 md:px-6">
        <button
          className="-ml-1 inline-flex size-9 items-center justify-center rounded-md md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <Link href="/" className="flex shrink-0 items-center" aria-label="Brave Syntax UI home">
          <Wordmark className="h-[18px] text-[18px] min-[400px]:h-5 min-[400px]:text-[20px] sm:h-6 sm:text-[24px]" />
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex" aria-label="Main">
          {mainNav.map((item) => {
            const active =
              item.href === "/docs" ? pathname === "/docs" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-1.5 transition-colors hover:text-foreground",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-0.5 sm:gap-1.5">
          <CommandMenu />
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Brave Syntax UI on GitHub"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <ThemeToggle />
        </div>
      </div>
      {open && (
        <div className="h-[calc(100svh-3.5rem)] overflow-y-auto border-t px-4 pb-10 pt-4 md:hidden">
          <nav className="mb-6 grid gap-1" aria-label="Main mobile">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-2 py-2 text-lg font-medium">
                {item.title}
              </Link>
            ))}
          </nav>
          <DocsSidebarNav />
        </div>
      )}
    </header>
  );
}
