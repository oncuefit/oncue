import "server-only";

import { INSTAGRAM_URL, TIKTOK_URL } from "@/components/social";
import { roles, type Role } from "@/lib/roles";

// "You're on the list" email, sent once per new signup through Resend (the
// same provider and sending domain the app uses). Never throws: a failed
// email is logged and never affects the signup.

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export async function sendWaitlistConfirmation({ email, role }: { email: string; role: Role }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[waitlist email] skipped: RESEND_API_KEY is not set");
    return;
  }
  const from = process.env.EMAIL_FROM?.trim() || "OnCue <founders@mail.oncuefit.com>";
  // Replies reach the founders' real inbox (mail.oncuefit.com only sends).
  const replyTo = process.env.EMAIL_REPLY_TO?.trim() || "founders@oncuefit.com";
  const siteUrl = (process.env.SITE_URL?.trim() || "https://oncuefit.com").replace(/\/$/, "");
  const asA = roles.find((r) => r.value === role)?.asA ?? "a member";

  // Inbox: subject, then this preview line ("You’re OnCue - Your spot on the waitlist is saved.").
  const subject = "You’re OnCue";
  const preview = "Your spot on the waitlist is saved.";
  const heading = "You’re on the list.";
  const paragraphs = [
    `Thanks for joining the OnCue waitlist as ${asA}. We’ll keep you posted with news and early access as we get closer to launch.`,
    "OnCue is the network for instructors, studios, and everyone in between. Know someone who’d want in? Send OnCue their way.",
  ];
  const footer =
    "You’re receiving this because this address joined the OnCue waitlist. If that wasn’t you, you can ignore this email.";

  // Same look as the app's emails (oncue-web src/lib/email/layout.ts).
  const html = `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#F3F0E9;opacity:0;">${escapeHtml(preview)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div><div style="background:#F3F0E9;padding:32px 20px;font-family:Helvetica,Arial,sans-serif;color:#12364F;">
  <div style="max-width:480px;margin:0 auto;">
    <p style="margin:0 0 28px;"><a href="${escapeHtml(siteUrl)}" style="display:inline-block;text-decoration:none;"><img src="${escapeHtml(siteUrl)}/email/oncue-wordmark.png" width="75" height="25" alt="OnCue" style="display:block;border:0;width:75px;height:25px;font-family:Georgia,'Times New Roman',serif;font-size:28px;color:#12364F;"></a></p>
    <h1 style="font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:26px;line-height:1.2;margin:0 0 16px;">${escapeHtml(heading)}</h1>
    ${paragraphs.map((p) => `<p style="font-size:16px;line-height:1.55;margin:0 0 16px;">${escapeHtml(p)}</p>`).join("\n    ")}
    <p style="margin:8px 0 28px;"><a href="${escapeHtml(siteUrl)}" style="display:inline-block;background:#69AFC1;color:#12364F;font-weight:bold;font-size:16px;text-decoration:none;padding:14px 28px;border-radius:999px;">Visit OnCue</a></p>
    <p style="font-size:16px;line-height:1.55;margin:0 0 24px;">Questions? Reply to this email.<br>Follow along on <a href="${INSTAGRAM_URL}" style="color:#12364F;font-weight:bold;">Instagram</a> and <a href="${TIKTOK_URL}" style="color:#12364F;font-weight:bold;">TikTok</a>!</p>
    <p style="font-size:13px;line-height:1.5;color:#4A6576;margin:0;">${escapeHtml(footer)}</p><span style="display:none;font-size:1px;line-height:1px;max-height:0;opacity:0;overflow:hidden;color:#F3F0E9;">${crypto.randomUUID()}</span>
  </div>
</div>`;
  const text = [preview, "", heading, "", ...paragraphs.flatMap((p) => [p, ""]), `Visit OnCue: ${siteUrl}`, "", "Questions? Reply to this email.", `Follow along on Instagram (${INSTAGRAM_URL}) and TikTok (${TIKTOK_URL})!`, "", footer].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, reply_to: replyTo, to: [email], subject, html, text }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      console.error("[waitlist email] send failed", { status: res.status, message: body?.message });
    }
  } catch (e) {
    console.error("[waitlist email] send failed", { message: e instanceof Error ? e.message : String(e) });
  }
}
