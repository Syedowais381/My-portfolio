"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/Icons";

type Item = { name: string; note: string; live: string; image: string };

/** A plain list whose hovered row summons a floating screenshot that follows the cursor. */
export default function ProjectIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);
  const float = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      const tilt = Math.max(-8, Math.min(8, (x - cx) * 0.08));
      if (float.current) float.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className="pidx" onPointerLeave={() => setActive(null)}>
      {items.map((item, i) => (
        <a
          key={item.name}
          className="pidx-row"
          href={item.live}
          target="_blank"
          rel="noreferrer"
          data-cursor="OPEN"
          onPointerEnter={() => setActive(i)}
        >
          <span className="pidx-num">{String(i + 4).padStart(2, "0")}</span>
          <span className="pidx-name">{item.name}</span>
          <span className="pidx-note">{item.note}</span>
          <ArrowUpRight size={22} className="pidx-arrow" />
        </a>
      ))}
      <div ref={float} className={`pidx-float ${active !== null ? "is-on" : ""}`} aria-hidden="true">
        {items.map((item, i) => (
          <Image
            key={item.image}
            src={item.image}
            alt=""
            width={480}
            height={300}
            className={active === i ? "is-on" : ""}
          />
        ))}
      </div>
    </div>
  );
}
