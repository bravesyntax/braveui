import type { ReactNode } from "react";

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="ml-3.5 space-y-8 border-l pl-8 [counter-reset:step]">{children}</ol>;
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li className="relative [counter-increment:step] before:absolute before:-left-[2.85rem] before:flex before:size-7 before:items-center before:justify-center before:rounded-full before:border before:bg-background before:font-mono before:text-xs before:content-[counter(step)]">
      <h3 className="mb-3 pt-0.5 font-medium">{title}</h3>
      {children}
    </li>
  );
}
