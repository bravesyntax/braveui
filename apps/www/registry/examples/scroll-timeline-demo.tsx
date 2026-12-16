import { ScrollTimeline } from "@/registry/brave/scroll-timeline";

export default function ScrollTimelineDemo() {
  return (
    <ScrollTimeline
      className="py-6"
      entries={[
        { label: "Step 01", title: "Discovery", content: "Goals, audience and a written brief before any work starts." },
        { label: "Step 02", title: "Design", content: "High-fidelity designs and a clickable prototype for sign-off." },
        { label: "Step 03", title: "Development", content: "Clean, tested code on a staging link with weekly updates." },
        { label: "Step 04", title: "Launch", content: "Zero-downtime deploy, documentation and a support window." },
      ]}
    />
  );
}
