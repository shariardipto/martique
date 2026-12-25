/** The avatars to choose from, drawn in components/art/avatars.tsx. The first eight are also the faces of creators without a picture. */
export const avatars = [
  { id: "curls", label: "Curls and round glasses" },
  { id: "beanie", label: "Beanie and moustache" },
  { id: "long", label: "Long hair and earrings" },
  { id: "quiff", label: "Quiff and headphones" },
  { id: "scarf", label: "Headscarf" },
  { id: "beard", label: "Big beard" },
  { id: "bun", label: "Bun and freckles" },
  { id: "cap", label: "Cap" },
  { id: "bob", label: "Bob with a star clip" },
  { id: "puffs", label: "Two hair puffs" },
  { id: "turban", label: "Turban and beard" },
  { id: "astronaut", label: "Astronaut" },
  { id: "cat", label: "Cat" },
  { id: "panda", label: "Panda" },
  { id: "frog", label: "Frog with a crown" },
  { id: "octopus", label: "Octopus" },
  { id: "fold", label: "Fold the folder" },
  { id: "bit", label: "Bit the floppy disk" },
  { id: "glow", label: "Glow the light bulb" },
  { id: "tube", label: "Tube the robot" },
] as const;

export type AvatarId = (typeof avatars)[number]["id"];

/** What is saved as the picture of a person. Without a domain, so it still works when the site moves. */
export const avatarUrl = (id: AvatarId) => `/avatars/${id}.svg`;

const urls = avatars.map(({ id }) => avatarUrl(id));

/** The place of a picture in the list above, or -1 when it's a photo or nothing. */
export const avatarAt = (image?: string | null) => urls.indexOf(image ?? "");

export const isAvatar = (image?: string | null) => avatarAt(image) >= 0;

export const photoOf = (image?: string | null) => (image && !isAvatar(image) ? image : null);

/** What somebody new gets. They can change it in their profile. */
export const randomAvatar = () => urls[Math.floor(Math.random() * urls.length)]!;
