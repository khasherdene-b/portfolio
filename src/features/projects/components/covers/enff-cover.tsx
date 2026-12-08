const GRADES = [
  { label: "Again", color: "var(--enff-again)" },
  { label: "Hard", color: "var(--enff-hard)" },
  { label: "Good", color: "var(--enff-good)" },
  { label: "Easy", color: "var(--enff-easy)" },
] as const;

/** A study card: on play it flips to the Mongolian meaning and the grade buttons slide up. */
export function EnffCover() {
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-[7%] overflow-hidden bg-[linear-gradient(160deg,var(--enff-bg),var(--enff-bg-2))] px-[8%]">
      {/* unit progress */}
      <div className="absolute top-[9%] inset-x-[8%] flex items-center gap-2 font-mono text-[10px] text-white/55">
        <span>Unit 4</span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-[55%] rounded-full bg-[var(--enff-accent)] transition-[width] duration-700 play:w-[60%]" />
        </span>
        <span className="tabular-nums">12/20</span>
      </div>

      <div className="mt-[6%] aspect-[16/9] w-[62%] [perspective:900px]">
        <div className="relative size-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] play:[transform:rotateY(180deg)]">
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-[var(--enff-card)] text-[var(--enff-ink)] shadow-lg [backface-visibility:hidden]">
            <span className="absolute top-[8%] right-[6%] rounded bg-[var(--enff-accent)] px-1.5 font-mono text-[9px] text-white">
              C1
            </span>
            <span className="text-[clamp(13px,3.6cqw,22px)] font-semibold tracking-tight">
              serendipity
            </span>
            <span className="mt-1 font-mono text-[10px] opacity-50">
              /ˌser.ənˈdɪp.ə.ti/
            </span>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-[var(--enff-card)] px-[8%] text-center text-[var(--enff-ink)] shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="text-[clamp(13px,3.6cqw,22px)] font-semibold tracking-tight">
              санамсаргүй аз
            </span>
            <span className="mt-1 text-[10px] leading-snug opacity-60">
              finding something good without looking for it
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-1.5">
        {GRADES.map((g, i) => (
          <span
            key={g.label}
            className="translate-y-3 rounded-md px-2 py-1 font-mono text-[9px] font-medium text-white opacity-0 transition-[opacity,transform] duration-300 play:translate-y-0 play:opacity-100"
            style={{
              background: g.color,
              transitionDelay: `${450 + i * 70}ms`,
            }}
          >
            {g.label}
          </span>
        ))}
      </div>
    </div>
  );
}
