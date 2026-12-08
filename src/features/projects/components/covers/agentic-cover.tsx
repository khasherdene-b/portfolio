const STEPS = [
  { cmd: "/spec", out: "spec.md" },
  { cmd: "/scope", out: "scope.md" },
  { cmd: "/implement", out: "6 files changed" },
  { cmd: "/test", out: "24 passed" },
  { cmd: "/review", out: "approved" },
] as const;

/** A terminal; on play each pipeline stage runs and ticks off in turn. */
export function AgenticCover() {
  return (
    <div className="flex size-full items-center justify-center bg-[radial-gradient(ellipse_at_top,var(--primary-glow),transparent_70%)] p-[7%]">
      <div className="w-full overflow-hidden rounded-lg border border-white/10 bg-[var(--term-bg)] font-mono text-[10px] leading-[1.9] text-[var(--term-fg)] shadow-xl sm:text-[11px]">
        <div className="flex items-center gap-1.5 bg-[var(--term-bar)] px-3 py-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="ml-2 text-[9px] text-white/40">~/repo — claude</span>
        </div>
        <ol className="px-3 py-2">
          {STEPS.map((s, i) => (
            <li
              key={s.cmd}
              className="flex justify-between gap-3 opacity-35 transition-opacity duration-300 play:opacity-100"
              style={{ transitionDelay: `${i * 260}ms` }}
            >
              <span>
                <span className="text-primary">›</span> {s.cmd}
              </span>
              <span className="flex items-center gap-1.5 text-white/50">
                {s.out}
                <span
                  className="scale-0 text-primary transition-transform duration-200 play:scale-100"
                  style={{ transitionDelay: `${i * 260 + 180}ms` }}
                >
                  ✓
                </span>
              </span>
            </li>
          ))}
          <li className="mt-0.5">
            <span className="text-primary">›</span>{" "}
            <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-pulse bg-[var(--term-fg)]" />
          </li>
        </ol>
      </div>
    </div>
  );
}
