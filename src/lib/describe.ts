export interface Described {
  text: string[];
  lists: { title?: string; items: string[] }[];
}

const bullet = /^[•*–-]\s+(.+)/;

/** Sellers write plain text. This finds the paragraphs in it, and the lists with the short line above them as their title. */
export function describe(text: string): Described {
  const found: Described = { text: [], lists: [] };
  let lines: string[] = [];
  let list: { title?: string; items: string[] } | null = null;
  const endParagraph = () => {
    if (lines.length) found.text.push(lines.join("\n"));
    lines = [];
  };

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const item = bullet.exec(line)?.[1];
    if (item) {
      if (!list) {
        const above = lines.at(-1);
        const title = above && above.length <= 60 && !/[.!?]$/.test(above) ? lines.pop()!.replace(/:$/, "") : undefined;
        endParagraph();
        found.lists.push((list = { title, items: [] }));
      }
      list.items.push(item);
    } else if (line) {
      list = null;
      lines.push(line);
    } else {
      endParagraph();
    }
  }
  endParagraph();
  return found;
}
