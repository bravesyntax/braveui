import { Clock, Mail, MapPin } from "lucide-react";

/** Contact form with an info column. Wire the form to your own endpoint. */
export default function ContactSection() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s build something together</h2>
          <p className="mt-4 max-w-md text-muted-foreground">Tell us a little about your project. We reply within one business day.</p>
          <ul className="mt-10 space-y-5 text-sm">
            {[
              { icon: Mail, label: "Email", value: "hello@yourbrand.com" },
              { icon: MapPin, label: "Studio", value: "Your city, Your country" },
              { icon: Clock, label: "Hours", value: "Mon–Sat, 10am–7pm" },
            ].map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex size-10 items-center justify-center rounded-xl border"><Icon className="size-4" /></span>
                <span>
                  <span className="block text-xs text-muted-foreground">{label}</span>
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <form className="grid gap-4 rounded-2xl border bg-card p-6 sm:grid-cols-2 sm:p-8" action="#">
          {[
            { id: "c-name", label: "Name", type: "text" },
            { id: "c-email", label: "Email", type: "email" },
          ].map((f) => (
            <div key={f.id} className="grid gap-1.5">
              <label htmlFor={f.id} className="text-sm font-medium">{f.label}</label>
              <input id={f.id} type={f.type} className="h-10 rounded-lg border bg-background px-3 text-sm" />
            </div>
          ))}
          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="c-budget" className="text-sm font-medium">Budget</label>
            <select id="c-budget" className="h-10 rounded-lg border bg-background px-3 text-sm">
              <option>Under $1k</option>
              <option>$1k – $5k</option>
              <option>$5k+</option>
            </select>
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="c-msg" className="text-sm font-medium">Project details</label>
            <textarea id="c-msg" rows={4} className="rounded-lg border bg-background px-3 py-2 text-sm" />
          </div>
          <button className="h-11 rounded-xl bg-foreground text-sm font-medium text-background sm:col-span-2">Send message</button>
        </form>
      </div>
    </section>
  );
}
