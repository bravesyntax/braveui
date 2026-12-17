"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

/** A split-screen sign-in page with social buttons and a password visibility toggle. */
export default function SignInForm() {
  const [show, setShow] = useState(false);
  return (
    <section className="grid min-h-[44rem] bg-background lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="size-7 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600" /> YourBrand
          </a>
          <h1 className="mt-10 text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to continue to your dashboard.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {["Google", "GitHub"].map((p) => (
              <button key={p} type="button" className="h-10 rounded-lg border text-sm font-medium hover:bg-accent">
                {p}
              </button>
            ))}
          </div>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>
          <form className="grid gap-4" action="#">
            <div className="grid gap-1.5">
              <label htmlFor="si-email" className="text-sm font-medium">Email</label>
              <input id="si-email" type="email" autoComplete="email" className="h-10 rounded-lg border bg-background px-3 text-sm" />
            </div>
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="si-pass" className="text-sm font-medium">Password</label>
                <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Forgot password?</a>
              </div>
              <div className="relative">
                <input id="si-pass" type={show ? "text" : "password"} autoComplete="current-password" className="h-10 w-full rounded-lg border bg-background px-3 pr-10 text-sm" />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground"
                >
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="size-4 accent-emerald-500" /> Remember me
            </label>
            <button className="h-10 rounded-lg bg-foreground text-sm font-medium text-background">Sign in</button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here? <a href="#" className="font-medium text-foreground underline underline-offset-4">Create an account</a>
          </p>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-zinc-950 lg:block">
        <div className="absolute -left-20 top-10 size-96 rounded-full bg-emerald-500/40 blur-3xl" />
        <div className="absolute -right-10 bottom-0 size-96 rounded-full bg-cyan-500/30 blur-3xl" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <p className="max-w-md text-2xl font-semibold leading-snug">“Put a short, real quote from a customer here. It's the best thing to read while signing in.”</p>
          <p className="mt-4 text-sm text-zinc-400">Customer name · Company</p>
        </div>
      </div>
    </section>
  );
}
