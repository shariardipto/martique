/** How many faces there are in components/art/creators.tsx. */
const FACES = 8;

const ownFace = (slug: string) => [...slug].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7) % FACES;

/**
 * Which drawn face a creator without a photo has. It comes from the address of the shop, so it's the same on every page and wherever they stand
 * in a row. If two creators who are shown together would look the same, one of them gets the next free face.
 */
export function facesOf(stores: { slug: string }[]): (slug: string) => number {
  const faces = new Map<string, number>();
  for (const slug of stores.map((store) => store.slug).sort()) {
    let face = ownFace(slug);
    const taken = new Set(faces.values());
    while (taken.size < FACES && taken.has(face)) face = (face + 1) % FACES;
    faces.set(slug, face);
  }
  return (slug) => faces.get(slug) ?? ownFace(slug);
}
