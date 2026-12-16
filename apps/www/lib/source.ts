import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Reads a registry file, e.g. readSource("brave/marquee.tsx"). Pages are statically generated. */
export async function readSource(registryPath: string) {
  const raw = await readFile(join(process.cwd(), "registry", registryPath), "utf8");
  return raw.replace(/\r\n/g, "\n");
}

/** Rewrites internal imports so the snippet matches a user's project after `shadcn add`. */
export function toUserImports(code: string) {
  return code.replace(/@\/registry\/brave\//g, "@/components/ui/");
}
