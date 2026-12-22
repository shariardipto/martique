/** Only addresses on this site, so a link can't send people somewhere else after login. */
export function safeNext(next: string | string[] | undefined, fallback = "/dashboard") {
  return typeof next === "string" && /^\/(?![/\\])/.test(next) ? next : fallback;
}
