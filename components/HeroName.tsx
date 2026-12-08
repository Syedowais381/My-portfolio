"use client";

import { useEffect, useRef } from "react";

type Props = { lines: string[] };

/**
 * The hero name, one span per letter. Letters rise in after boot, and
 * on fine pointers each letter swells along Archivo's width + weight
 * axes as the cursor gets close: the type reacts to you.
 */
export default function HeroName({ lines }: Props) {
  const root = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>(".hn-ch"));
    const current = letters.map(() => 0);
    const target = letters.map(() => 0);
    let centers: { x: number; y: number }[] = [];
    let raf = 0;
    let active = false;

    const measure = () => {
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };

    const onMove = (e: PointerEvent) => {
      if (!centers.length) measure();
      const radius = Math.max(180, window.innerWidth * 0.16);
      letters.forEach((_, i) => {
        const dx = e.clientX - centers[i].x;
        const dy = (e.clientY - centers[i].y) * 1.6;
        const d = Math.sqrt(dx * dx + dy * dy);
        target[i] = Math.max(0, 1 - d / radius);
      });
      if (!active) {
        active = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const onLeave = () => {
      target.fill(0);
    };

    const loop = () => {
      let moving = false;
      letters.forEach((l, i) => {
        current[i] += (target[i] - current[i]) * 0.14;
        if (Math.abs(target[i] - current[i]) > 0.002) moving = true;
        const t = current[i];
        const wdth = 62 + t * 50;
        const wght = 900 - t * 600;
        l.style.fontVariationSettings = `"wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}`;
        l.style.color = t > 0.55 ? "var(--red)" : "";
      });
      if (moving) raf = requestAnimationFrame(loop);
      else {
        active = false;
        measure();
      }
    };

    const host = el.closest(".hero") ?? el;
    host.addEventListener("pointermove", onMove as EventListener);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove as EventListener);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, []);

  let n = 0;
  return (
    <h1 ref={root} className="hn" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="hn-line" key={line} aria-hidden="true">
          {line.split("").map((ch, i) =>
            ch === " " ? (
              <span className="hn-sp" key={i}> </span>
            ) : (
              <span className="hn-mask" key={i}>
                <span className="hn-ch" style={{ "--i": n++ } as React.CSSProperties}>
                  {ch}
                </span>
              </span>
            ),
          )}
        </span>
      ))}
    </h1>
  );
}
