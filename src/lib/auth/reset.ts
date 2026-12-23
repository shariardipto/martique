import "server-only";
import { canSendEmail, sendEmail } from "@/lib/email";

const dev = process.env.NODE_ENV === "development";

/** Without a mail account nobody would get a link, so the live site then doesn't offer it. While developing, the link is in the terminal. */
export const canResetPassword = () => canSendEmail() || dev;

export async function sendResetLink({ user, url }: { user: { email: string; name: string }; url: string }) {
  if (!canSendEmail()) {
    if (dev) console.info(`\nPassword link for ${user.email} (no mail account is set, so it is only here):\n${url}\n`);
    return;
  }
  await sendEmail({
    to: user.email,
    subject: "Set a new password for Martique",
    lines: [`Hello ${user.name},`, "Somebody asked for a new password for your Martique account. If that was you, choose one here."],
    button: { label: "Choose a new password", url },
    note: "The link works once, for one hour. If you didn't ask for it, do nothing: your password stays the same.",
  });
}
