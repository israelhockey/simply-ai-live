import { buttonRow, escapeHtml, layout, serviceList } from "./email.server";

const SITE = "https://simplyailive.com";

export type LeadForEmail = {
  id: string;
  business: string;
  contact_name?: string | null;
  category: string | null;
  market: string | null;
  website: string | null;
  email: string | null;
  observation: string | null;
  outreach_hook: string | null;
  email_angle: string | null;
};

function angleKey(lead: LeadForEmail) {
  const raw = (lead.email_angle ?? "").trim().toUpperCase();
  if (raw.startsWith("A")) return "no-site";
  if (raw.startsWith("B") && raw.includes("OUTDATED")) return "outdated";
  if (raw.startsWith("B")) return "cluttered";
  if (raw.startsWith("C")) return "mobile";
  if (raw.startsWith("D")) return "no-quote";
  return "general";
}

// Short, human subject lines. A few options per angle so a street of similar
// businesses doesn't all get the exact same line; picked deterministically per lead.
const SUBJECTS: Record<string, Array<(c: SubjectCtx) => string>> = {
  "no-site": [
    (c) => `${c.name} — can't find your website anywhere`,
    (c) => `Should ${c.name} have its own website?`,
    (c) => `${c.name}: a website draft tomorrow`,
  ],
  outdated: [
    (c) => `Quick note about the ${c.name} website`,
    (c) => `${c.name} — your site looks a few years old`,
    (c) => `Noticed something on the ${c.name} site`,
  ],
  cluttered: [
    (c) => `${c.name} — your site says a lot, maybe too much`,
    (c) => `One change I'd make to the ${c.name} site`,
    (c) => `Quick note about the ${c.name} website`,
  ],
  mobile: [
    (c) => `${c.name} on a phone — it's a bit of a squeeze`,
    (c) => `Opened the ${c.name} site on my phone`,
    (c) => `${c.name} — most people see this on mobile`,
  ],
  "no-quote": [
    (c) => `${c.name} — how do people ask you for a price?`,
    (c) => `Missed enquiries at ${c.name}?`,
    (c) => `${c.name}: one small thing costing you calls`,
  ],
  general: [
    (c) => `Quick idea for ${c.name}`,
    (c) => `${c.name} — a website in 24 hours`,
    (c) => (c.market ? `${c.name} in ${c.market} — quick idea` : `Quick idea for ${c.name}`),
  ],
};

type SubjectCtx = { name: string; trade: string; market: string };

function pickSubject(key: string, lead: LeadForEmail, ctx: SubjectCtx) {
  const options = SUBJECTS[key] ?? SUBJECTS["general"]!;
  let hash = 0;
  const seed = `${lead.id}${lead.business}`;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const subject = options[hash % options.length]!(ctx);
  return subject.length > 72 ? `Quick note about ${ctx.name}` : subject;
}

const ANGLES: Record<string, { opener: (l: LeadForEmail) => string; pitch: string }> = {
  "no-site": {
    opener: () =>
      "I had a look around for you online and it seems like everything is running through social pages rather than a website of your own.",
    pitch:
      "That works, but it means people who search for you have nowhere to land and no easy way to get in touch. I build clean, proper sites — your services, photos, reviews, a contact form and a click-to-call button — with a first draft within 24 hours of receiving your details.",
  },
  outdated: {
    opener: () => "I came across your website while looking at local businesses in your area.",
    pitch:
      "It does the job, but the look is a few years behind, and that quietly costs you calls — people judge fast. I rebuild sites fresh, modern and quick to load, with everything you already have plus a proper enquiry form, with a first draft within 24 hours of receiving your details.",
  },
  cluttered: {
    opener: () => "I had a look at your site this week.",
    pitch:
      "There's plenty on there — maybe a bit too much. When there's a lot to read, people scroll and leave instead of ringing. I'd rebuild it around one clear path: what you do, why you're trusted, and one obvious button to get in touch — first draft within 24 hours of receiving your details.",
  },
  mobile: {
    opener: () => "I opened your website on my phone, which is how nearly everyone will find you.",
    pitch:
      "It's a bit of a squeeze — pinching and zooming to read things, and the contact details are hard to tap. I'd rebuild it so it's fast and easy on a phone first, with a tap-to-call button right at the top, with a first draft within 24 hours of receiving your details.",
  },
  "no-quote": {
    opener: () => "I was looking at your website and one thing jumped out.",
    pitch:
      "There's no simple way for someone to ask you for a price. Most people won't hunt for an email address — they'll just go to the next name on the list. I'd add a short quote request form and a click-to-call button, with a first draft within 24 hours of receiving your details.",
  },
  general: {
    opener: () => "I've been looking at local businesses in your area and yours stood out.",
    pitch:
      "I build proper websites fast — your services, photos, reviews, an enquiry form and a click-to-call button — with a first draft within 24 hours of receiving your details.",
  },
};

const HEADINGS: Record<string, string> = {
  "no-site": "Let's get you found online",
  outdated: "Your website, brought up to date",
  cluttered: "Fewer words, more phone calls",
  mobile: "Built for the phone first",
  "no-quote": "Make it easy to ask you for a price",
  general: "A better website, first draft in 24 hours",
};

export function buildLeadEmail(lead: LeadForEmail) {
  const key = angleKey(lead);
  const angle = ANGLES[key] ?? ANGLES["general"]!;
  const name = lead.business.trim();
  const trade = (lead.category ?? "").trim().toLowerCase();

  const blocks: string[] = [];

  blocks.push(
    `<p style="margin:18px 0 0;font-size:16px;line-height:1.65;color:#3b4560">${escapeHtml(angle.pitch)}</p>`,
  );

  blocks.push(
    `<p style="margin:18px 0 0;font-size:16px;line-height:1.65;color:#3b4560">If it sounds worth a look, the easiest next step is a quick 10-minute call — no pitch, no commitment. I'll show you what I'd change and you can decide from there. Just hit the button below or reply to this email with a good time.</p>`,
  );

  blocks.push(
    buttonRow([
      { href: `${SITE}/contact`, label: "Set up a quick call", primary: true },
      { href: `${SITE}/24-hour-website`, label: "See the websites we build" },
    ]),
  );

  blocks.push(
    serviceList("Everything else we do", [
      {
        href: `${SITE}/24-hour-website`,
        name: "Websites in 24 hours",
        blurb: "$0 down. $79/month. Yours to keep after 10 months. First draft within 24 hours of receiving your details. Nothing charged when you apply; first payment at launch.",
      },
      {
        href: `${SITE}/24-hour-website`,
        name: "Custom business tools",
        blurb:
          "Your own booking system, email sender, short links, invoices or job tracker — built around how you work, so you're not stuck renting software.",
      },
      {
        href: `${SITE}/classes`,
        name: "Live beginner AI classes",
        blurb: "Small live sessions on using AI for everyday work and for running a business.",
      },
      {
        href: `${SITE}/business`,
        name: "Team training",
        blurb: "Private sessions for your staff, built around how your business actually works.",
      },
      {
        href: `${SITE}/starter-kit`,
        name: "Free AI starter kit",
        blurb: "30 ready-to-use prompts and a 7-day plan. Free, no strings.",
      },
    ]),
  );

  blocks.push(
    `<p style="margin:26px 0 0;font-size:16px;line-height:1.65;color:#3b4560">Either way, thanks for reading — and if the timing's wrong, just say and I won't chase you.<br/><br/>Tom Avery<br/><a href="tel:+19727521338" style="color:#2f5fe0;text-decoration:none;font-weight:600">972-752-1338</a> <span style="color:#8a91a6">(call or text)</span><br/><span style="color:#8a91a6">Simply AI Live · simplyailive.com</span></p>`,
  );

  const who = trade ? `${escapeHtml(name)}, the ${escapeHtml(trade)}` : escapeHtml(name);
  const intro = `Hi there,<br/><br/>I'm Tom from Simply AI Live, and I'm writing about ${who}. ${escapeHtml(angle.opener(lead))}`;

  return {
    subject: pickSubject(key, lead, { name, trade, market: (lead.market ?? "").trim() }),
    templateKey: `outreach_${key}`,
    html: layout({
      heading: HEADINGS[key] ?? HEADINGS["general"]!,
      intro,
      blocks,
    }),
  };
}
