import { StickyScrollReveal } from "@/registry/brave/sticky-scroll-reveal";

const Visual = ({ from, to, label }: { from: string; to: string; label: string }) => (
  <div className="flex size-full items-center justify-center p-8" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}>
    <span className="text-3xl font-bold text-white">{label}</span>
  </div>
);

export default function StickyScrollRevealDemo() {
  return (
    <StickyScrollReveal
      className="max-w-5xl"
      items={[
        { title: "Collaborate in real time", description: "Everyone sees changes as they happen. No more version-final-final-v2.", visual: <Visual from="#059669" to="#22d3ee" label="Live" /> },
        { title: "Review on staging", description: "Every change gets a preview link you can share with your team or client.", visual: <Visual from="#7c3aed" to="#ec4899" label="Preview" /> },
        { title: "Ship with confidence", description: "Automatic checks for performance, accessibility and SEO before anything goes live.", visual: <Visual from="#ea580c" to="#facc15" label="Ship" /> },
      ]}
    />
  );
}
