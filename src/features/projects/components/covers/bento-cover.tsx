import type { CSSProperties } from "react";

/** [x, y, w, h] in %, at rest and while playing. */
type Rect = readonly [number, number, number, number];
const TILES: readonly { rest: Rect; play: Rect; tone: string }[] = [
  { rest: [0, 0, 49, 48], play: [0, 0, 32, 100], tone: "bg-primary/35" },
  { rest: [51, 0, 49, 48], play: [34, 0, 66, 48], tone: "bg-primary/15" },
  { rest: [0, 52, 32, 48], play: [34, 52, 32, 48], tone: "bg-gold/30" },
  { rest: [34, 52, 32, 48], play: [68, 52, 32, 22], tone: "bg-primary/20" },
  { rest: [68, 52, 32, 48], play: [68, 78, 32, 22], tone: "bg-foreground/10" },
];

const toVars = (prefix: string, [x, y, w, h]: Rect) => ({
  [`--${prefix}x`]: `${x}%`,
  [`--${prefix}y`]: `${y}%`,
  [`--${prefix}w`]: `${w}%`,
  [`--${prefix}h`]: `${h}%`,
});

/** This site's own bento grid, which reshuffles its tiles on play. */
export function BentoCover() {
  return (
    <div className="size-full bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] bg-size-[14px_14px] p-[7%]">
      <div className="relative size-full">
        {TILES.map((t, i) => (
          <span
            key={i}
            className={`absolute rounded-md border border-border/70 ${t.tone} top-(--ry) left-(--rx) h-(--rh) w-(--rw) transition-[top,left,width,height] duration-700 ease-[cubic-bezier(.65,0,.35,1)] play:top-(--py) play:left-(--px) play:h-(--ph) play:w-(--pw)`}
            style={
              {
                ...toVars("r", t.rest),
                ...toVars("p", t.play),
                transitionDelay: `${i * 50}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
