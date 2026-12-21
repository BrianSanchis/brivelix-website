import "server-only";
import { Resend } from "resend";
import type { Answers } from "./brief-schema";
import { briefToSections } from "./brief-labels";
import { escapeHtml } from "./escape-html";

export type SendResult = { ok: true } | { ok: false; error: string };

/** Sections du brief, coordonnées du prospect en tête (dernière étape du questionnaire). */
function emailSections(answers: Answers) {
  const sections = briefToSections(answers);
  const contact = sections.filter((s) => s.rows.some((r) => r.label.startsWith("E-mail")));
  return [...contact, ...sections.filter((s) => !contact.includes(s))];
}

export function renderHtml(answers: Answers): string {
  const sections = emailSections(answers)
    .map((section) => {
      const rows = section.rows
        .map(
          (r) =>
            `<tr><th align="left" valign="top" style="padding:4px 16px 4px 0;color:#6b7280;font-weight:500;width:200px">${escapeHtml(r.label)}</th><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(r.value)}</td></tr>`,
        )
        .join("");
      return `<h2 style="font-size:16px;color:#4C1D95;margin:24px 0 8px;border-bottom:1px solid #ede9fe;padding-bottom:6px">${escapeHtml(section.title)}</h2><table cellspacing="0" cellpadding="0" style="font-size:14px;width:100%">${rows}</table>`;
    })
    .join("");
  return `<!doctype html><html lang="fr"><body style="font-family:Inter,Arial,sans-serif;color:#1a1a1a;max-width:680px;margin:0 auto;padding:16px"><h1 style="font-size:20px">Nouveau brief Brivelix</h1>${sections}<p style="margin-top:24px;color:#6b7280;font-size:12px">Consentement de recontact : accepté.</p></body></html>`;
}

export function renderText(answers: Answers): string {
  return emailSections(answers)
    .map((s) => `## ${s.title}\n` + s.rows.map((r) => `${r.label} : ${r.value}`).join("\n"))
    .join("\n\n");
}

export async function sendBriefEmail(answers: Answers): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BRIEF_TO_EMAIL;
  const from = process.env.BRIEF_FROM_EMAIL ?? "Brivelix <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      console.error("[brief] RESEND_API_KEY ou BRIEF_TO_EMAIL manquant.");
      return { ok: false, error: "missing_config" };
    }
    console.info(
      "[brief] RESEND_API_KEY absent : brief affiché en console (dev).\n" + renderText(answers),
    );
    return { ok: true };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo: String(answers.email),
    subject:
      `Nouveau brief — ${String(answers.name)}${answers.company ? ` (${String(answers.company)})` : ""}`
        .replace(/[\r\n]+/g, " ")
        .slice(0, 200),
    html: renderHtml(answers),
    text: renderText(answers),
  });

  if (error) {
    console.error("[brief] Échec Resend :", error.message);
    return { ok: false, error: "send_failed" };
  }
  return { ok: true };
}
