"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface TypingTextProps {
  /** One string, or several to type and delete in a loop. */
  text: string | string[];
  /** Milliseconds per typed character. */
  speed?: number;
  /** Milliseconds per deleted character. */
  deleteSpeed?: number;
  /** Pause after a word is fully typed, in ms. */
  pause?: number;
  loop?: boolean;
  showCursor?: boolean;
  className?: string;
  cursorClassName?: string;
}

export function TypingText({
  text,
  speed = 60,
  deleteSpeed = 30,
  pause = 1400,
  loop = true,
  showCursor = true,
  className,
  cursorClassName,
}: TypingTextProps) {
  const items = Array.isArray(text) ? text : [text];
  const [output, setOutput] = useState("");
  const state = useRef({ item: 0, deleting: false });
  const key = items.join("\u0000");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOutput(items[0] ?? "");
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    let current = "";
    state.current = { item: 0, deleting: false };

    const tick = () => {
      const s = state.current;
      const target = items[s.item] ?? "";
      if (!s.deleting) {
        current = target.slice(0, current.length + 1);
        setOutput(current);
        if (current === target) {
          const last = s.item === items.length - 1;
          if (items.length === 1 || (last && !loop)) return;
          s.deleting = true;
          timer = setTimeout(tick, pause);
          return;
        }
        timer = setTimeout(tick, speed);
      } else {
        current = current.slice(0, -1);
        setOutput(current);
        if (!current) {
          s.deleting = false;
          s.item = (s.item + 1) % items.length;
        }
        timer = setTimeout(tick, deleteSpeed);
      }
    };
    timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, speed, deleteSpeed, pause, loop]);

  return (
    <span className={cn("whitespace-pre-wrap", className)} aria-label={items.join(", ")}>
      <span aria-hidden>{output}</span>
      {showCursor && (
        <span
          aria-hidden
          className={cn(
            "ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-caret bg-current",
            cursorClassName,
          )}
        />
      )}
    </span>
  );
}
