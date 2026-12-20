import "server-only";
import { Resend } from "resend";
import type { Brief } from "./brief-schema";
import { briefToRows } from "./brief-labels";
import { escapeHtml } from "./escape-html";

export type SendResult = { ok: true } | { ok: false; error: string };

function renderHtml(brief: Brief): string {
  const rows = briefToRows(brief)
    .map(
      (r) =>
        `<tr><th align="left" valign="top" style="padding:6px 12px 6px 0;color:#4C1D95;white-space:nowrap">${escapeHtml(r.label)}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(r.value)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="fr"><body style="font-family:Inter,Arial,sans-serif;color:#1a1a1a"><h1 style="font-size:20px">Nouveau brief Solvix</h1><table cellspacing="0" cellpadding="0">${rows}</table></body></html>`;
}

function renderText(brief: Brief): string {
  return briefToRows(brief)
    .map((r) => `${r.label} : ${r.value}`)
    .join("\n");
}

export async function sendBriefEmail(brief: Brief): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BRIEF_TO_EMAIL;
  const from = process.env.BRIEF_FROM_EMAIL ?? "Solvix <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      console.error("[brief] RESEND_API_KEY ou BRIEF_TO_EMAIL manquant.");
      return { ok: false, error: "missing_config" };
    }
    console.info(
      "[brief] RESEND_API_KEY absent : brief affiché en console (dev).\n" + renderText(brief),
    );
    return { ok: true };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo: brief.email,
    subject: `Nouveau brief — ${brief.name}${brief.company ? ` (${brief.company})` : ""}`.slice(
      0,
      200,
    ),
    html: renderHtml(brief),
    text: renderText(brief),
  });

  if (error) {
    console.error("[brief] Échec Resend :", error.message);
    return { ok: false, error: "send_failed" };
  }
  return { ok: true };
}
