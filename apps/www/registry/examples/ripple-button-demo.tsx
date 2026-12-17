import { RippleButton } from "@/registry/brave/ripple-button";

export default function RippleButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <RippleButton>Click me</RippleButton>
      <RippleButton className="bg-emerald-600 text-white hover:bg-emerald-600/90">Save changes</RippleButton>
    </div>
  );
}
