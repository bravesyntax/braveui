"use client";

import { Check } from "lucide-react";
import { useState } from "react";

const plans = [
  { name: "Starter", monthly: 0, yearly: 0, desc: "For side projects and trying things out.", features: ["3 projects", "Community support", "Basic analytics"], cta: "Start free" },
  { name: "Pro", monthly: 19, yearly: 15, desc: "For freelancers and growing teams.", features: ["Unlimited projects", "Priority support", "Advanced analytics", "Custom domains"], cta: "Go Pro", featured: true },
  { name: "Business", monthly: 49, yearly: 39, desc: "For companies that need more control.", features: ["Everything in Pro", "SSO & audit logs", "Dedicated manager", "99.9% uptime SLA"], cta: "Contact sales" },
];

/** Three-tier pricing table with a monthly / yearly toggle. */
export default function PricingToggle() {
  const [yearly, setYearly] = useState(true);
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, honest pricing</h2>
          <p className="mt-4 text-muted-foreground">Agreed up front. No surprise invoices.</p>
          <div role="group" aria-label="Billing period" className="mt-8 inline-flex rounded-full border bg-muted/50 p-1 text-sm">
            {[false, true].map((y) => (
              <button
                key={String(y)}
                onClick={() => setYearly(y)}
                aria-pressed={yearly === y}
                className={`rounded-full px-4 py-1.5 transition-colors ${yearly === y ? "bg-background font-medium shadow-sm" : "text-muted-foreground"}`}
              >
                {y ? "Yearly" : "Monthly"}
                {y && <span className="ml-1.5 rounded-full bg-emerald-500/15 px-1.5 text-xs text-emerald-600 dark:text-emerald-400">-20%</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-8 ${p.featured ? "border-emerald-500/60 shadow-xl shadow-emerald-500/10 lg:scale-[1.03]" : ""}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-medium text-white">Most popular</span>
              )}
              <h3 className="font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">${yearly ? p.yearly : p.monthly}</span>
                <span className="text-sm text-muted-foreground">/ month</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="size-4 text-emerald-500" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex h-11 items-center justify-center rounded-xl text-sm font-medium ${p.featured ? "bg-emerald-500 text-white hover:bg-emerald-500/90" : "border hover:bg-accent"}`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
