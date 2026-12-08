import Reveal from "@/components/Reveal";
import { EXPERIENCE } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <SectionHead
          num="02"
          label="Experience"
          title={<>Where I&rsquo;ve <span className="red">shipped</span></>}
          aside={`${EXPERIENCE.length} entries`}
        />

        <ol className="xp">
          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={job.company} className="xp-row" delay={i * 60}>
              <div className="xp-when">
                <span>{job.period}</span>
                {job.status === "current" ? (
                  <span className="xp-live">
                    <i className="live-dot" /> Active
                  </span>
                ) : null}
              </div>
              <div className="xp-main">
                <h3 className="xp-co">{job.company}</h3>
                <p className="xp-role">{job.role}</p>
                <ul className="xp-points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="tags">
                  {job.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
              <span className="xp-idx" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
