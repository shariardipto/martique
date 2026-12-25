import type { ReactNode } from "react";
import { avatars, type AvatarId } from "@/lib/avatars";
import { BitCase, FoldBody, GlowBulb, TubeHead } from "./friends";
import { Art, Face, INK, Limb, Merged, Pupil, type ArtProps } from "./kit";

/*
 * The avatars. They're drawn on 200 by 232, so somebody can also stand behind a counter (see `Keeper` in art/creators.tsx). As a picture you see
 * 168 by 168 of it, mostly in a circle. app/avatars/[file]/route.tsx makes the files that people save as their picture.
 */

const Bust = ({ skin, top }: { skin: string; top: string }) => (
  <>
    <path d="M22 232c0-52 30-66 78-66s78 14 78 66z" fill={top} />
    <path d="M84 136h32v30q-16 14-32 0z" fill={skin} />
    <circle cx={55} cy={108} r={10} fill={skin} />
    <circle cx={145} cy={108} r={10} fill={skin} />
    <path d="M56 96c0-32 18-46 44-46s44 14 44 46c0 36-18 58-44 58S56 132 56 96z" fill={skin} />
  </>
);

interface Drawing {
  /** The colour behind it. */
  wall: string;
  sleeve: string;
  /** The way of the arm that waves, when it doesn't start at a shoulder like that of people. */
  arm?: string;
  art: ReactNode;
}

const drawings: Record<AvatarId, Drawing> = {
  /* Curls and round glasses */
  curls: {
    wall: "orange",
    sleeve: "yellow",
    art: (
      <>
        <Merged line={3} fill="#e8628f" balls={[[58, 62, 24], [82, 38, 24], [116, 36, 25], [144, 62, 24], [152, 96, 20], [48, 96, 20], [50, 128, 17], [150, 128, 17], [100, 70, 40]]} />
        <Bust skin="url(#blue)" top="url(#yellow)" />
        <path d="M74 170q26 22 52 0l6 6q-32 28-64 0z" fill="url(#cream)" />
        <Merged line={3} fill="#e8628f" balls={[[70, 62, 15], [90, 53, 15], [112, 54, 15], [131, 64, 14]]} />
        <path d="M62 54q8-14 22-18M106 26q12-2 20 6" stroke="#fff" strokeWidth={4} strokeOpacity={0.75} />
        <Face x={100} y={106} look={[2, 1]} />
        <g strokeWidth={3.5}>
          <circle cx={86} cy={106} r={16} />
          <circle cx={115} cy={106} r={16} />
          <path d="M70 104l-14-4M131 104l14-4" />
        </g>
      </>
    ),
  },
  /* A beanie and a moustache */
  beanie: {
    wall: "blue",
    sleeve: "green",
    art: (
      <>
        <path d="M50 104c-4-30 8-52 50-52s54 22 50 52l-10 20H60z" fill="url(#slate)" />
        <Bust skin="url(#orange)" top="url(#green)" />
        <path d="M66 176q34 26 68 0l8-6q-6-10-16-10-26 18-52 0-10 0-16 10z" fill="url(#green)" />
        <path d="M80 184v22M120 184v22" stroke="#fff8ec" strokeWidth={4} />
        <path d="M52 78c-2-40 18-58 48-58s50 18 48 58z" fill="url(#yellow)" />
        <path d="M76 26q-10 18-10 42M100 20v48M124 26q10 18 10 42" strokeWidth={2.5} />
        <rect x={46} y={66} width={108} height={22} rx={10} fill="url(#cream)" />
        <path d="M66 68v18M84 68v18M102 68v18M120 68v18M138 68v18" strokeWidth={2.5} />
        <Face x={100} y={110} look={[-2, 1]} />
        <path d="M100 126c-6-7-20-5-26 5 9 4 20 4 26-1 6 5 17 5 26 1-6-10-20-12-26-5z" fill="url(#slate)" />
      </>
    ),
  },
  /* Long hair and earrings */
  long: {
    wall: "green",
    sleeve: "pink",
    art: (
      <>
        <path d="M42 190c-6-40-4-76 2-104C50 52 70 34 100 34s50 18 56 52c6 28 8 64 2 104z" fill="url(#violet)" />
        <Bust skin="url(#yellow)" top="url(#pink)" />
        <path d="M78 168l22 26 22-26" fill="url(#yellow)" />
        <path d="M100 40c-34-2-50 22-50 58 24-4 42-14 54-32 10 16 24 26 46 32 0-36-16-60-50-58z" fill="url(#violet)" />
        <path d="M58 76q8-22 28-28" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
        <Face x={100} y={110} look={[2, 0]} mouth="open" size={0.94} />
        <circle cx={53} cy={126} r={7} fill="url(#orange)" />
        <circle cx={147} cy={126} r={7} fill="url(#orange)" />
      </>
    ),
  },
  /* A quiff and headphones */
  quiff: {
    wall: "yellow",
    sleeve: "blue",
    art: (
      <>
        <Bust skin="url(#pink)" top="url(#blue)" />
        <path d="M100 172v60M76 168q-8 20 8 34M124 168q8 20-8 34" />
        <path d="M56 98c-6-24-4-40 6-48-2-22 26-34 52-28 30 6 40 26 34 40 6 10 4 24-4 36-2-16-8-24-18-26-22 8-46 6-58-2-8 6-11 14-12 28z" fill="url(#slate)" />
        <path d="M74 42q14-12 34-9M84 54q16-6 30-3" stroke="#fff" strokeWidth={4} strokeOpacity={0.45} />
        <path d="M46 100C40 40 66 10 100 10s60 30 54 90" strokeWidth={13} />
        <path d="M46 100C40 40 66 10 100 10s60 30 54 90" stroke="#ffb640" strokeWidth={7} />
        <rect x={36} y={90} width={20} height={38} rx={9} fill="url(#orange)" />
        <rect x={144} y={90} width={20} height={38} rx={9} fill="url(#orange)" />
        <Face x={100} y={110} look={[-3, 0]} />
      </>
    ),
  },
  /* A headscarf */
  scarf: {
    wall: "green",
    sleeve: "blue",
    art: (
      <>
        <Bust skin="url(#orange)" top="url(#blue)" />
        <path d="M100 22c-44 0-64 32-64 74 0 32 2 58-6 84 28 24 112 24 140 0-8-26-6-52-6-84 0-42-20-74-64-74z" fill="url(#violet)" />
        <path d="M58 104c0-36 16-50 42-50s42 14 42 50c0 32-18 52-42 52s-42-20-42-52z" fill="url(#orange)" />
        <path d="M58 100q2-44 42-46 40 2 42 46-8-26-42-27-34 1-42 27z" fill="url(#pink)" />
        <path d="M46 150q22 34 62 32M40 176q40 28 92 8" />
        <path d="M54 62q12-22 34-26" stroke="#fff" strokeWidth={5} strokeOpacity={0.65} />
        <Face x={100} y={110} look={[-2, 1]} mouth="open" size={0.92} />
      </>
    ),
  },
  /* No hair, a big beard */
  beard: {
    wall: "pink",
    sleeve: "orange",
    art: (
      <>
        <Bust skin="url(#green)" top="url(#orange)" />
        <path d="M70 166q30 22 60 0l10 8q-38 32-80 0z" fill="url(#cream)" />
        <path d="M56 84c-2 22 4 34 15 35 8 1 13-9 29-9s21 10 29 9c11-1 17-13 15-35 13 14 11 36 5 50 1 10-6 17-12 19-2 10-11 15-18 15-4 7-13 8-19 3-6 5-15 4-19-3-7 0-16-5-18-15-6-2-13-9-12-19-6-14-8-36 5-50z" fill="url(#violet)" />
        <path d="M80 146q3 9 9 12M100 146v14M120 146q-3 9-9 12" strokeWidth={2.6} />
        <path d="M70 72q8-16 26-18" stroke="#fff" strokeWidth={5} strokeOpacity={0.75} />
        <Face x={100} y={98} look={[3, 0]} mouth="open" size={0.94} />
      </>
    ),
  },
  /* A bun and freckles */
  bun: {
    wall: "blue",
    sleeve: "violet",
    art: (
      <>
        <circle cx={104} cy={30} r={21} fill="url(#orange)" />
        <path d="M92 24q6-8 16-7" stroke="#fff" strokeWidth={4} strokeOpacity={0.75} />
        <path d="M46 118c-8-48 14-74 54-74s62 26 54 74z" fill="url(#orange)" />
        <Bust skin="url(#cream)" top="url(#violet)" />
        <path d="M78 170l22 18 22-18 8 8-18 26-12-14-12 14-18-26z" fill="url(#steel)" />
        <path d="M54 102c-4-38 14-56 46-56s50 18 46 56c-6-20-16-28-30-30-14 10-34 12-46 8-8 4-12 12-16 22z" fill="url(#orange)" />
        <path d="M116 72q12-2 20 8M66 66q8-10 20-13" strokeWidth={2.6} />
        <Face x={100} y={112} look={[2, -1]} />
        <path d="M70 130h.1M77 134h.1M123 134h.1M130 130h.1" strokeWidth={4} stroke="#e25a87" />
        <circle cx={52} cy={126} r={6} fill="url(#yellow)" />
        <circle cx={148} cy={126} r={6} fill="url(#yellow)" />
      </>
    ),
  },
  /* A cap, worn to the side */
  cap: {
    wall: "pink",
    sleeve: "green",
    art: (
      <>
        <path d="M50 108c-6-26 0-48 50-48s56 22 50 48l-10 14H60z" fill="url(#slate)" />
        <Bust skin="url(#violet)" top="url(#green)" />
        <path d="M70 170c-6 14 10 28 30 28s36-14 30-28" fill="url(#cream)" />
        <path d="M52 82c-2-38 18-58 48-58s50 20 48 58z" fill="url(#orange)" />
        <path d="M100 24c-14 12-18 34-18 58M100 24c16 12 20 34 20 58" strokeWidth={2.6} />
        <circle cx={100} cy={23} r={6} fill="url(#yellow)" />
        <path d="M150 74q34 0 36 16-28 8-62 2-40-6-72-2-8-4-6-14 50-8 104-2z" fill="url(#yellow)" />
        <path d="M64 52q8-14 20-18" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
        <Face x={98} y={113} look={[3, 1]} mouth="smile" />
      </>
    ),
  },
  /* A bob with a fringe, and a star in it */
  bob: {
    wall: "violet",
    sleeve: "pink",
    art: (
      <>
        <path d="M46 152c-10-34-16-116 54-118 70 2 64 84 54 118-7 9-24 8-31 0H77c-7 8-24 9-31 0z" fill="url(#green)" />
        <Bust skin="url(#cream)" top="url(#pink)" />
        <path d="M80 172q20 14 40 0" />
        <path d="M54 100c-4-38 12-58 46-58s50 20 46 58c-7-1-11-5-13-12-12 5-54 5-66 0-2 7-6 11-13 12z" fill="url(#green)" />
        <path d="M84 62v24M104 60v28" strokeWidth={2.6} />
        <path d="M60 68q6-14 20-18" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
        <path d="M136 54l5 9 10 1-7 8 2 10-10-4-9 5 1-11-8-7 11-2z" fill="url(#yellow)" />
        <Face x={100} y={113} look={[-2, 1]} mouth="open" size={0.94} />
      </>
    ),
  },
  /* Two hair puffs */
  puffs: {
    wall: "yellow",
    sleeve: "violet",
    art: (
      <>
        <Merged line={3} fill="#4b515f" balls={[[56, 44, 17], [44, 57, 12], [66, 33, 11], [48, 36, 11], [62, 57, 12]]} />
        <Merged line={3} fill="#4b515f" balls={[[144, 44, 17], [156, 57, 12], [134, 33, 11], [152, 36, 11], [138, 57, 12]]} />
        <Bust skin="url(#cocoa)" top="url(#violet)" />
        <path d="M78 168q22 20 44 0l6 8q-28 24-56 0z" fill="url(#yellow)" />
        <path d="M54 98c-4-36 12-56 46-56s50 20 46 56c-4-20-20-32-46-34-26 2-42 14-46 34z" fill="url(#slate)" />
        <path d="M100 42v22" strokeWidth={2.6} />
        <path d="M66 62q8-10 18-12" stroke="#fff" strokeWidth={4} strokeOpacity={0.45} />
        <circle cx={68} cy={57} r={7.5} fill="url(#pink)" />
        <circle cx={132} cy={57} r={7.5} fill="url(#pink)" />
        <Face x={100} y={108} look={[2, 1]} mouth="open" size={0.96} />
        <circle cx={52} cy={125} r={6} fill="url(#yellow)" />
        <circle cx={148} cy={125} r={6} fill="url(#yellow)" />
      </>
    ),
  },
  /* A turban, a beard and a moustache */
  turban: {
    wall: "green",
    sleeve: "blue",
    art: (
      <>
        <Bust skin="url(#cocoa)" top="url(#blue)" />
        <path d="M86 168l14 16 14-16M100 184v48" />
        <path d="M55 98c-3 42 11 68 45 68s48-26 45-68c-4 14-9 20-17 23-8-7-18-9-28-9s-20 2-28 9c-8-3-13-9-17-23z" fill="url(#slate)" />
        <path d="M47 92C36 46 60 16 100 16s64 30 53 76c-14-16-31-23-53-23s-39 7-53 23z" fill="url(#pink)" />
        <path d="M100 69Q66 56 54 40M100 69q34-13 46-29M100 69Q74 40 78 20M100 69q26-29 22-49" strokeWidth={2.6} />
        <path d="M54 62q3-14 13-24" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
        <circle cx={100} cy={62} r={8} fill="url(#yellow)" />
        <Face x={100} y={101} look={[-2, 1]} mouth={null} size={0.94} />
        <path d="M100 119c-6-7-19-5-25 5 9 4 19 4 25-1 6 5 16 5 25 1-6-10-19-12-25-5z" fill="url(#slate)" />
        <path d="M91 135q9 8 18 0" stroke="#fff8ec" />
      </>
    ),
  },
  /* An astronaut */
  astronaut: {
    wall: "slate",
    sleeve: "steel",
    art: (
      <>
        <path d="M14 232c0-54 34-68 86-68s86 14 86 68z" fill="url(#cream)" />
        <path d="M22 86h16v36H22q-6 0-6-6V92q0-6 6-6zM178 86h-16v36h16q6 0 6-6V92q0-6-6-6z" fill="url(#orange)" />
        <circle cx={100} cy={98} r={71} fill="url(#cream)" />
        <path d="M54 164q46 22 92 0l5 11q-51 26-102 0z" fill="url(#orange)" />
        <rect x={42} y={48} width={116} height={102} rx={48} fill="#5a57ab" />
        <path d="M62 108c-6-30 6-48 38-48s44 18 38 48z" fill="url(#orange)" />
        <path d="M66 102c0-22 12-34 34-34s34 12 34 34c0 28-14 42-34 42s-34-14-34-42z" fill="url(#yellow)" />
        <path d="M65 98c0-22 12-34 36-34 22 0 34 12 34 34-14-3-24-9-30-19-10 11-24 18-40 19z" fill="url(#orange)" />
        <Face x={100} y={109} look={[2, -1]} mouth="open" size={0.82} />
        <path d="M54 92q3-24 22-33" stroke="#fff" strokeWidth={6} strokeOpacity={0.9} />
        <path d="M144 122q-4 10-12 15" stroke="#fff" strokeWidth={5} strokeOpacity={0.7} />
      </>
    ),
  },
  /* A cat with a bell */
  cat: {
    wall: "blue",
    sleeve: "orange",
    art: (
      <>
        <path d="M26 232c0-46 24-64 74-64s74 18 74 64z" fill="url(#orange)" />
        <path d="M70 232c0-28 8-42 30-42s30 14 30 42z" fill="url(#cream)" />
        <path d="M38 106C34 82 34 54 42 30c2-6 8-6 12-1l20 21q26-8 52 0l20-21c4-5 10-5 12 1 8 24 8 52 4 76-4 36-28 54-62 54s-58-18-62-54z" fill="url(#orange)" />
        <path d="M49 68q-3-14 1-26l13 14q-9 4-14 12zM151 68q3-14-1-26l-13 14q9 4 14 12z" fill="url(#pink)" strokeWidth={2.4} />
        <path d="M100 48v17M86 50l3 12M114 50l-3 12M39 98l13 3M41 113l12 1M161 98l-13 3M159 113l-12 1" strokeWidth={3.4} />
        <path d="M100 116c16-6 34 2 34 16 0 12-14 20-34 20s-34-8-34-20c0-14 18-22 34-16z" fill="url(#cream)" stroke="none" />
        <Face x={100} y={97} look={[2, 1]} mouth={null} size={1.06} />
        <path d="M92 118q8-4 16 0-1 8-8 11-7-3-8-11z" fill="url(#pink)" strokeWidth={2.6} />
        <path d="M100 129q-4 12-15 7M100 129q4 12 15 7" />
        <path d="M56 126l-22-5M57 137l-20 5M144 126l22-5M143 137l20 5" strokeWidth={2.4} />
        <path d="M60 157q40 24 80 0l4 11q-44 26-88 0z" fill="url(#violet)" />
        <circle cx={100} cy={179} r={10} fill="url(#yellow)" />
        <path d="M100 180v5M93 177h14" strokeWidth={2.4} />
      </>
    ),
  },
  /* A panda with a sprout on its head */
  panda: {
    wall: "pink",
    sleeve: "slate",
    art: (
      <>
        <path d="M24 232c0-48 26-66 76-66s76 18 76 66z" fill="url(#slate)" />
        <circle cx={52} cy={56} r={22} fill="url(#slate)" />
        <circle cx={148} cy={56} r={22} fill="url(#slate)" />
        <path d="M100 46q-3-10 0-18" strokeWidth={4} />
        <path d="M100 30Q82 32 76 18q18-6 24 12zM100 30q18 2 24-12-18-6-24 12z" fill="url(#green)" />
        <path d="M34 106c0-40 26-60 66-60s66 20 66 60c0 36-26 56-66 56s-66-20-66-56z" fill="url(#cream)" />
        <path d="M54 74q9-12 24-17" stroke="#fff" strokeWidth={6} />
        <ellipse cx={73} cy={104} rx={17} ry={22} transform="rotate(24 73 104)" fill="url(#slate)" />
        <ellipse cx={127} cy={104} rx={17} ry={22} transform="rotate(-24 127 104)" fill="url(#slate)" />
        {[77, 123].map((x) => (
          <g key={x} transform={`translate(${x} 101)`}>
            <ellipse rx={9.5} ry={12.5} fill="#fff" />
            <g transform="translate(1 1)">
              <Pupil />
            </g>
          </g>
        ))}
        <g fill="#ff7d8f" fillOpacity={0.65} stroke="none">
          <ellipse cx={54} cy={130} rx={8} ry={5} />
          <ellipse cx={146} cy={130} rx={8} ry={5} />
        </g>
        <path d="M91 119q9-5 18 0-1 8-9 11-8-3-9-11z" fill={INK} />
        <path d="M100 130q-4 11-14 7M100 130q4 11 14 7" />
        <path d="M58 158q42 24 84 0l6 13q-48 28-96 0z" fill="url(#yellow)" />
      </>
    ),
  },
  /* A frog who is a prince */
  frog: {
    wall: "violet",
    sleeve: "green",
    art: (
      <>
        <path d="M28 232c0-46 24-62 72-62s72 16 72 62z" fill="url(#green)" />
        <path d="M66 232c0-32 10-46 34-46s34 14 34 46z" fill="url(#yellow)" />
        <path d="M80 64l-6-32 16 12 10-20 10 20 16-12-6 32z" fill="url(#yellow)" />
        <g strokeWidth={6}>
          <circle cx={62} cy={70} r={25} />
          <circle cx={138} cy={70} r={25} />
          <path d="M26 118c0-36 32-52 74-52s74 16 74 52-32 50-74 50-74-14-74-50z" />
        </g>
        <g fill="#b4ca50" stroke="none">
          <circle cx={62} cy={70} r={25} />
          <circle cx={138} cy={70} r={25} />
          <path d="M26 118c0-36 32-52 74-52s74 16 74 52-32 50-74 50-74-14-74-50z" />
        </g>
        <path d="M32 126q10 38 68 38t68-38q-24 18-68 18t-68-18z" fill="#dfe89a" stroke="none" />
        {[62, 138].map((x) => (
          <g key={x} transform={`translate(${x} 71)`}>
            <circle r={16} fill="#fff" />
            <g transform="translate(2 1) scale(1.25)">
              <Pupil />
            </g>
          </g>
        ))}
        <path d="M92 104h.1M108 104h.1" strokeWidth={5} />
        <path d="M56 116q44 38 88 0" strokeWidth={3.6} />
        <path d="M51 119q3-6 9-5M149 119q-3-6-9-5" />
        <g fill="#ff7d8f" fillOpacity={0.7} stroke="none">
          <ellipse cx={46} cy={106} rx={9} ry={6} />
          <ellipse cx={154} cy={106} rx={9} ry={6} />
        </g>
      </>
    ),
  },
  /* An octopus in a sailor's cap */
  octopus: {
    wall: "yellow",
    sleeve: "pink",
    art: (
      <>
        <Limb d="M92 140c0 34-8 58-22 94M108 140c0 34 8 58 22 94M76 136c-2 26-14 42-30 38-10-3-10-15 0-18M124 136c2 26 14 42 30 38 10-3 10-15 0-18M62 124c-6 18-20 26-30 16-7-8 0-19 9-15M138 124c6 18 20 26 30 16 7-8 0-19-9-15" color="#e8628f" width={12} />
        <path d="M60 134C46 120 42 102 42 86 42 52 66 30 100 30s58 22 58 56c0 16-4 34-18 48-14 14-66 14-80 0z" fill="url(#pink)" />
        <path d="M53 84q1-16 9-26" stroke="#fff" strokeWidth={6} />
        <g fill="#d9487b" stroke="none">
          <ellipse cx={143} cy={72} rx={6} ry={8} transform="rotate(-24 143 72)" />
          <ellipse cx={148} cy={90} rx={3.5} ry={4.5} />
          <ellipse cx={132} cy={59} rx={4} ry={3} />
        </g>
        <Face x={100} y={98} look={[2, 0]} mouth="open" size={1.04} />
        <g transform="translate(90 43) rotate(-8) scale(.9)">
          <path d="M-34 2c-10-18 4-28 34-28s44 10 34 28z" fill="url(#cream)" />
          <path d="M-36 0q36 10 72 0v13q-36 10-72 0z" fill="url(#blue)" />
          <circle cy={-26} r={6} fill="url(#orange)" />
        </g>
      </>
    ),
  },
  /* The four who run the shop */
  fold: {
    wall: "violet",
    sleeve: "yellow",
    arm: "M140 118q14 62 54 42",
    art: (
      <g transform="translate(22 14) scale(.82)">
        <Limb d="M76 180v90M116 180v90" color="#ffb640" />
        <FoldBody mouth="open" />
      </g>
    ),
  },
  bit: {
    wall: "orange",
    sleeve: "violet",
    arm: "M140 118q14 62 54 42",
    art: (
      <g transform="translate(11 18) scale(.81)">
        <Limb d="M88 168v100M132 168v100" color="#8f8bc8" />
        <BitCase look={[2, 1]} />
      </g>
    ),
  },
  glow: {
    wall: "blue",
    sleeve: "yellow",
    arm: "M126 118q18 62 68 42",
    art: (
      <g transform="translate(9 6) scale(.91)">
        <path d="M100 2v14M36 26l10 11M164 26l-10 11M12 86h14M188 86h-14" stroke="#fff8ec" strokeWidth={7} />
        <Limb d="M86 182v80M114 182v80" color="#cbc2b3" />
        <GlowBulb mouth="open" />
      </g>
    ),
  },
  tube: {
    wall: "green",
    sleeve: "orange",
    arm: "M130 180q50 26 66-20",
    art: (
      <g transform="translate(-36.5 23) scale(.65)">
        <path d="M150 212h120l16 110H134z" fill="url(#orange)" strokeWidth={4} />
        <g strokeWidth={4}>
          <TubeHead mouth="open" look={[2, 1]} still />
        </g>
      </g>
    ),
  },
};

const at = (index: number) => drawings[avatars[index % avatars.length]!.id];

/** Without a wall behind it. */
export const avatarArt = (index: number) => at(index).art;
/** The arm that waves, and its hand is at 196, 146. */
export const armOf = (index: number) => ({ d: at(index).arm ?? "M168 226q34-22 28-66", color: `url(#${at(index).sleeve})` });

/** An avatar as a picture. `plain`: in front of a grey wall. */
export const AvatarArt = ({ index, plain, bare, className }: ArtProps & { index: number; plain?: boolean; bare?: boolean }) => (
  <Art box="16 14 168 168" className={className}>
    {!bare && (
      <g stroke="none">
        <path d="M-10-10h220v220H-10z" fill={`url(#${plain ? "steel" : at(index).wall})`} />
        {!plain && <circle cx={100} cy={104} r={68} fill="#fff" fillOpacity={0.22} />}
      </g>
    )}
    {at(index).art}
  </Art>
);
