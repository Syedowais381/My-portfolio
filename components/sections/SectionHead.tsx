import Reveal from "@/components/Reveal";
import Scramble from "@/components/Scramble";

type Props = { num: string; label: string; title: React.ReactNode; aside?: React.ReactNode };

export default function SectionHead({ num, label, title, aside }: Props) {
  return (
    <Reveal className="sh">
      <div className="sh-top">
        <span className="sh-num">[{num}]</span>
        <Scramble text={label.toUpperCase()} className="sh-label" onView onHover={false} />
        <span className="sh-rule" aria-hidden="true" />
        {aside ? <span className="sh-aside">{aside}</span> : null}
      </div>
      <h2 className="sh-title">{title}</h2>
    </Reveal>
  );
}
