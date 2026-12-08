import Image from "next/image";
import Reveal from "@/components/Reveal";
import { ABOUT } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead num="01" label="About" title={<>Behind the <span className="red">interface</span></>} />

        <div className="about">
          <Reveal className="about-photo">
            <div className="duo">
              <Image
                src="/photos/headshot-dark.jpg"
                alt="Portrait of Syed Owais Quadri"
                width={1000}
                height={1139}
                sizes="(max-width: 900px) 90vw, 34vw"
              />
            </div>
            <div className="about-tag">
              <span>ID / SOQ-2027</span>
              <span>CSE · PDACE</span>
            </div>
          </Reveal>

          <div className="about-text">
            <Reveal as="p" className="about-lead">
              {ABOUT.lead}
            </Reveal>
            {ABOUT.body.map((p, i) => (
              <Reveal as="p" key={i} delay={80 + i * 70} className="about-body">
                {p}
              </Reveal>
            ))}
            <Reveal delay={260}>
              <dl className="facts">
                {ABOUT.facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
