import Image from "next/image";
import HeroName from "@/components/HeroName";
import { ArrowDown, ArrowUpRight } from "@/components/Icons";
import { HERO_STATS, SITE } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-meta intro" style={{ "--d": "0ms" } as React.CSSProperties}>
          <span>
            <i className="live-dot" /> Software Engineer — open to SWE roles
          </span>
          <span className="hide-sm">Backend · Integrations · Automation</span>
          <span className="hide-sm">{SITE.location}</span>
        </div>

        <div className="hero-stage">
          <HeroName lines={[SITE.first, SITE.last]} />

          <figure className="hero-photo intro-photo">
            <Image
              src="/photos/desk-red.jpg"
              alt="Syed Owais Quadri at his desk, thinking in front of a screen full of code"
              width={1100}
              height={1956}
              priority
              sizes="(max-width: 800px) 44vw, 22vw"
            />
            <figcaption>
              <span>FIG.01</span>
              <span>DEBUGGING, PROBABLY</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero-foot">
          <p className="hero-intro intro" style={{ "--d": "650ms" } as React.CSSProperties}>
            I engineer <em>backend systems</em>, API integrations and the automation that runs between
            them. Currently building client portals and CRM pipelines at <strong>Flobotify</strong>.
          </p>

          <ul className="hero-stats">
            {HERO_STATS.map((s, i) => (
              <li key={s.label} className="intro" style={{ "--d": `${750 + i * 90}ms` } as React.CSSProperties}>
                <span className="hero-stat-v">{s.value}</span>
                <span className="hero-stat-l">{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="hero-cta intro" style={{ "--d": "1000ms" } as React.CSSProperties}>
            <a href="#work" className="btn btn-red" data-cursor="WORK">
              See the work <ArrowDown size={16} />
            </a>
            <a href={`mailto:${SITE.email}`} className="btn btn-line">
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
