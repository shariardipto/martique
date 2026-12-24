import { useEffect } from "react";

/** For links with a #part from another page. The browser looks for the part before it is there, and then stays at the top. */
export const useHashJump = () =>
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && window.scrollY < 10) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
