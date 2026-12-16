import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <div className="relative flex min-h-svh flex-col">
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="max-w-md text-center">
          <p className="bg-gradient-to-b from-foreground to-foreground/10 bg-clip-text text-8xl font-black tracking-tighter text-transparent">
            404
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight">This page took a wrong turn</h1>
          <p className="mt-3 text-muted-foreground">
            It doesn&apos;t exist or was moved. Press <kbd className="rounded border px-1.5 font-mono text-xs">Ctrl K</kbd>{" "}
            to search, or pick a starting point below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background">
              Home
            </Link>
            <Link href="/components" className="rounded-full border px-5 py-2 text-sm font-medium hover:bg-accent">
              Components
            </Link>
            <Link href="/blocks" className="rounded-full border px-5 py-2 text-sm font-medium hover:bg-accent">
              Blocks
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
