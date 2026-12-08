"use client";

import { useEffect, useRef, useState } from "react";
import Clock from "@/components/Clock";
import { ArrowUpRight } from "@/components/Icons";
import Scramble from "@/components/Scramble";
import { SITE } from "@/lib/content";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#systems", label: "Systems" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement | null>(null);
  const header = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      bar.current?.style.setProperty("transform", `scaleX(${p})`);
      header.current?.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header ref={header} className="nav">
      <div className="nav-row">
        <a href="#top" className="nav-mark" aria-label="Back to top" data-scramble-host>
          <span className="nav-mark-box">SQ</span>
          <Scramble text="OWAIS.DEV" className="nav-mark-text" />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} data-scramble-host>
              <span className="nav-num">0{i + 1}</span>
              <Scramble text={l.label.toUpperCase()} />
            </a>
          ))}
        </nav>

        <div className="nav-meta">
          <span className="nav-time">
            KLB <Clock zone={SITE.timezone} /> IST
          </span>
          <a className="nav-cta" href={`mailto:${SITE.email}`} title={SITE.email} data-scramble-host>
            <Scramble text="CONNECT" />
            <ArrowUpRight size={13} />
          </a>
        </div>

        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <div className="nav-progress" aria-hidden="true">
        <div ref={bar} />
      </div>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <ul>
          {LINKS.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
              <a href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                <span className="nav-num">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-foot">
          <a href={`mailto:${SITE.email}`} tabIndex={open ? 0 : -1}>
            {SITE.email}
          </a>
          <span>
            KLB <Clock zone={SITE.timezone} /> IST
          </span>
        </div>
      </div>
    </header>
  );
}
