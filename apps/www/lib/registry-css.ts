import type { RegistryEntry } from "@/registry/meta";

type Rules = Record<string, unknown>;

const toCss = (obj: Rules, indent = "  "): string =>
  Object.entries(obj)
    .map(([k, v]) =>
      typeof v === "string" ? `${indent}${k}: ${v};` : `${indent}${k} {\n${toCss(v as Rules, indent + "  ")}\n${indent}}`,
    )
    .join("\n");

/** CSS a user must add to their global stylesheet when installing manually. */
export function manualCss(entry: RegistryEntry) {
  const parts: string[] = [];
  if (entry.theme) {
    parts.push(`@theme inline {\n${Object.entries(entry.theme).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`);
  }
  for (const [k, v] of Object.entries(entry.css ?? {})) parts.push(`${k} {\n${toCss(v as Rules)}\n}`);
  return parts.join("\n\n");
}

export const pascal = (name: string) => name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());
