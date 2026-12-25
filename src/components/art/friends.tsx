import { Face, INK, own, type FaceLook, type Mouth } from "./kit";

/* The four who run the shop, without arms and legs. The rest of them is in art/people.tsx. */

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

/** The bulb of Glow without arms and legs. */
export const GlowBulb = ({ mouth = "open", look }: FaceLook) => (
  <>
    <path d="M100 28q56 0 56 54 0 26-18 44-10 10-10 24H72q0-14-10-24Q44 108 44 82q0-54 56-54z" fill="url(#yellow)" />
    <path d="M62 70q6-22 26-28" stroke="#fff" strokeWidth={7} />
    <Face x={100} y={92} mouth={mouth} look={look} />
    <path d="M72 150h56v10q0 6-6 6H78q-6 0-6-6zM76 166h48v8q0 8-10 8H86q-10 0-10-8z" fill="url(#steel)" />
  </>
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
