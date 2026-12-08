"use client";

import { useEffect, useRef } from "react";

/**
 * A crosshair cursor: a small square that trails the pointer and
 * expands into a labelled box over anything with `data-cursor="label"`.
 * Only on fine pointers; touch devices keep the native behaviour.
 */
export default function Cursor() {
  const box = useRef<HTMLDivElement | null>(null);
  const label = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = box.current!;
    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-live");
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      const text = t?.dataset.cursor ?? "";
      el.classList.toggle("is-hover", Boolean(t));
      el.classList.toggle("is-label", Boolean(text));
      if (label.current) label.current.textContent = text;
    };
    const leave = () => el.classList.remove("is-live");
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");

    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div ref={box} className="cursor" aria-hidden="true">
      <span className="cursor-box" />
      <span ref={label} className="cursor-label" />
    </div>
  );
}
