export type ObjectKind = "browser" | "tiles" | "brackets" | "poster" | "frame" | "book" | "slides";

export interface AssetType {
  slug: string;
  name: string;
  hue: number;
  object: ObjectKind;
}

/** The seven shelves of the display case, in turning order. */
export const assetTypes: AssetType[] = [
  { slug: "website-templates", name: "Website templates", hue: 195, object: "browser" },
  { slug: "ui-kits", name: "UI kits", hue: 145, object: "tiles" },
  { slug: "e-books", name: "E-books", hue: 95, object: "book" },
  { slug: "graphics", name: "Graphics", hue: 50, object: "poster" },
  { slug: "illustrations", name: "Illustrations", hue: 15, object: "frame" },
  { slug: "source-code", name: "Source code", hue: 300, object: "brackets" },
  { slug: "presentations", name: "Presentations", hue: 255, object: "slides" },
];
