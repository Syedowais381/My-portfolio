import { TICKER } from "@/lib/content";

export default function Ticker() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {row.map((t, i) => (
          <span key={i} className={i % 2 ? "outline" : ""}>
            {t}
            <b>/</b>
          </span>
        ))}
      </div>
    </div>
  );
}
