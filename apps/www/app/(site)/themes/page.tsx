import type { Metadata } from "next";
import { ThemeGenerator } from "@/components/theme-generator";

export const metadata: Metadata = {
  title: "Themes",
  description: "Pick a brand colour and radius, preview it live, and copy the CSS variables for your project.",
};

export default function ThemesPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-14 md:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-brand">Themes</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Make it your brand.</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Choose a colour and a radius, see it applied live in light and dark mode, then copy four CSS variables. That&apos;s
          the whole theming story.
        </p>
      </div>
      <div className="mt-12">
        <ThemeGenerator />
      </div>
    </div>
  );
}
