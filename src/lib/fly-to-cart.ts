/** A small copy of the picture jumps into the cart in the menu, and the cart nods. */
export function flyToCart() {
  const cart = document.querySelector<HTMLElement>("[data-cart]");
  const picture = document.querySelector<HTMLElement>("[data-picture]");
  if (!cart || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nod = () => cart.animate([{ transform: "none" }, { transform: "scale(1.35) rotate(-12deg)" }, { transform: "scale(0.92)" }, { transform: "none" }], { duration: 460, easing: "ease-out" });

  const from = picture?.getBoundingClientRect();
  // The picture may be far above the window when the lower bar was used.
  if (!picture || !from || from.bottom < 80 || from.top > innerHeight) return void nod();

  const to = cart.getBoundingClientRect();
  const copy = picture.cloneNode(true) as HTMLElement;
  copy.removeAttribute("data-picture");
  copy.setAttribute("aria-hidden", "true");
  copy.inert = true;
  Object.assign(copy.style, { position: "fixed", zIndex: "60", margin: "0", pointerEvents: "none", left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(copy);
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  copy
    .animate(
      [
        { transform: "none", easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
        { transform: `translate(${x * 0.35}px, ${y * 0.5 - 40}px) scale(0.36) rotate(-10deg)`, offset: 0.5, easing: "cubic-bezier(0.4, 0, 0.8, 0.6)" },
        { transform: `translate(${x}px, ${y}px) scale(0.03) rotate(14deg)` },
      ],
      { duration: 680, fill: "forwards" },
    )
    .finished.catch(() => undefined)
    .finally(() => {
      copy.remove();
      nod();
    });
}
