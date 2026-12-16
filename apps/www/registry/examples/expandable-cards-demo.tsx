import { Code, PenTool, Rocket, Search } from "lucide-react";
import { ExpandableCards } from "@/registry/brave/expandable-cards";

export default function ExpandableCardsDemo() {
  return (
    <ExpandableCards
      className="max-w-4xl"
      cards={[
        { title: "Discovery", description: "Goals, audience and a written brief.", background: "linear-gradient(160deg,#064e3b,#10b981)", icon: <Search className="size-5" /> },
        { title: "Design", description: "High-fidelity designs and a prototype.", background: "linear-gradient(160deg,#1e1b4b,#8b5cf6)", icon: <PenTool className="size-5" /> },
        { title: "Development", description: "Clean code on a staging link.", background: "linear-gradient(160deg,#082f49,#0ea5e9)", icon: <Code className="size-5" /> },
        { title: "Launch", description: "Deploy, docs and a support window.", background: "linear-gradient(160deg,#4c0519,#f43f5e)", icon: <Rocket className="size-5" /> },
      ]}
    />
  );
}
