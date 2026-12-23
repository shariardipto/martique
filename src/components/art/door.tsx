import { cn } from "@/lib/utils";
import { Art, CREAM, Glove, Limb, lips, Pupil, Shoe, type ArtProps } from "./kit";
import { FoldBody, GlowBulb } from "./people";

/*
 * The door of the shop, on the login and register pages. The two friends there answer to the form next to them, without
 * any code: `typing:`, `shy:`, `peek:`, `wrong:` and `inside:` are in globals.css. Every part that moves is a picture of its own.
 */

const SPRING = "ease-[cubic-bezier(0.3,1.5,0.5,1)]";
const layer = "absolute inset-0 size-full";

/** Eyes and mouth. The eyes follow the text: down to the form on phones, to the right on computers. `--read` is how far the line is, from 0 to 1. */
const Looks = ({ box, x, y }: { box: string; x: number; y: number }) => (
  <>
    <Art
      box={box}
      className={cn(
        layer,
        "translate-x-[0.9%] translate-y-[0.4%] transition-[translate] duration-200",
        "typing:max-lg:[translate:calc(var(--read,0)*2.6%-1.3%)_1.6%] typing:lg:[translate:calc(var(--read,0)*1.5%+0.4%)_0.5%]",
      )}
    >
      {[-13, 13].map((side) => (
        <g key={side} transform={`translate(${x + side} ${y})`}>
          <Pupil />
        </g>
      ))}
    </Art>
    {(["open", "sad"] as const).map((mouth) => (
      <Art key={mouth} box={box} className={cn(layer, mouth === "sad" ? "invisible wrong:visible" : "wrong:invisible")}>
        <g transform={`translate(${x} ${y})`}>{lips[mouth]}</g>
      </Art>
    ))}
  </>
);

const FOLD = "0 0 220 232";
const arm = cn(layer, "transition-[rotate,visibility] duration-[380ms]", SPRING);

/** Fold at the door. He waves, reads along, and holds his hands in front of his eyes at the password. */
export const Doorman = ({ className }: ArtProps) => (
  <div aria-hidden className={cn("pointer-events-none max-lg:animate-[appear_700ms_cubic-bezier(0.3,1.4,0.5,1)]", className)}>
    <div className="relative aspect-[220/232] wrong:animate-[shake_520ms_ease-in-out] inside:animate-[hop_600ms_ease-out_2]">
      <Art box={FOLD} className={layer}>
        <Limb d="M80 180v34M120 180v34" color="#ffb640" />
        <Shoe x={78} y={220} />
        <Shoe x={122} y={220} flip />
      </Art>
      {/* The arm that waves */}
      <Art box={FOLD} className={cn(layer, "origin-[78%_55%] animate-[wave_900ms_500ms_ease-in-out_3] transition-[visibility] delay-[380ms] shy:invisible shy:delay-0")}>
        <Limb d="M172 128q22-10 20-42" color="#ffb640" />
        <Glove x={192} y={74} />
      </Art>
      <Art box={FOLD} className={layer}>
        <FoldBody look={null} mouth={null} />
      </Art>
      <Looks box={FOLD} x={100} y={128} />
      {/* The hands in front of the eyes. They hang down until they are needed. */}
      <Art box={FOLD} className={cn(arm, "origin-[13.6%_57.8%] rotate-[125deg] shy:rotate-0 peek:rotate-[34deg]")}>
        <Limb d="M30 134q2 34 46 10" color="#ffb640" />
        <g transform="translate(83 138) scale(1.3)">
          <Glove x={0} y={0} turn={10} />
        </g>
      </Art>
      <Art box={FOLD} className={cn(arm, "invisible origin-[77.3%_57.8%] rotate-[-125deg] shy:visible shy:rotate-0")}>
        <Limb d="M170 134q-2 34-46 10" color="#ffb640" />
        <g transform="translate(118 138) scale(1.3)">
          <Glove x={0} y={0} turn={-10} flip />
        </g>
      </Art>
    </div>
  </div>
);

const GLOW = "0 0 200 230";

/** Glow, behind something you may read. At the password he goes down behind it. */
export const GlowBehind = ({ className }: ArtProps) => (
  <div aria-hidden className={cn("pointer-events-none animate-[appear_700ms_cubic-bezier(0.3,1.4,0.5,1)]", className)}>
    <div className={cn("relative aspect-[200/230] transition-[translate] duration-[380ms] shy:translate-y-[27%] peek:translate-y-[9%] wrong:animate-[shake_520ms_ease-in-out] inside:animate-[hop_600ms_ease-out_2]", SPRING)}>
      <Art box={GLOW} className={layer}>
        <path d="M100 4v14M34 30l10 11M166 30l-10 11M8 90h14M192 90h-14" stroke="#ffb640" strokeWidth={6} />
        <GlowBulb look={null} mouth={null} />
      </Art>
      <Looks box={GLOW} x={100} y={92} />
    </div>
  </div>
);

/** His legs, from under what he holds. */
export const GlowLegs = (props: ArtProps) => (
  <Art box="0 0 100 70" {...props}>
    <Limb d="M33-30v82M67-30v82" color="#cbc2b3" />
    <Shoe x={31} y={58} color="url(#violet)" />
    <Shoe x={69} y={58} flip color="url(#violet)" />
  </Art>
);

/** A hand that holds the left side of something. */
export const Holding = (props: ArtProps) => (
  <Art box="0 0 44 44" {...props}>
    <Glove x={13} y={22} turn={84} />
  </Art>
);

/** The striped awning over the door, with its shadow. */
export const Awning = (props: ArtProps) => (
  <Art box="0 0 540 62" {...props}>
    <path d="M22 10h496v44H22z" fill="#2e2c2f" fillOpacity={0.13} stroke="none" />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={i} d={`M${2 + i * 59.6} 24L${(16 + i * 56.4).toFixed(1)} 2h56.4L${(61.6 + i * 59.6).toFixed(1)} 24v6q0 22-29.8 22t-29.8-22z`} fill={i % 2 ? CREAM : "#ff8a57"} />
    ))}
  </Art>
);
