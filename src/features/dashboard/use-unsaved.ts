import { useEffect } from "react";

const question = "Leave without saving? What you changed here will be lost.";
let waiting = false;

/** Asks only while something on the page isn't saved. */
export const mayLeave = () => !waiting || window.confirm(question);

/** Asks before somebody closes the page, or follows a link, with changes that aren't saved. */
export function useUnsaved(unsaved: boolean) {
  useEffect(() => {
    if (!unsaved) return;
    waiting = true;
    const closing = (event: BeforeUnloadEvent) => event.preventDefault();
    const clicking = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.target === "_blank" || event.ctrlKey || event.metaKey || link.pathname === window.location.pathname) return;
      if (!mayLeave()) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", closing);
    document.addEventListener("click", clicking, true);
    return () => {
      waiting = false;
      window.removeEventListener("beforeunload", closing);
      document.removeEventListener("click", clicking, true);
    };
  }, [unsaved]);
}
