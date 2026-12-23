import "server-only";
import { createTransport, type Transporter } from "nodemailer";

/*
 * Mail goes out over SMTP, so any mail service works. For Gmail only SMTP_USER and SMTP_PASS (an app password) are
 * needed. Another service also needs SMTP_HOST, and SMTP_PORT when it isn't 465.
 */

export const canSendEmail = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

let transport: Transporter | undefined;

function getTransport() {
  if (transport) return transport;
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT) || 465;
  transport = createTransport({
    host,
    port,
    secure: port === 465,
    // The password never leaves without encryption.
    requireTLS: host !== "localhost",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return transport;
}

const escape = (text: string) => text.replace(/[&<>"']/g, (sign) => `&#${sign.charCodeAt(0)};`);

interface Letter {
  to: string;
  subject: string;
  /** One paragraph each. */
  lines: string[];
  button: { label: string; url: string };
  /** Small print under the button. */
  note: string;
}

/** Sends a letter in the look of the shop, with the same words as plain text. */
export async function sendEmail({ to, subject, lines, button, note }: Letter) {
  const paragraph = (text: string, style = "") => `<p style="margin:0 0 16px;font-size:16px;line-height:1.55;${style}">${escape(text)}</p>`;
  await getTransport().sendMail({
    from: { name: "Martique", address: process.env.EMAIL_FROM || process.env.SMTP_USER! },
    to,
    subject,
    text: [...lines, `${button.label}: ${button.url}`, note].join("\n\n"),
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#2e2c2f;padding:32px 16px;font-family:Poppins,Segoe UI,Helvetica,Arial,sans-serif;color:#2e2c2f">
<table role="presentation" align="center" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;margin:0 auto;border-collapse:separate;border-spacing:0;background:#f6ebd8;border:3px solid #171517;border-radius:20px;overflow:hidden">
<tr><td style="background:#6d69b8;border-bottom:3px solid #171517;padding:18px 28px;font-family:Georgia,serif;font-weight:bold;font-size:26px;color:#fff8ec">Martique</td></tr>
<tr><td style="padding:28px">${lines.map((line) => paragraph(line)).join("")}
<p style="margin:24px 0"><a href="${escape(button.url)}" style="display:inline-block;background:#ff9d6b;border:2px solid #171517;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:600;color:#2e2c2f;text-decoration:none">${escape(button.label)}</a></p>
${paragraph(note, "margin:0;font-size:14px;color:#5c554e")}</td></tr></table></body></html>`,
  });
}
