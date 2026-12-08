import { Resend } from "resend";
import { escapeHtml, type ContactInput } from "./validation";

export async function sendContactEmail(input: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) throw new Error("EMAIL_NOT_CONFIGURED");

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Service", input.service],
    ["Budget", input.budget || "Not given"],
    ["Timeline", input.timeline || "Not given"],
  ];

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), "", input.message].join("\n");
  const html = `<table>${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`;

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: input.email,
    subject: `New inquiry: ${input.service}`,
    text,
    html,
  });
  if (error) throw new Error("EMAIL_SEND_FAILED");
}
