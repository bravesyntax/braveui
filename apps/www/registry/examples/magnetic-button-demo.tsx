import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/registry/brave/magnetic-button";

export default function MagneticButtonDemo() {
  return (
    <MagneticButton>
      Hover me <ArrowRight className="size-4" />
    </MagneticButton>
  );
}
