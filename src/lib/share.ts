import { toast } from "sonner";

/** Phones open their own menu for sharing. Everywhere else the address of this page is copied. */
export async function share(title: string) {
  const url = window.location.origin + window.location.pathname;
  if (navigator.share && matchMedia("(pointer: coarse)").matches) return void navigator.share({ title, url }).catch(() => undefined);
  await navigator.clipboard.writeText(url).then(
    () => toast.success("Link copied"),
    () => toast.error("The link couldn't be copied. Copy it from the address bar."),
  );
}
