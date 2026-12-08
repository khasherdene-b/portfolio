import type { CSSProperties } from "react";

const STARS = [
  [8, 14],
  [22, 30],
  [35, 9],
  [61, 18],
  [74, 7],
  [88, 26],
  [93, 58],
  [5, 62],
  [16, 84],
  [82, 80],
  [48, 6],
  [67, 88],
  [28, 52],
  [95, 40],
] as const;

/** Night sky, an envelope; on play the flap opens and the letter rises with 2027. */
export function LetteryCover() {
  return (
    <div className="relative size-full overflow-hidden bg-[linear-gradient(160deg,var(--lettery-night),var(--lettery-night-2))]">
      {STARS.map(([x, y], i) => (
        <span
          key={`${x}-${y}`}
          className="absolute size-[3px] animate-pulse rounded-full bg-white/80"
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              animationDelay: `${(i % 5) * 0.4}s`,
            } as CSSProperties
          }
        />
      ))}
      <span className="absolute top-[12%] right-[10%] aspect-square w-[9%] rounded-full bg-[var(--lettery-paper)] shadow-[0_0_24px_6px_rgb(251_246_234/0.25)]" />

      <div className="absolute top-[58%] left-1/2 aspect-[3/2] w-[46%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out [perspective:800px] play:translate-y-[-38%]">
        {/* back */}
        <div className="absolute inset-0 rounded-md bg-[color-mix(in_oklab,var(--lettery-gold)_40%,var(--lettery-night))]" />
        {/* letter */}
        <div className="absolute inset-x-[7%] top-[5%] bottom-[8%] z-[2] flex flex-col items-center justify-center gap-[6%] rounded-sm bg-[var(--lettery-paper)] text-[var(--lettery-ink)] shadow transition-transform delay-300 duration-700 ease-out play:-translate-y-[62%]">
          <span className="text-[clamp(14px,4.6cqw,28px)] font-bold leading-none tracking-tight text-[var(--lettery-mandarin)] [text-shadow:0_2px_0_color-mix(in_oklab,var(--lettery-mandarin)_55%,black)]">
            2027
          </span>
          <span className="h-[3px] w-3/5 rounded bg-current opacity-15" />
          <span className="h-[3px] w-2/5 rounded bg-current opacity-15" />
        </div>
        {/* pocket */}
        <div className="absolute inset-0 z-[3] rounded-md bg-[linear-gradient(165deg,color-mix(in_oklab,var(--lettery-paper)_86%,var(--lettery-gold)),color-mix(in_oklab,var(--lettery-paper)_66%,var(--lettery-gold)))] [clip-path:polygon(0_0,50%_54%,100%_0,100%_100%,0_100%)]" />
        {/* flap */}
        <div className="absolute inset-x-0 top-0 z-[4] h-[56%] origin-top bg-[color-mix(in_oklab,var(--lettery-paper)_70%,var(--lettery-gold))] drop-shadow transition-[transform,z-index] duration-500 [clip-path:polygon(0_0,100%_0,50%_100%)] play:z-[1] play:[transform:rotateX(180deg)]" />
        {/* seal */}
        <span className="absolute top-[56%] left-1/2 z-[5] size-[15%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff3,transparent),var(--lettery-gold)] shadow-md ring-2 ring-black/10 transition-transform duration-300 play:scale-0" />
      </div>
    </div>
  );
}
