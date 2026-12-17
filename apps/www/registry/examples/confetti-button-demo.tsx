import { PartyPopper } from "lucide-react";
import { ConfettiButton } from "@/registry/brave/confetti-button";

export default function ConfettiButtonDemo() {
  return (
    <ConfettiButton>
      <PartyPopper className="size-4" /> Ship it
    </ConfettiButton>
  );
}
