import { notFound } from "next/navigation";
import { blockLoaders } from "@/__registry__/blocks";
import { blocks } from "@/registry/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return blocks.map((b) => ({ name: b.name }));
}

export const metadata = { robots: { index: false } };

/** Bare page used inside the block preview iframes. */
export default async function BlockView({ params }: PageProps<"/view/[name]">) {
  const { name } = await params;
  const load = blockLoaders[name];
  if (!load) notFound();
  const { default: Block } = await load();
  return <Block />;
}
