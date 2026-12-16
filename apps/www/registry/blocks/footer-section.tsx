const columns = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Docs"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Cookies"] },
];

/** A newsletter-ready multi-column footer. */
export default function FooterSection() {
  return (
    <footer className="border-t bg-background px-6 pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <p className="text-lg font-semibold tracking-tight">YourBrand</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">One sentence about what you do and who you do it for.</p>
          <form className="mt-6 flex max-w-sm gap-2" action="#">
            <label htmlFor="footer-email" className="sr-only">Email</label>
            <input id="footer-email" type="email" placeholder="Your email" className="h-10 flex-1 rounded-lg border bg-background px-3 text-sm" />
            <button className="h-10 rounded-lg bg-foreground px-4 text-sm font-medium text-background">Subscribe</button>
          </form>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-medium">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-foreground">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-16 flex max-w-6xl flex-col items-center justify-between gap-4 border-t py-6 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} YourBrand. All rights reserved.</p>
        <p>Made with care.</p>
      </div>
    </footer>
  );
}
