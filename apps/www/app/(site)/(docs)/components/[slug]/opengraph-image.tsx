import { ogImage, ogSize } from "@/lib/og";
import { categories, getEntry, registry } from "@/registry/meta";

export const alt = "Brave Syntax UI component";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return registry.map((r) => ({ slug: r.name }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry(slug);
  return ogImage({
    eyebrow: entry ? categories[entry.category].title : "Component",
    title: entry?.title ?? "Component",
    subtitle: entry?.description ?? "",
  });
}
