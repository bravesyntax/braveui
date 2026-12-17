import Link from "next/link";
import { ChevronLeft, ChevronRight, Pencil } from "lucide-react";
import type { ReactNode } from "react";
import { flatNav } from "@/config/docs";
import { siteConfig } from "@/config/site";

export interface TocEntry {
  id: string;
  title: string;
}

export function DocPage({
  href,
  title,
  description,
  toc = [],
  editPath,
  badges,
  children,
}: {
  href: string;
  title: string;
  description: string;
  toc?: TocEntry[];
  /** Path relative to apps/www, for the "Edit on GitHub" link. */
  editPath?: string;
  badges?: ReactNode;
  children: ReactNode;
}) {
  const index = flatNav.findIndex((n) => n.href === href);
  const prev = index > 0 ? flatNav[index - 1] : undefined;
  const next = index >= 0 && index < flatNav.length - 1 ? flatNav[index + 1] : undefined;

  return (
    <div className="flex gap-10 py-10 xl:py-12">
      <article className="min-w-0 flex-1">
        <header className="mb-10 space-y-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
          <p className="text-lg text-muted-foreground">{description}</p>
          {badges && <div className="flex flex-wrap gap-2 pt-1">{badges}</div>}
        </header>
        <div className="doc-content space-y-12">{children}</div>
        <nav className="mt-16 flex items-center justify-between gap-4 border-t pt-6" aria-label="Pagination">
          {prev ? (
            <Link href={prev.href} className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ChevronLeft className="size-4" />
              <span>
                <span className="block text-xs">Previous</span>
                <span className="font-medium text-foreground">{prev.title}</span>
              </span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={next.href} className="group flex items-center gap-2 text-right text-sm text-muted-foreground hover:text-foreground">
              <span>
                <span className="block text-xs">Next</span>
                <span className="font-medium text-foreground">{next.title}</span>
              </span>
              <ChevronRight className="size-4" />
            </Link>
          )}
        </nav>
      </article>
      {toc.length > 0 && (
        <aside className="sticky top-24 hidden h-fit w-52 shrink-0 xl:block">
          <p className="mb-3 text-sm font-medium">On this page</p>
          <ul className="grid gap-2 text-sm">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-muted-foreground transition-colors hover:text-foreground">
                  {t.title}
                </a>
              </li>
            ))}
          </ul>
          {editPath && (
            <a
              href={`${siteConfig.repoEditBase}/${editPath}`}
              className="mt-6 flex items-center gap-1.5 border-t pt-4 text-xs text-muted-foreground hover:text-foreground"
            >
              <Pencil className="size-3" /> Edit this page on GitHub
            </a>
          )}
        </aside>
      )}
    </div>
  );
}

export function DocSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">
        <a href={`#${id}`} className="hover:underline hover:underline-offset-4">{title}</a>
      </h2>
      {children}
    </section>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="leading-7 text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">{children}</p>;
}
