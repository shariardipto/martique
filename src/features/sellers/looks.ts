import { avatarAt } from "@/lib/avatars";

/** So many avatars also stand in for creators without a picture: the first ones in lib/avatars.ts. */
const FACES = 8;

interface Someone {
  slug: string;
  image?: string | null;
}

const ownFace = (slug: string) => [...slug].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7) % FACES;

/**
 * Which avatar a creator is drawn as: the one they chose, or else one that comes from the address of the shop, so it's the same on every page and
 * wherever they stand in a row. If two creators who are shown together would look the same, one of them gets the next free face.
 */
export function facesOf(stores: Someone[]): (store: Someone) => number {
  const faces = new Map<string, number>();
  const chosen = stores.map(({ image }) => avatarAt(image)).filter((face) => face >= 0 && face < FACES);
  for (const slug of stores.filter(({ image }) => avatarAt(image) < 0).map((store) => store.slug).sort()) {
    let face = ownFace(slug);
    const taken = new Set([...chosen, ...faces.values()]);
    while (taken.size < FACES && taken.has(face)) face = (face + 1) % FACES;
    faces.set(slug, face);
  }
  return ({ slug, image }) => (avatarAt(image) >= 0 ? avatarAt(image) : (faces.get(slug) ?? ownFace(slug)));
}
