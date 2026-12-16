import { TextHighlight } from "@/registry/brave/text-highlight";

export default function TextHighlightDemo() {
  return (
    <p className="max-w-2xl text-center text-3xl font-semibold leading-snug tracking-tight md:text-4xl">
      Websites that <TextHighlight>win customers</TextHighlight>, not just{" "}
      <TextHighlight variant="underline" color="#a78bfa" delay={0.8}>
        compliments
      </TextHighlight>
      .
    </p>
  );
}
