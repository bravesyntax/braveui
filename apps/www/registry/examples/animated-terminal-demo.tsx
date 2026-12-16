import { AnimatedTerminal } from "@/registry/brave/animated-terminal";

export default function AnimatedTerminalDemo() {
  return (
    <AnimatedTerminal
      className="max-w-xl"
      loop
      lines={[
        { type: "command", text: "npx shadcn@latest add @bravesyntax/aurora-background" },
        { type: "output", text: "✔ Checking registry.", tone: "muted" },
        { type: "output", text: "✔ Installing dependencies.", tone: "muted" },
        { type: "output", text: "✔ Created 1 file:", tone: "success" },
        { type: "output", text: "  - components/ui/aurora-background.tsx" },
        { type: "command", text: "npm run dev" },
        { type: "output", text: "▲ Ready on http://localhost:3000", tone: "success" },
      ]}
    />
  );
}
