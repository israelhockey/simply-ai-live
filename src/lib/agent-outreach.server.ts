import { layout } from "./email.server";
import type { LeadForEmail } from "./lead-outreach.server";

const SITE = "https://simplyailive.com";
const REPLY_TO = "tareninc2010@gmail.com";

const DEMOS = [
  {
    key: "israel",
    name: "Coastal Residence — Tel Aviv Port",
    href: "https://israel.simplyailive.com",
    gif: `${SITE}/tours/tour-israel.gif`,
  },
  {
    key: "northamerica",
    name: "5444 Northbrook Drive — Preston Hollow, Dallas",
    href: "https://northamerica.simplyailive.com",
    gif: `${SITE}/tours/tour-northamerica.gif`,
  },
];

/** Tracked link: logs the click, then forwards straight to the demo site. */
function trackedHref(demoKey: string, leadId: string) {
  return `${SITE}/api/public/t?d=${encodeURIComponent(demoKey)}&l=${encodeURIComponent(leadId)}&c=agent_outreach`;
}

function demoCard(demo: (typeof DEMOS)[number], leadId: string) {
  const href = trackedHref(demo.key, leadId);
  return `<table role="presentation" style="width:100%;margin:22px 0 0;border-collapse:separate;border:1px solid #e6e9f2;border-radius:16px;overflow:hidden">
    <tr><td style="background:#0f1733;padding:10px 14px">
      <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#ff5f57;margin-right:5px"></span>
      <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#febc2e;margin-right:5px"></span>
      <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#28c840"></span>
      <span style="color:#9fb0d8;font-size:12px;margin-left:10px">${escapeHtml(demo.href.replace("https://", ""))}</span>
    </td></tr>
    <tr><td style="padding:0;background:#0f1733;text-align:center">
      <a href="${href}"><img src="${demo.gif}" width="460" alt="${escapeHtml(demo.name)} — scrolling walkthrough preview" style="display:block;width:100%;max-width:460px;height:auto;border:0;margin:0 auto"/></a>
    </td></tr>
    <tr><td style="padding:14px 16px;background:#ffffff">
      <div style="font-size:16px;font-weight:700;color:#17203a">${escapeHtml(demo.name)}</div>
      <div style="margin-top:10px"><a href="${href}" style="font-size:15px;font-weight:700;color:#2f5fe0;text-decoration:none">Open the full walkthrough →</a></div>
    </td></tr>
  </table>`;
}

// Rotated 50/50 across the list.
const SUBJECTS: Array<() => string> = [
  () => "Made something you might like",
  () => "A different way to showcase your listings",
];

export function buildAgentEmail(lead: LeadForEmail) {
  const name = lead.business.trim();

  let hash = 0;
  const seed = `${lead.id}${name}`;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const subject = SUBJECTS[hash % SUBJECTS.length]!();

  const p = (text: string, margin = "18px") =>
    `<p style="margin:${margin} 0 0;font-size:16px;line-height:1.7;color:#3b4560">${text}</p>`;

  const blocks: string[] = [];

  blocks.push(
    p("I came across some of your listings and thought you might be interested in something like this.", "22px"),
  );

  blocks.push(
    p(
      "I’ve been building immersive websites for individual properties that turn the listing photos into a cinematic, scroll-through experience. Instead of another standard listing page or photo gallery, it feels like you’re actually moving through the property.",
    ),
  );

  blocks.push(p("I included two examples below so you can see what I mean:"));

  for (const demo of DEMOS) blocks.push(demoCard(demo, lead.id));

  blocks.push(
    p(
      "These can usually be built and ready within 24 hours. The idea is to give a specific property something different that helps it stand out and hopefully brings more attention from potential buyers.",
    ),
  );

  blocks.push(
    p(
      "If you’re open to chatting about how I could do this for one of your listings, I’d love to hop on a quick call. You can reply to this email with the best time to call.",
    ),
  );

  blocks.push(
    `<p style="margin:26px 0 0"><a href="mailto:${REPLY_TO}?subject=${encodeURIComponent(`Re: ${name} walkthrough`)}" style="background:#2f5fe0;color:#ffffff;text-decoration:none;padding:14px 26px;border-radius:999px;font-weight:700;display:inline-block;font-size:16px">Reply to this email</a></p>`,
  );

  blocks.push(
    `<p style="margin:26px 0 0;font-size:16px;line-height:1.7;color:#3b4560">Thanks,<br/>Tom Avery<br/><a href="tel:+19727521338" style="color:#2f5fe0;text-decoration:none;font-weight:600">972-752-1338</a> <span style="color:#8a91a6">(call or text)</span><br/><span style="color:#8a91a6">simplyailive.com</span></p>`,
  );

  const firstName = (lead.contact_name ?? "").trim().split(/\s+/)[0] ?? "";
  const intro = firstName ? `Hi ${escapeHtml(firstName)},` : `Hi there,`;

  return {
    subject,
    templateKey: "outreach_realestate_walkthrough",
    fromName: "Tom Avery",
    html: layout({
      heading: "A new way to show a listing",
      intro,
      blocks,
      footerNote: "",
      eyebrow: null,
    }),
    replyTo: REPLY_TO,
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
