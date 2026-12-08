import Image from "next/image";
import Clock from "@/components/Clock";
import { ArrowUp, ArrowUpRight } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/content";

const WORD = "LET'S BUILD";

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-bg" aria-hidden="true">
        <Image src="/photos/room.jpg" alt="" fill sizes="100vw" />
      </div>
      <div className="wrap">
        <Reveal className="contact-top">
          <span className="sh-num">[06]</span>
          <span>Contact</span>
          <span className="sh-rule" />
          <span>
            <i className="live-dot" /> Replies within a day
          </span>
        </Reveal>

        <Reveal as="h2" className="contact-word">
          <a href={`mailto:${SITE.email}`} aria-label={`Email ${SITE.email}`} data-cursor="SAY HI">
            {WORD.split("").map((c, i) =>
              c === " " ? (
                <span key={i} className="cw-sp"> </span>
              ) : (
                <span key={i} className="cw-ch" style={{ "--i": i } as React.CSSProperties}>
                  <span>{c}</span>
                  <span aria-hidden="true">{c}</span>
                </span>
              ),
            )}
          </a>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-mail">
            <span className="label">Write to</span>
            <a href={`mailto:${SITE.email}`} className="link-under big">
              {SITE.email}
            </a>
          </Reveal>
          <Reveal className="contact-links" delay={80}>
            <span className="label">Elsewhere</span>
            <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={SITE.socials.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={SITE.socials.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={14} />
            </a>
            <a href={SITE.socials.resume} target="_blank" rel="noreferrer">
              Résumé (PDF) <ArrowUpRight size={14} />
            </a>
          </Reveal>
          <Reveal className="contact-local" delay={160}>
            <span className="label">Local time</span>
            <span className="contact-clock">
              <Clock zone={SITE.timezone} />
            </span>
            <span>{SITE.location} · IST (UTC+5:30)</span>
          </Reveal>
        </div>

        <div className="foot">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span className="hide-sm">Designed & built by me · Next.js on Vercel</span>
          <a href="#top" className="foot-top">
            Top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
