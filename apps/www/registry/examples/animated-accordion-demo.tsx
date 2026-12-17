import { AnimatedAccordion } from "@/registry/brave/animated-accordion";

export default function AnimatedAccordionDemo() {
  return (
    <AnimatedAccordion
      className="max-w-xl"
      items={[
        { title: "Is it accessible?", content: "Yes. It uses buttons with aria-expanded and labelled regions, and works with the keyboard." },
        { title: "Can I open several at once?", content: "Pass the multiple prop and each panel toggles independently." },
        { title: "Does it respect reduced motion?", content: "Motion follows the user's reduced-motion preference automatically." },
      ]}
    />
  );
}
