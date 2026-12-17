import { TypingText } from "@/registry/brave/typing-text";

export default function TypingTextDemo() {
  return (
    <p className="text-center text-2xl font-semibold tracking-tight md:text-4xl">
      Brave Syntax UI is{" "}
      <TypingText
        className="text-emerald-500"
        text={["open source.", "accessible.", "copy & paste.", "yours to own."]}
      />
    </p>
  );
}
