import { movingIn } from "./moving";

/** While developing, React compares every element with the server's HTML and reports each extra mark. So there the marks wait until it is surely done. */
const HOLD = process.env.NODE_ENV === "development" ? 6000 : 0;

/**
 * Lets the parts of a page rest that nobody sees, which is what keeps a long page with this many drawings quick:
 * - Out of sight, everything that moves stands still (`data-still`), and a rainbow only draws itself when you reach it. `data-away` tells scripts.
 * - Further away than one window, the browser leaves the whole part out of its work. Parts that are near have `data-near` (see globals.css).
 */
export function restParts(main: HTMLElement) {
  const still = new WeakMap<Element, Element[]>();
  const near = "data-near";

  const rest = (parts: Element[]) => {
    movingIn(parts).forEach((moving, i) => {
      for (const one of moving) one.setAttribute("data-still", "");
      still.set(parts[i]!, [...(still.get(parts[i]!) ?? []), ...moving]);
    });
  };
  const wake = (part: Element) => {
    for (const one of still.get(part) ?? []) one.removeAttribute("data-still");
    still.delete(part);
  };

  /** Takes a far part in for a moment. Then the browser knows its height, and what moves in it stands still. */
  const visit = (part: Element, then?: () => void) => {
    part.setAttribute(near, "");
    rest([part]);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        // By now it may really be near.
        around.unobserve(part);
        around.observe(part);
        then?.();
      }),
    );
  };

  const sight = new IntersectionObserver(
    (entries) => {
      const gone = entries.filter(({ isIntersecting }) => !isIntersecting).map(({ target }) => target);
      rest(gone);
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-away", !isIntersecting);
        if (isIntersecting) wake(target);
      }
      // While the page loaded, these were near for a moment and started to move. Left out as they are now, no mark reaches them, and they would go on unseen for good.
      for (const part of gone) if (!part.hasAttribute(near) && still.get(part)?.length) visit(part);
    },
    { rootMargin: "10% 0px" },
  );
  const around = new IntersectionObserver(
    (entries) => {
      const fresh = entries.filter(({ target, isIntersecting }) => isIntersecting && !target.hasAttribute(near)).map(({ target }) => target);
      for (const { target, isIntersecting } of entries) target.toggleAttribute(near, isIntersecting);
      rest(fresh);
      // Who jumps into a part sees it at once. What moves in it may only start when it has been drawn: before that the graphics card doesn't
      // know it, and the page would have to move it by itself, frame by frame, for as long as it is seen.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          for (const part of fresh) if (!part.hasAttribute("data-away")) wake(part);
        }),
      );
    },
    { rootMargin: "110% 0px" },
  );

  // Once nothing else is going on, every part is worked out once, one after the other. Then the page knows how tall it is, and nobody waits for a part while scrolling.
  let cold: Element[] = [];
  let next = 0;
  let turn: ReturnType<typeof setTimeout> | undefined;
  let moved = 0;
  const later = (ms = 60) => {
    clearTimeout(turn);
    if (cold.length && "requestIdleCallback" in window) turn = setTimeout(() => (next = requestIdleCallback(warm)), ms);
  };
  const warm = () => {
    if (document.hidden || performance.now() - moved < 500) return later(500);
    // After a reload the page started with all its parts (see app/layout.tsx). The browser knows their heights now.
    document.documentElement.removeAttribute("data-whole");
    const part = cold.shift();
    if (!part?.isConnected || part.hasAttribute(near)) return later(0);
    visit(part, later);
  };
  const scrolled = () => (moved = performance.now());
  // The browser takes a part in or leaves it out by itself, too, for example while the page still loads. What it starts there must not go on unseen.
  const taken = ({ target }: Event) => target instanceof Element && target.hasAttribute("data-away") && rest([target]);

  const watch = () => {
    sight.disconnect();
    around.disconnect();
    const parts = [...main.children, document.querySelector("footer")].filter((part) => part !== null);
    for (const part of parts) {
      sight.observe(part);
      around.observe(part);
    }
    cold = parts;
    later(500);
  };

  // Going back lands where you were, and for that the page has to have its full height at once.
  let back = false;
  const goBack = () => (back = true);
  const changes = new MutationObserver(() => {
    if (back) for (const part of main.children) part.setAttribute(near, "");
    back = false;
    watch();
  });
  const start = setTimeout(() => {
    watch();
    changes.observe(main, { childList: true });
  }, HOLD);
  document.addEventListener("contentvisibilityautostatechange", taken, true);
  addEventListener("popstate", goBack);
  addEventListener("scroll", scrolled, { passive: true });
  return () => {
    clearTimeout(start);
    clearTimeout(turn);
    if (next) cancelIdleCallback(next);
    sight.disconnect();
    around.disconnect();
    changes.disconnect();
    document.removeEventListener("contentvisibilityautostatechange", taken, true);
    removeEventListener("popstate", goBack);
    removeEventListener("scroll", scrolled);
  };
}
