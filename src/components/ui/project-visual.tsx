type Pattern = "grid" | "rings" | "lines" | "dots";

const patternBySlug: Record<string, Pattern> = {
  fintrack: "grid",
  "edge-ai-search": "rings",
  "realtime-collab": "lines",
  "devtool-cli": "dots"
};

export function ProjectVisual({
  slug,
  label,
  className = ""
}: {
  slug: string;
  label?: string;
  className?: string;
}) {
  const pattern = patternBySlug[slug] ?? "grid";

  return (
    <div className={`relative overflow-hidden rounded-md border border-border/70 bg-card ${className}`}>
      <svg
        viewBox="0 0 600 340"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id={`g-${slug}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="hsl(var(--accent))" stopOpacity="0.18" />
            <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="hsl(var(--muted))" />
        <rect width="600" height="340" fill={`url(#g-${slug})`} />
        {pattern === "grid" && <GridPattern />}
        {pattern === "rings" && <RingsPattern />}
        {pattern === "lines" && <LinesPattern />}
        {pattern === "dots" && <DotsPattern />}
      </svg>
      {label && (
        <div className="absolute bottom-3 left-3 rounded border border-border/70 bg-background/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
          {label}
        </div>
      )}
    </div>
  );
}

function GridPattern() {
  const lines = [];
  for (let i = 0; i <= 600; i += 30) {
    lines.push(<line key={`v${i}`} x1={i} y1="0" x2={i} y2="340" stroke="hsl(var(--border))" strokeWidth="0.6" />);
  }
  for (let i = 0; i <= 340; i += 30) {
    lines.push(<line key={`h${i}`} x1="0" y1={i} x2="600" y2={i} stroke="hsl(var(--border))" strokeWidth="0.6" />);
  }
  return (
    <>
      {lines}
      <rect x="120" y="80" width="180" height="120" fill="hsl(var(--accent))" fillOpacity="0.15" stroke="hsl(var(--accent))" strokeWidth="1" />
      <rect x="320" y="160" width="200" height="100" fill="hsl(var(--accent))" fillOpacity="0.08" stroke="hsl(var(--accent))" strokeWidth="0.8" />
    </>
  );
}

function RingsPattern() {
  const rings = [40, 80, 120, 160, 200, 240];
  return (
    <g transform="translate(300 170)">
      {rings.map((r, i) => (
        <circle
          key={r}
          r={r}
          cx="0"
          cy="0"
          fill="none"
          stroke="hsl(var(--accent))"
          strokeOpacity={0.4 - i * 0.05}
          strokeWidth="0.8"
        />
      ))}
      <circle r="6" fill="hsl(var(--accent))" />
    </g>
  );
}

function LinesPattern() {
  const out = [];
  for (let i = 0; i < 30; i++) {
    out.push(
      <line
        key={i}
        x1="0"
        y1={i * 12}
        x2="600"
        y2={i * 12 + (i % 2 === 0 ? -20 : 20)}
        stroke="hsl(var(--accent))"
        strokeOpacity={0.08 + (i % 4) * 0.04}
        strokeWidth="0.8"
      />
    );
  }
  return <>{out}</>;
}

function DotsPattern() {
  const dots = [];
  for (let x = 30; x < 600; x += 24) {
    for (let y = 30; y < 340; y += 24) {
      const d = Math.hypot(x - 300, y - 170);
      const op = Math.max(0, 1 - d / 220);
      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={1.5}
          fill="hsl(var(--accent))"
          fillOpacity={op * 0.7}
        />
      );
    }
  }
  return <>{dots}</>;
}
