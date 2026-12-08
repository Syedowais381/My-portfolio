import Image from "next/image";
import AutoVideo from "@/components/AutoVideo";
import { ArrowUpRight } from "@/components/Icons";
import ProjectIndex from "@/components/ProjectIndex";
import Reveal from "@/components/Reveal";
import { PROJECTS, SIDE_PROJECTS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Work() {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <SectionHead
          num="03"
          label="Selected work"
          title={<>Systems, not <span className="red">screenshots</span></>}
          aside="2025 — 2026"
        />

        <div className="cases">
          {PROJECTS.map((p, i) => (
            <article className={`case ${i % 2 ? "case-flip" : ""}`} key={p.slug}>
              <Reveal className="case-media">
                <div className="frame" data-cursor={p.live ? "VISIT" : p.video ? "DEMO" : undefined}>
                  <span className="frame-bar">
                    <i />
                    <i />
                    <i />
                    <em>{p.slug}.{p.video ? "mp4" : "app"}</em>
                  </span>
                  <div className="frame-view">
                    {p.video ? (
                      <AutoVideo src={p.video} label={`${p.name} demo`} />
                    ) : p.image ? (
                      p.live ? (
                        <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>
                          <Image src={p.image} alt={`${p.name} screenshot`} width={1280} height={800} sizes="(max-width: 900px) 92vw, 52vw" />
                        </a>
                      ) : (
                        <Image src={p.image} alt={`${p.name} screenshot`} width={1280} height={800} sizes="(max-width: 900px) 92vw, 52vw" />
                      )
                    ) : null}
                  </div>
                </div>
              </Reveal>

              <div className="case-body">
                <Reveal className="case-head">
                  <span className="case-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="case-kind">
                      {p.kind} <span>· {p.year}</span>
                    </p>
                    <h3 className="case-name">{p.name}</h3>
                  </div>
                </Reveal>
                <Reveal as="p" className="case-sum" delay={60}>
                  {p.summary}
                </Reveal>
                <Reveal className="case-metrics" delay={120}>
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <span>{m.value}</span>
                      <small>{m.label}</small>
                    </div>
                  ))}
                </Reveal>
                <Reveal delay={160}>
                  <ul className="case-points">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {p.live ? (
                    <a className="link-under" href={p.live} target="_blank" rel="noreferrer">
                      Live site <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                </Reveal>
              </div>
            </article>
          ))}
        </div>

        <Reveal className="more-head">
          <span className="sh-num">[+]</span>
          <span>Also built</span>
        </Reveal>
        <ProjectIndex items={SIDE_PROJECTS} />
      </div>
    </section>
  );
}
