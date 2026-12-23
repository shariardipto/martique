const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });
const shortDay = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Dhaka" });
const minute = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" });
const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

export const formatDate = (value: string | null | undefined) => (value ? day.format(new Date(value)) : "Not yet");
/** "21 Nov", for products that are new. */
export const formatDay = (value: string) => shortDay.format(new Date(value));
export const formatDateTime = (value: string | null | undefined) => (value ? minute.format(new Date(value)) : "Not yet");
/** "2026-03" to "Mar". */
export const formatMonth = (value: string) => month.format(new Date(`${value}-01T00:00:00Z`));

export const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export const plural = (count: number, word: string) => `${count.toLocaleString("en")} ${word}${count === 1 ? "" : "s"}`;
