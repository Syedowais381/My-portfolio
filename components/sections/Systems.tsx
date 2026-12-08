import Reveal from "@/components/Reveal";
import { SYSTEMS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Systems() {
  return (
    <section className="sec sec-dark" id="systems">
      <div className="wrap">
        <SectionHead
          num="04"
          label="Automation systems"
          title={<>Pipelines that <span className="red">don&rsquo;t sleep</span></>}
          aside="Client work"
        />
        <Reveal as="p" className="sys-intro">
          The freelance and agency side of what I do: wiring ads, CRMs, scrapers and databases into
          systems that run unattended, with an alarm built in before anything ships.
        </Reveal>

        <div className="sys">
          {SYSTEMS.map((s, i) => (
            <Reveal className="sys-row" key={s.name} delay={i * 70}>
              <div className="sys-info">
                <span className="sys-market">{s.market}</span>
                <h3>{s.name}</h3>
                <span className="sys-result">{s.result}</span>
              </div>
              <div className="pipe" style={{ "--n": s.flow.length, "--o": `${i * -0.9}s` } as React.CSSProperties}>
                <span className="pipe-line" aria-hidden="true">
                  <span className="pipe-packet" />
                </span>
                {s.flow.map((node, j) => (
                  <span className="pipe-node" key={node} style={{ "--j": j } as React.CSSProperties}>
                    <i aria-hidden="true" />
                    <span>{node}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
