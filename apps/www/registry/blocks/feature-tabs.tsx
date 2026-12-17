"use client";

import { BarChart3, Layers, MessageSquare, Zap } from "lucide-react";
import { useState } from "react";

const tabs = [
  { icon: Zap, title: "Automations", body: "Trigger follow-ups, reminders and invoices automatically when a customer takes action.", color: "from-emerald-500 to-teal-600" },
  { icon: MessageSquare, title: "Inbox", body: "WhatsApp, email and website chats in one shared inbox your whole team can answer from.", color: "from-sky-500 to-indigo-600" },
  { icon: BarChart3, title: "Reports", body: "See which pages bring enquiries and which campaigns turn them into paying customers.", color: "from-amber-500 to-orange-600" },
  { icon: Layers, title: "Integrations", body: "Connect payments, calendars and your CRM in a couple of clicks — no developer needed.", color: "from-fuchsia-500 to-rose-600" },
];

/** Vertical feature tabs with a large visual panel that changes with the selection. */
export default function FeatureTabs() {
  const [active, setActive] = useState(0);
  const tab = tabs[active]!;
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">One platform. Every part of the customer journey.</h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div role="tablist" aria-orientation="vertical" className="grid gap-2">
            {tabs.map((t, i) => (
              <button
                key={t.title}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`rounded-2xl border p-5 text-left transition-colors ${active === i ? "bg-card shadow-sm" : "border-transparent hover:bg-muted/50"}`}
              >
                <span className="flex items-center gap-3 font-medium">
                  <t.icon className="size-5" /> {t.title}
                </span>
                {active === i && <span className="mt-2 block text-sm text-muted-foreground">{t.body}</span>}
              </button>
            ))}
          </div>
          <div role="tabpanel" className={`relative min-h-80 overflow-hidden rounded-3xl bg-gradient-to-br ${tab.color} p-8 text-white`}>
            <tab.icon className="size-10 opacity-90" />
            <p className="mt-6 max-w-sm text-2xl font-semibold leading-snug">{tab.body}</p>
            <div className="absolute -bottom-10 -right-10 grid w-72 grid-cols-3 gap-3 opacity-40">
              {Array.from({ length: 9 }, (_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-white/40" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
