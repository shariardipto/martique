/**
 * The elements in here that move by themselves, to let exactly these rest while nobody sees them (`data-still` and `data-parked` in globals.css).
 * One CSS rule for everything in a part of the page would make the browser go through hundreds of elements each time.
 * What moves with the scrolling isn't in the list. It stands still anyway.
 */
export const movingIn = (part: Element) =>
  part.getAnimations({ subtree: true }).flatMap(({ timeline, effect }) => (timeline === document.timeline && effect instanceof KeyframeEffect && effect.target ? effect.target : []));
