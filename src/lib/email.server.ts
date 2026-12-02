const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

const FROM = "Tom at Simply AI Live <no-reply@simplyailive.com>";
const REPLY_NOTE =
  "This mailbox is not monitored. If you need us, write to us through simplyailive.com/contact.";

type SendResult = { sent: boolean; error?: string };

export async function sendEmail(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  fromName?: string;
  templateKey?: string;
  relatedType?: string;
  relatedReference?: string;
}): Promise<SendResult> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!lovableKey || !resendKey) {
    console.error("[email] missing LOVABLE_API_KEY or RESEND_API_KEY");
    await logEmail(params, "failed", { error: "email_not_configured" });
    return { sent: false, error: "email_not_configured" };
  }

  const from = params.fromName
    ? `${params.fromName} <no-reply@simplyailive.com>`
    : FROM;

  try {
    const response = await fetch(`${GATEWAY_URL}/emails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": resendKey,
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        ...(params.replyTo ? { reply_to: [params.replyTo] } : {}),
      }),
    });
    const text = await response.text();
    if (!response.ok) {
      console.error(`[email] send failed [${response.status}]: ${text}`);
      await logEmail(params, "failed", { status: response.status, body: text.slice(0, 2000) });
      return { sent: false, error: `send_failed_${response.status}` };
    }
    let parsed: unknown = text;
    try {
      parsed = JSON.parse(text);
    } catch {
      /* keep raw text */
    }
    await logEmail(params, "sent", parsed);
    return { sent: true };
  } catch (error) {
    console.error("[email] send threw", error);
    await logEmail(params, "failed", { error: String(error) });
    return { sent: false, error: "send_threw" };
  }
}

async function logEmail(
  params: { to: string; subject: string; html: string; templateKey?: string; relatedType?: string; relatedReference?: string },
  status: string,
  providerResponse: unknown,
) {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("notification_logs").insert({
      template_key: params.templateKey ?? null,
      channel: "email",
      recipient: params.to,
      status,
      subject: params.subject,
      body_html: params.html,
      related_type: params.relatedType ?? null,
      related_reference: params.relatedReference ?? null,
      provider_response: providerResponse as never,
    });
  } catch (error) {
    console.error("[email] log failed", error);
  }
}


function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function layout(opts: {
  heading: string;
  intro: string;
  blocks?: string[];
  cta?: { href: string; label: string };
  footerNote?: string;
  /** Set to null to hide the "Simply AI Live" eyebrow (e.g. personal outreach). */
  eyebrow?: string | null;
}) {
  const blocks = (opts.blocks ?? []).join("");
  const cta = opts.cta
    ? `<p style="margin:28px 0 0"><a href="${opts.cta.href}" style="background:#2f5fe0;color:#ffffff;text-decoration:none;padding:14px 26px;border-radius:999px;font-weight:700;display:inline-block">${escapeHtml(opts.cta.label)}</a></p>`
    : "";
  const footerNote = opts.footerNote === undefined ? REPLY_NOTE : escapeHtml(opts.footerNote);
  const eyebrow =
    opts.eyebrow === null
      ? ""
      : `<p style="margin:0 0 18px;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#2f5fe0;font-weight:700">${escapeHtml(opts.eyebrow ?? "Simply AI Live")}</p>`;
  return `<!doctype html><html><body style="margin:0;background:#f6f7fb;padding:28px 12px;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#17203a">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:20px;padding:32px">
    ${eyebrow}
    <h1 style="margin:0 0 14px;font-size:26px;line-height:1.25">${escapeHtml(opts.heading)}</h1>
    <p style="margin:0;font-size:16px;line-height:1.6;color:#3b4560">${opts.intro}</p>
    ${blocks}
    ${cta}
    ${footerNote ? `<p style="margin:32px 0 0;font-size:13px;line-height:1.6;color:#8a91a6">${footerNote}</p>` : ""}
  </div></body></html>`;
}

export function detailList(rows: Array<[string, string]>) {
  const items = rows
    .filter(([, value]) => Boolean(value))
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 0;font-size:14px;color:#8a91a6;width:38%">${escapeHtml(label)}</td><td style="padding:8px 0;font-size:15px;font-weight:600;color:#17203a">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return `<table style="width:100%;margin:22px 0 0;border-top:1px solid #e6e9f2;border-collapse:collapse">${items}</table>`;
}

export { escapeHtml };

export function buttonRow(buttons: Array<{ href: string; label: string; primary?: boolean }>) {
  const items = buttons
    .map(({ href, label, primary }) =>
      primary
        ? `<a href="${href}" style="background:#2f5fe0;color:#ffffff;text-decoration:none;padding:14px 24px;border-radius:999px;font-weight:700;display:inline-block;margin:0 8px 10px 0;font-size:16px">${escapeHtml(label)}</a>`
        : `<a href="${href}" style="background:#ffffff;color:#2f5fe0;text-decoration:none;padding:13px 23px;border-radius:999px;font-weight:700;display:inline-block;margin:0 8px 10px 0;font-size:16px;border:2px solid #2f5fe0">${escapeHtml(label)}</a>`,
    )
    .join("");
  return `<p style="margin:26px 0 0">${items}</p>`;
}

export function serviceList(
  title: string,
  items: Array<{ href: string; name: string; blurb: string }>,
) {
  const rows = items
    .map(
      ({ href, name, blurb }) =>
        `<tr><td style="padding:12px 0;border-top:1px solid #e6e9f2">
          <a href="${href}" style="font-size:16px;font-weight:700;color:#2f5fe0;text-decoration:none">${escapeHtml(name)}</a>
          <div style="margin-top:4px;font-size:15px;line-height:1.55;color:#3b4560">${escapeHtml(blurb)}</div>
        </td></tr>`,
    )
    .join("");
  return `<p style="margin:30px 0 0;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#8a91a6;font-weight:700">${escapeHtml(title)}</p>
    <table style="width:100%;margin:8px 0 0;border-collapse:collapse">${rows}</table>`;
}
