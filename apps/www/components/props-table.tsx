import type { PropDoc } from "@/registry/meta";

export function PropsTable({ props }: { props: PropDoc[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Prop</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Default</th>
            <th className="px-4 py-3 font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name} className="border-b last:border-0">
              <td className="whitespace-nowrap px-4 py-3 font-mono text-[13px] text-brand">{p.name}</td>
              <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{p.type}</td>
              <td className="whitespace-nowrap px-4 py-3 font-mono text-[12px]">{p.default ?? "—"}</td>
              <td className="px-4 py-3 text-muted-foreground">{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
