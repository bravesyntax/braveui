import { SparklesText } from "@/registry/brave/sparkles-text";

export default function SparklesTextDemo() {
  return (
    <h3 className="text-center text-4xl font-bold tracking-tight md:text-6xl">
      Make it <SparklesText className="text-emerald-500">shine</SparklesText>
    </h3>
  );
}
