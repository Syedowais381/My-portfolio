import Reveal from "@/components/Reveal";
import { EDUCATION, SKILLS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Stack() {
  return (
    <section className="sec" id="stack">
      <div className="wrap">
        <SectionHead num="05" label="Toolkit" title={<>The <span className="red">stack</span></>} />

        <div className="stack">
          {SKILLS.map((g, i) => (
            <Reveal className="stack-row" key={g.group} delay={i * 50}>
              <span className="stack-group">{g.group}</span>
              <div className="stack-items">
                {g.items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="edu">
          <div className="edu-main">
            <span className="sh-num">[EDU]</span>
            <h3>{EDUCATION.degree}</h3>
            <p>{EDUCATION.school}</p>
          </div>
          <div className="edu-side">
            <span className="edu-score">{EDUCATION.score}</span>
            <span>{EDUCATION.period}</span>
          </div>
          <div className="edu-cols">
            <div>
              <h4>Coursework</h4>
              <p>{EDUCATION.coursework.join(" · ")}</p>
            </div>
            <div>
              <h4>Focus</h4>
              <p>{EDUCATION.focus.join(" · ")}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
