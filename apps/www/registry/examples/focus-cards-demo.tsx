import { FocusCards } from "@/registry/brave/focus-cards";

const cards = [
  { title: "Forest at dawn", background: "linear-gradient(135deg,#064e3b,#10b981 60%,#a7f3d0)" },
  { title: "Ocean drift", background: "linear-gradient(135deg,#0c4a6e,#0ea5e9 60%,#bae6fd)" },
  { title: "Violet hour", background: "linear-gradient(135deg,#2e1065,#8b5cf6 60%,#ddd6fe)" },
  { title: "Desert sun", background: "linear-gradient(135deg,#7c2d12,#f97316 60%,#fed7aa)" },
  { title: "Rose garden", background: "linear-gradient(135deg,#831843,#ec4899 60%,#fbcfe8)" },
  { title: "Night city", background: "linear-gradient(135deg,#020617,#334155 60%,#94a3b8)" },
];

export default function FocusCardsDemo() {
  return <FocusCards cards={cards} className="max-w-4xl" />;
}
