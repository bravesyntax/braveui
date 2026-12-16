import type { MetadataRoute } from "next";
import { flatNav, mainNav } from "@/config/docs";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set(["/", "/about", ...mainNav.map((n) => n.href), ...flatNav.map((n) => n.href)]);
  return [...paths]
    .filter((p) => p.startsWith("/"))
    .map((p) => ({
      url: `${siteConfig.url}${p === "/" ? "" : p}`,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : p.startsWith("/components/") ? 0.7 : 0.8,
    }));
}
