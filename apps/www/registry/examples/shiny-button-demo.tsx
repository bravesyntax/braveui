import { ArrowRight } from "lucide-react";
import { ShinyButton } from "@/registry/brave/shiny-button";

export default function ShinyButtonDemo() {
  return (
    <ShinyButton>
      Get started <ArrowRight className="size-4" />
    </ShinyButton>
  );
}
