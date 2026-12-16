"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Product", children: ["Features", "Integrations", "Pricing"] },
  { label: "Solutions", children: ["Startups", "Agencies", "Enterprise"] },
  { label: "Docs" },
  { label: "Blog" },
];

/** Responsive site header with dropdowns on desktop and a slide-down menu on mobile. */
export default function NavbarHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);

  return (
    <div className="min-h-80 bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="size-7 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600" />
            YourBrand
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.label} className="relative" onMouseLeave={() => setMenu(null)}>
                {l.children ? (
                  <>
                    <button
                      aria-expanded={menu === l.label}
                      onMouseEnter={() => setMenu(l.label)}
                      onClick={() => setMenu(menu === l.label ? null : l.label)}
                      className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                      {l.label} <ChevronDown className="size-3.5" />
                    </button>
                    {menu === l.label && (
                      <ul className="absolute left-0 top-full w-48 rounded-xl border bg-popover p-1.5 shadow-xl">
                        {l.children.map((c) => (
                          <li key={c}>
                            <a href="#" className="block rounded-md px-3 py-2 text-sm hover:bg-accent">{c}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground">{l.label}</a>
                )}
              </li>
            ))}
          </ul>
          <div className="ml-auto hidden items-center gap-2 md:flex">
            <a href="#" className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent">Sign in</a>
            <a href="#" className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">Get started</a>
          </div>
          <button
            className="ml-auto rounded-md p-2 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
        {open && (
          <div className="border-t px-6 pb-6 md:hidden">
            {links.map((l) => (
              <div key={l.label} className="border-b py-3">
                <p className="font-medium">{l.label}</p>
                {l.children && (
                  <ul className="mt-2 grid gap-1 pl-3 text-sm text-muted-foreground">
                    {l.children.map((c) => (
                      <li key={c}><a href="#">{c}</a></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <a href="#" className="mt-4 flex h-11 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
              Get started
            </a>
          </div>
        )}
      </header>
      <p className="px-6 py-16 text-center text-sm text-muted-foreground">Page content goes here.</p>
    </div>
  );
}
