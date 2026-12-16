"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { cn } from "@/lib/utils";

export interface TextScrambleProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Total duration of the decode in ms. */
  duration?: number;
  /** Characters used while scrambling. */
  characters?: string;
  /** Re-run the effect on hover. */
  scrambleOnHover?: boolean;
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]=+*#";

export function TextScramble({
  text,
  as: Tag = "span",
  className,
  duration = 900,
  characters = DEFAULT_CHARS,
  scrambleOnHover = true,
}: TextScrambleProps) {
  const [output, setOutput] = useState(text);
  const frame = useRef(0);
  const ref = useRef<HTMLElement>(null);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOutput(text);
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(progress * text.length);
      setOutput(
        text
          .split("")
          .map((ch, i) =>
            i < revealed || ch === " " ? ch : characters[Math.floor(Math.random() * characters.length)],
          )
          .join(""),
      );
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        run();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <Tag
      ref={ref}
      aria-label={text}
      onMouseEnter={scrambleOnHover ? run : undefined}
      className={cn("inline-block font-mono tabular-nums", className)}
    >
      <span aria-hidden>{output}</span>
    </Tag>
  );
}
