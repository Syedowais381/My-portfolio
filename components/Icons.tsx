type P = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "square" as const,
  "aria-hidden": true,
});

export const ArrowUpRight = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowDown = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 4v16M5 13l7 7 7-7" />
  </svg>
);

export const ArrowUp = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 20V4M5 11l7-7 7 7" />
  </svg>
);
