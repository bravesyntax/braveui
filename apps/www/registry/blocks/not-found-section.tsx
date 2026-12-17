import { ArrowLeft, Search } from "lucide-react";

/** A friendly 404 page with search and helpful links. */
export default function NotFoundSection() {
  return (
    <section className="flex min-h-[36rem] items-center justify-center bg-background px-6 py-20 text-center">
      <div className="max-w-lg">
        <p className="bg-gradient-to-b from-foreground to-foreground/10 bg-clip-text text-[8rem] font-black leading-none tracking-tighter text-transparent">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">This page took a wrong turn</h1>
        <p className="mt-3 text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist or has moved. Try searching, or head back home.</p>
        <form className="relative mx-auto mt-8 max-w-sm" action="#">
          <label htmlFor="nf-search" className="sr-only">Search</label>
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input id="nf-search" type="search" placeholder="Search the site…" className="h-11 w-full rounded-xl border bg-background pl-9 pr-3 text-sm" />
        </form>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#" className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background">
            <ArrowLeft className="size-4" /> Back home
          </a>
          <a href="#" className="inline-flex h-10 items-center rounded-full border px-5 text-sm font-medium hover:bg-accent">Contact support</a>
        </div>
      </div>
    </section>
  );
}
