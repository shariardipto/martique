"use client";

import { Art, Claw, CREAM, Face, Glove, Hose, INK, Limb, own, Shoe, Steam, type ArtProps, type FaceLook, type Mouth } from "./kit";

/* The four who run the shop: Fold the folder, Bit the floppy disk, Glow the bulb and Tube the robot. */

export const FoldBody = ({ mouth, look }: FaceLook) => (
  <>
    <path d="M34 64q0-13 13-13h32q6 0 9 5l8 11h56q13 0 13 13v74q0 13-13 13H47q-13 0-13-13z" fill="url(#orange)" />
    <path d="M52 66l88-10 8 66-88 10z" fill="url(#cream)" />
    <path d="M68 78l50-6M70 90l34-4" strokeWidth={4} stroke="#cbc2b3" />
    <path d="M22 104q-2-13 12-13h131q14 0 12 13l-9 64q-2 13-15 13H46q-13 0-15-13z" fill="url(#yellow)" />
    <path d="M34 102h28" stroke="#fff" strokeWidth={5} />
    <Face x={100} y={128} mouth={mouth} look={look} />
  </>
);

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

/** Bit without arms and legs. */
export const BitCase = ({ look, mouth = "open" }: { look: [number, number]; mouth?: Mouth }) => (
  <>
    <path d="M36 40q0-12 12-12h100l24 24v108q0 12-12 12H48q-12 0-12-12z" fill="url(#violet)" />
    <path d="M66 28h68v38q0 6-6 6H72q-6 0-6-6z" fill="url(#steel)" />
    <rect x={108} y={36} width={15} height={26} rx={3} fill={INK} />
    <path d="M54 172V100q0-8 8-8h84q8 0 8 8v72z" fill="url(#cream)" />
    <Face x={104} y={122} size={0.94} mouth={mouth} look={look} />
  </>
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

/** The bulb of Glow without arms and legs. */
export const GlowBulb = ({ mouth = "open", look }: FaceLook) => (
  <>
    <path d="M100 28q56 0 56 54 0 26-18 44-10 10-10 24H72q0-14-10-24Q44 108 44 82q0-54 56-54z" fill="url(#yellow)" />
    <path d="M62 70q6-22 26-28" stroke="#fff" strokeWidth={7} />
    <Face x={100} y={92} mouth={mouth} look={look} />
    <path d="M72 150h56v10q0 6-6 6H78q-6 0-6-6zM76 166h48v8q0 8-10 8H86q-10 0-10-8z" fill="url(#steel)" />
  </>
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

/** `still`: the lamp on top does not flicker. */
export const TubeHead = ({ busy, still, ...face }: { busy?: boolean; still?: boolean; mouth: Mouth; look: [number, number] }) => (
  <>
    <path d="M190 200h40v16h-40z" fill="url(#steel)" />
    <path d="M210 60V34" strokeWidth={11} />
    <path d="M210 60V34" stroke="#cbc2b3" strokeWidth={5} />
    {busy &&
      [0, 0.6].map((wait) => (
        <circle key={wait} cx={210} cy={26} r={26} stroke="#fbbdd3" strokeWidth={4} style={own(`signal 1.2s ${-wait}s ease-out infinite`)} />
      ))}
    <circle cx={210} cy={26} r={13} fill="url(#pink)" style={still ? undefined : own(`twinkle ${busy ? 0.6 : 2}s ease-in-out infinite`)} />
    <rect x={104} y={100} width={20} height={56} rx={8} fill="url(#steel)" />
    <rect x={296} y={100} width={20} height={56} rx={8} fill="url(#steel)" />
    <rect x={118} y={58} width={184} height={144} rx={30} fill="url(#violet)" />
    <path d="M136 96q2-20 22-22" stroke="#fff" strokeWidth={6} strokeOpacity={0.7} />
    <rect x={138} y={76} width={144} height={104} rx={22} fill="url(#cream)" />
    <Face x={210} y={120} size={1.35} {...face} />
    <circle cx={270} cy={191} r={4} fill="#cbdc5d" strokeWidth={2} />
    <circle cx={254} cy={191} r={4} fill="#ff7d5c" strokeWidth={2} />
  </>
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

/** Bit rides a pencil through space. */
export const PencilRocket = (props: ArtProps) => (
  <Art box="0 0 340 330" {...props}>
    <Steam x={62} y={292} size={2.1} />
    <Steam x={34} y={318} size={1.6} />
    <g transform="rotate(-42 170 170)">
      <path d="M48 170q-34-22-50 4 16 24 50 2z" fill="url(#orange)" style={own("flame .5s ease-in-out infinite", "100% 50%")} />
      <path d="M62 142h18v56H62q-16-28 0-56z" fill="url(#pink)" />
      <path d="M80 142h22v56H80z" fill="url(#steel)" />
      <path d="M87 142v56M95 142v56" strokeWidth={2.4} />
      <path d="M102 142h146v56H102z" fill="url(#yellow)" />
      <path d="M102 160h146M102 180h146" strokeWidth={2.4} />
      <path d="M248 142l60 28-60 28q6-9 0-18.700 6-9.300 0-18.600 6-9.300 0-18.700z" fill="url(#cream)" />
      <path d="M288 160.500l20 9.500-20 9.500q-5-9.500 0-19z" fill={INK} />
      <path d="M92 198l-26 30h50l22-30zM92 142l-26-30h50l22 30z" fill="url(#violet)" />
    </g>
    <g transform="translate(96 44) rotate(8) scale(.72)">
      <Limb d="M80 168q-6 34 14 44M128 168q10 22 26 26" color="#ff8a57" />
      <Shoe x={98} y={218} flip color="url(#violet)" />
      <Shoe x={162} y={198} flip color="url(#violet)" />
      <Limb d="M38 112q-30-10-26-52" color="#ff8a57" />
      <Glove x={12} y={48} flip />
      <Limb d="M170 116q18 14 32 20" color="#ff8a57" />
      <path d="M36 40q0-12 12-12h100l24 24v108q0 12-12 12H48q-12 0-12-12z" fill="url(#pink)" />
      <path d="M66 28h68v38q0 6-6 6H72q-6 0-6-6z" fill="url(#steel)" />
      <rect x={108} y={36} width={15} height={26} rx={3} fill={INK} />
      <path d="M54 172V100q0-8 8-8h84q8 0 8 8v72z" fill={CREAM} />
      <Face x={104} y={122} size={0.94} mouth="open" look={[3, -1]} />
      <Glove x={206} y={138} turn={60} />
    </g>
  </Art>
);
