"use client";

import { useEffect, useState } from "react";

/** Live local time in the given IANA zone, e.g. "14:32:07". */
export default function Clock({ zone }: { zone: string }) {
  const [now, setNow] = useState<string>("--:--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [zone]);

  return <span suppressHydrationWarning>{now}</span>;
}
