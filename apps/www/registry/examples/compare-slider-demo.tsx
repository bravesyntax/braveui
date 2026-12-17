import { CompareSlider } from "@/registry/brave/compare-slider";

function Mock({ dark }: { dark?: boolean }) {
  return (
    <div className={dark ? "size-full bg-zinc-950 p-6 text-zinc-100" : "size-full bg-white p-6 text-zinc-900"}>
      <div className="flex items-center justify-between">
        <span className="font-semibold">Acme</span>
        <span className={dark ? "rounded-full bg-emerald-400 px-3 py-1 text-xs text-zinc-950" : "rounded-full bg-zinc-900 px-3 py-1 text-xs text-white"}>
          Sign up
        </span>
      </div>
      <h4 className="mt-10 max-w-xs text-2xl font-bold leading-tight">{dark ? "Dark mode, done right." : "Light mode, crisp and clean."}</h4>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className={dark ? "h-16 rounded-lg bg-zinc-800" : "h-16 rounded-lg bg-zinc-100"} />
        ))}
      </div>
    </div>
  );
}

export default function CompareSliderDemo() {
  return <CompareSlider className="max-w-2xl" before={<Mock />} after={<Mock dark />} label="Light versus dark theme" />;
}
