"use client";

import { useCallback, useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=/<>[]{}01";

type Props = {
  text: string;
  className?: string;
  /** decode once when scrolled into view */
  onView?: boolean;
  /** re-decode when the pointer enters the closest `[data-scramble-host]` (or the text itself) */
  onHover?: boolean;
};

/** Text that "decodes" from random glyphs, left to right. */
export default function Scramble({ text, className, onView = false, onHover = true }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const frame = useRef<number | null>(null);

  const run = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = text;
      return;
    }
    if (frame.current) cancelAnimationFrame(frame.current);
    const total = text.length * 2.2 + 8;
    let tick = 0;
    const step = () => {
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || tick > i * 2.2 + 6) out += ch;
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      node.textContent = out;
      tick++;
      if (tick <= total) frame.current = requestAnimationFrame(step);
      else node.textContent = text;
    };
    step();
  }, [text]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const cleanups: (() => void)[] = [];

    if (onHover) {
      const host = (node.closest("[data-scramble-host]") as HTMLElement | null) ?? node;
      host.addEventListener("mouseenter", run);
      cleanups.push(() => host.removeEventListener("mouseenter", run));
    }
    if (onView) {
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          run();
          io.disconnect();
        }
      });
      io.observe(node);
      cleanups.push(() => io.disconnect());
    }
    return () => {
      cleanups.forEach((fn) => fn());
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [run, onHover, onView]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}
