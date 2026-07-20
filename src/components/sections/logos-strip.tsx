"use client";

// Infinite marquee — right-to-left endless loop of client/employer names.
// Duplicates the list once so the wrap is seamless at translateX(-50%).
// Pauses on hover.

const logos = [
  "Lumex Agency",
  "Fanza Tech",
  "Apex Media Masters",
  "Nova Pixels",
  "Earendel Artists",
  "Seerendipity",
  "Omakase Music",
  "See RS",
  "Nxt Armor",
  "Blue Sky Puppies",
  "Exclusive Men's Spa"
] as const;

export function LogosStrip() {
  const doubled = [...logos, ...logos];
  return (
    <section className="relative border-y border-border/70 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-12 items-center gap-6">
          <p className="col-span-12 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:col-span-3">
            Shipped with
          </p>

          <div className="col-span-12 relative sm:col-span-9 overflow-hidden">
            {/* fade masks on the edges */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent"
            />

            <div className="logos-marquee flex w-max items-center gap-12">
              {doubled.map((l, i) => (
                <span
                  key={`${l}-${i}`}
                  className="shrink-0 font-serif text-xl text-foreground/70 transition-colors hover:text-foreground sm:text-2xl"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes logosScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .logos-marquee {
          animation: logosScroll 38s linear infinite;
          will-change: transform;
        }
        .logos-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .logos-marquee { animation: none; }
        }
      `}</style>
    </section>
  );
}
