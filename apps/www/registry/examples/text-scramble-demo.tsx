import { TextScramble } from "@/registry/brave/text-scramble";

export default function TextScrambleDemo() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <TextScramble as="h3" text="BRAVE </SYNTAX>" className="text-4xl font-bold tracking-tight md:text-6xl" />
      <p className="text-sm text-muted-foreground">Hover the text to decode it again.</p>
    </div>
  );
}
