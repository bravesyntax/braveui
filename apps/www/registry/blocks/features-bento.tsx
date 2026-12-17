import { BarChart3, Globe, Lock, MessageCircle, Smartphone, Zap } from "lucide-react";

const features = [
  { icon: Zap, title: "Blazing fast", body: "Static-first pages that load in under a second on 4G.", span: "md:col-span-2", accent: "from-emerald-500/20" },
  { icon: Smartphone, title: "Mobile-first", body: "Designed on a phone, then scaled up.", span: "", accent: "from-cyan-500/20" },
  { icon: MessageCircle, title: "One-tap contact", body: "WhatsApp and call buttons where customers look.", span: "", accent: "from-violet-500/20" },
  { icon: Globe, title: "SEO ready", body: "Clean markup, metadata and sitemaps from day one.", span: "", accent: "from-amber-500/20" },
  { icon: Lock, title: "Secure by default", body: "HTTPS, backups and updates handled for you.", span: "", accent: "from-rose-500/20" },
  { icon: BarChart3, title: "Analytics that matter", body: "See enquiries, not just page views.", span: "md:col-span-2", accent: "from-sky-500/20" },
];

/** A six-tile feature bento with gradient accents. */
export default function FeaturesBento() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-emerald-500">Features</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Everything a modern website needs</h2>
          <p className="mt-4 text-muted-foreground">Built in, not bolted on. No plugins to babysit.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {features.map(({ icon: Icon, title, body, span, accent }) => (
            <div key={title} className={`group relative overflow-hidden rounded-2xl border bg-card p-6 ${span}`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${accent} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="relative">
                <span className="flex size-10 items-center justify-center rounded-xl border bg-background">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
