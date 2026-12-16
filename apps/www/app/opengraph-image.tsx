import { ogImage, ogSize } from "@/lib/og";
import { blocks, registry } from "@/registry/meta";

export const alt = "Brave Syntax UI — open-source React components by Brave Syntax";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Open source · by Brave Syntax",
    title: "Ship interfaces that feel alive.",
    subtitle: `${registry.length} animated components and ${blocks.length} page blocks for React, Tailwind CSS and Motion.`,
  });
}
