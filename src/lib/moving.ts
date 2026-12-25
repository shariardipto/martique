/**
 * For each of these parts of the page, the elements that move by themselves, to let exactly these rest while nobody sees them (`data-still` and
 * `data-parked` in globals.css). One CSS rule for everything in a part would make the browser go through hundreds of elements each time.
 * What moves with the scrolling isn't in the list. It stands still anyway.
 * Asks the document and not the parts: that would make the browser work out the parts it leaves out.
 */
export function movingIn(parts: Element[]) {
  const found = parts.map((): Element[] => []);
  if (parts.length)
    for (const { timeline, effect } of document.getAnimations()) {
      const one = timeline === document.timeline && effect instanceof KeyframeEffect ? effect.target : null;
      if (one) found[parts.findIndex((part) => part.contains(one))]?.push(one);
    }
  return found;
}
