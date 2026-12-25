"use client";

import { BitCase, FoldBody, GlowBulb, TubeHead } from "./friends";
import { Art, Claw, Face, Glove, Hose, Limb, own, Shoe, type ArtProps, type Mouth } from "./kit";

export { BitCase, FoldBody, GlowBulb, TubeHead };

/* The four who run the shop: Fold the folder, Bit the floppy disk, Glow the bulb and Tube the robot. */

/** Fold waves. */
export const Fold = ({ mouth = "open", ...props }: ArtProps & { mouth?: Mouth }) => (
  <Art box="0 0 220 232" {...props}>
    <Limb d="M80 180v34M120 180v34" color="#ffb640" />
    <Shoe x={78} y={220} />
    <Shoe x={122} y={220} flip />
    <Limb d="M28 132q-20 10-14 34" color="#ffb640" />
    <Glove x={14} y={178} turn={190} />
    <g style={own("wave 1.8s ease-in-out infinite", "10% 95%")}>
      <Limb d="M172 128q22-10 20-42" color="#ffb640" />
      <Glove x={192} y={74} />
    </g>
    <FoldBody mouth={mouth} look={mouth === "sad" ? [-1, 4] : undefined} />
  </Art>
);

/** Fold looks for something. */
export const FoldSearching = (props: ArtProps) => (
  <Art box="0 0 330 250" {...props}>
    <Limb d="M80 180v44M120 180v44" color="#ffb640" />
    <Shoe x={78} y={232} />
    <Shoe x={122} y={232} flip />
    <Limb d="M28 132q-22 16-8 38" color="#ffb640" />
    <Glove x={24} y={180} turn={150} />
    <FoldBody look={[4, 0]} />
    <Limb d="M172 134q22 26 52 14" color="#ffb640" />
    <g style={own("sway 4s ease-in-out infinite", "15% 90%")}>
      <path d="M228 150l24-30" strokeWidth={19} />
      <path d="M228 150l24-30" strokeWidth={13} stroke="#8f8bc8" />
      <circle cx={275} cy={86} r={44} fill="url(#orange)" />
      <circle cx={275} cy={86} r={32} fill="#cfe3f5" />
      <path d="M255 82q4-16 20-18M291 98q-4 8-12 10" stroke="#fff" strokeWidth={6} />
      <Glove x={228} y={150} turn={30} />
    </g>
  </Art>
);

/** Bit, an old floppy disk, as a part of a bigger drawing. */
export const BitBody = ({ look = [-2, 1] }: { look?: [number, number] }) => (
  <>
    <Limb d="M84 168v36M124 168v36" color="#8f8bc8" />
    <Shoe x={82} y={210} color="url(#pink)" />
    <Shoe x={126} y={210} flip color="url(#pink)" />
    <Limb d="M38 108q-24-6-22-40" color="#8f8bc8" />
    <Glove x={16} y={56} flip />
    <Limb d="M170 116q22 12 18 34" color="#8f8bc8" />
    <Glove x={188} y={164} turn={180} flip />
    <BitCase look={look} />
  </>
);

export const Bit = (props: ArtProps) => (
  <Art box="0 0 210 220" {...props}>
    <BitBody />
  </Art>
);

/** Glow, who always has an idea. */
export const Glow = (props: ArtProps) => (
  <Art box="0 0 200 230" {...props}>
    <g stroke="#ffb640" strokeWidth={6} style={own("twinkle 2.6s ease-in-out infinite")}>
      <path d="M100 4v14M34 30l10 11M166 30l-10 11M8 90h14M192 90h-14" />
    </g>
    <Limb d="M86 182v28M114 182v28" color="#cbc2b3" />
    <Shoe x={84} y={216} color="url(#violet)" />
    <Shoe x={116} y={216} flip color="url(#violet)" />
    <Limb d="M48 120q-26 4-28 28" color="#ffb640" />
    <Glove x={19} y={158} turn={190} />
    <Limb d="M152 120q28-2 28-34" color="#ffb640" />
    <Glove x={180} y={74} />
    <GlowBulb />
  </Art>
);

/** Tube, the robot who answers questions. */
export const Tube = (props: ArtProps) => (
  <Art box="0 0 420 330" {...props}>
    <Hose d="M126 176C60 190 90 300 44 262S48 176 22 150" />
    <Claw x={22} y={146} turn={-110} color="url(#orange)" />
    <Hose d="M294 176c62 6 40 100 82 84s-6-84 24-130" />
    <g style={own("sway 5s ease-in-out infinite", "20% 90%")}>
      <Claw x={401} y={126} turn={-70} color="url(#orange)" />
    </g>
    <path d="M164 214h92l12 72q2 12-10 12h-96q-12 0-10-12z" fill="url(#orange)" />
    <rect x={182} y={232} width={56} height={36} rx={6} fill="url(#cream)" />
    <path d="M192 258v-8M203 258v-16M214 258v-11M225 258v-19" stroke="#5a57ab" strokeWidth={6} />
    <path d="M176 298v14h-22M244 298v14h22" strokeWidth={17} />
    <path d="M176 298v14h-22M244 298v14h22" strokeWidth={10} stroke="#cbc2b3" />
    <TubeHead mouth="open" look={[0, 2]} />
  </Art>
);

export type Mood = "hello" | "listen" | "think" | "done" | "sorry";

const mouths: Record<Mood, Mouth> = { hello: "open", listen: "smile", think: "oh", done: "open", sorry: "sad" };

/** Tube behind its desk. The bottom of the drawing is the top of the desk, and one claw holds on to it. `reading` says how far along a line it reads, from 0 to 1. */
export const TubeAtDesk = ({ mood, reading, ...props }: ArtProps & { mood: Mood; reading: number }) => {
  const look: Record<Mood, [number, number]> = { hello: [1, 2], listen: [reading * 8 - 4, 4], think: [3, -4], done: [2, 4], sorry: [-1, 4] };
  return (
    <Art box="0 0 420 268" {...props}>
      <Hose d="M132 190C70 168 34 184 42 244" />
      <Claw x={42} y={250} turn={90} color="url(#orange)" />
      <Hose d="M290 188c60 20 74 38 92 6s-12-50 8-84" />
      <g style={own("sway 5s ease-in-out infinite", "20% 90%")}>
        <Claw x={391} y={106} turn={-74} color="url(#orange)" />
      </g>
      <path d="M166 214h88l10 57H156z" fill="url(#orange)" />
      <rect x={181} y={226} width={58} height={36} rx={6} fill="url(#cream)" />
      {[8, 16, 11, 19].map((tall, i) => (
        <path key={tall} d={`M${193 + i * 11} 254v-${tall}`} stroke="#5a57ab" strokeWidth={6} style={mood === "think" ? own(`bar ${0.5 + i * 0.12}s ${-i * 0.2}s ease-in-out infinite`, "50% 100%") : undefined} />
      ))}
      <g key={mood === "done" ? "hop" : "still"} style={mood === "done" ? { animation: "hop 700ms ease-out" } : undefined}>
        <TubeHead mouth={mouths[mood]} look={look[mood]} busy={mood === "think"} />
      </g>
    </Art>
  );
};

/** A small planet that likes being looked at. */
export const Planet = (props: ArtProps) => {
  const ring = (side: 0 | 1) => {
    const d = `M8 90A107 30 0 0 ${side} 222 90`;
    return (
      <g transform="rotate(-22 115 90)" strokeLinecap="butt">
        <path d={d} strokeWidth={19} />
        <path d={d} strokeWidth={13} stroke="#fbbdd3" />
        <path d={d} strokeWidth={2} />
      </g>
    );
  };
  return (
    <Art box="0 0 230 180" {...props}>
      {ring(1)}
      <circle cx={115} cy={88} r={63} fill="url(#violet)" />
      <path d="M71 62q14-24 38-26" stroke="#d7d4f2" strokeWidth={7} />
      <circle cx={150} cy={128} r={8} fill="#8f8bc8" strokeWidth={2.4} />
      <circle cx={84} cy={128} r={5} fill="#8f8bc8" strokeWidth={2.4} />
      <Face x={115} y={72} look={[3, 3]} />
      {ring(0)}
    </Art>
  );
};
