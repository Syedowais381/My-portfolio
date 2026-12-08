"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  "init runtime ........ ok",
  "mount /work ......... ok",
  "connect pipelines ... ok",
  "render owais.dev",
];

/** Short boot sequence on first load, then a split-shutter exit. */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const count = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("booted")) {
      // the inline script in layout already added `booted skip-boot`, which hides this overlay
      document.documentElement.classList.add("booted", "skip-boot");
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      if (count.current) count.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("booted", "1");
        setDone(true);
        document.documentElement.classList.add("booted");
        window.setTimeout(() => setGone(true), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div className={`boot ${done ? "is-done" : ""}`} aria-hidden="true">
      <div className="boot-shutter boot-shutter-top" />
      <div className="boot-shutter boot-shutter-bot" />
      <div className="boot-inner">
        <ul className="boot-lines">
          {LINES.map((line, i) => (
            <li key={line} style={{ "--i": i } as React.CSSProperties}>
              <span className="boot-prompt">&gt;</span> {line}
            </li>
          ))}
        </ul>
        <div className="boot-count">
          <span ref={count}>000</span>
          <i>%</i>
        </div>
      </div>
    </div>
  );
}
