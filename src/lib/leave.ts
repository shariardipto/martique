import { toast } from "sonner";

const KEY = "martique:message";

/**
 * Opens a page with a full load and shows a message there. Used after logging
 * in or out, because pages the browser prepared before that are no longer right.
 */
export function leaveFor(path: string, message: string, description?: string) {
  sessionStorage.setItem(KEY, JSON.stringify({ message, description }));
  window.location.assign(path);
}

export function showCarriedMessage() {
  const saved = sessionStorage.getItem(KEY);
  if (!saved) return;
  sessionStorage.removeItem(KEY);
  const { message, description } = JSON.parse(saved) as { message: string; description?: string };
  toast.success(message, { description });
}
