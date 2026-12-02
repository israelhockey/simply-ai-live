/**
 * Simply AI Live agency content: services, process and FAQs.
 * One browser-safe module so the home page, service pages, contact form
 * and sitemap all describe the same services.
 */

export const SITE_URL = "https://simplyailive.com";

export type Service = {
  slug: string;
  code: string;
  name: string;
  short: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  outcomes: string[];
  includes: string[];
  idealFor: string;
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "ai-consulting",
    code: "ai.implement()",
    name: "AI Consulting & Implementation",
    short:
      "We find where AI saves you time and money, then build it into how your business already runs.",
    seoTitle: "AI Consulting & Implementation for Small Businesses | Simply AI Live",
    seoDescription:
      "Practical AI consulting for small and local businesses. We audit your operations, find where AI saves time and money, and implement it for you.",
    headline: "AI that fits how your business actually works.",
    intro:
      "Most businesses know AI could help but don't know where to start — or have tried a tool that didn't stick. We look at how you run day to day, find the places AI pays off fastest, and set it up properly so your team actually uses it.",
    outcomes: [
      "A clear picture of where AI saves you time and money",
      "Tools set up, connected and tested before customers see them",
      "Your team trained to use them with confidence",
    ],
    includes: [
      "Operations and workflow audit",
      "AI roadmap with priorities and expected return",
      "Setup of AI assistants, follow-up and internal tools",
      "Staff training and written guides",
      "Ongoing support and improvements",
    ],
    idealFor: "Owners who want AI working in the business, not another app nobody opens.",
    faqs: [
      {
        q: "Do I need to know anything about AI?",
        a: "No. We handle the technical side and explain everything in plain language.",
      },
      {
        q: "Will AI replace my staff?",
        a: "That isn't the goal. AI takes repetitive work off your team so they can focus on customers.",
      },
    ],
  },
  {
    slug: "facebook-ads-lead-generation",
    code: "leads.generate()",
    name: "Facebook & Instagram Ads Lead Generation",
    short: "Ad campaigns built to bring in real leads, with AI follow-up so no lead goes cold.",
    seoTitle: "Facebook Ads Lead Generation Agency | Simply AI Live",
    seoDescription:
      "Facebook and Instagram ad campaigns that bring small businesses real leads — with instant AI follow-up so every enquiry gets a fast reply.",
    headline: "Leads that turn into booked jobs.",
    intro:
      "Likes don't pay the bills. We build Facebook and Instagram campaigns aimed at people ready to buy, then connect them to AI follow-up that replies in seconds — so leads are answered while they're still interested.",
    outcomes: [
      "A steady flow of enquiries from your ideal customers",
      "Every lead contacted fast, day or night",
      "Clear reporting on what you spend and what you get back",
    ],
    includes: [
      "Offer and audience strategy",
      "Ad creative and copy",
      "Lead forms and landing pages",
      "Instant AI text or email follow-up",
      "Ongoing testing, optimisation and monthly reports",
    ],
    idealFor: "Service businesses that want more calls, quotes and bookings.",
    faqs: [
      {
        q: "Who pays for the ad spend?",
        a: "Ad spend is paid directly to Meta from your own ad account, so you always own your data and history.",
      },
      {
        q: "How fast will I see leads?",
        a: "Campaigns usually start producing enquiries soon after launch. We'll talk through realistic expectations for your market on the call.",
      },
    ],
  },
  {
    slug: "seo-google-ranking",
    code: "google.rank()",
    name: "SEO & Google Ranking",
    short:
      "Get found when local customers search. Keyword research, on-page SEO and content that ranks.",
    seoTitle: "Local SEO & Google Ranking Services | Simply AI Live",
    seoDescription:
      "SEO services that help small businesses rank higher on Google and Google Maps: keyword research, technical fixes, on-page SEO and content.",
    headline: "Be the business people find first.",
    intro:
      "When someone nearby searches for what you do, you want to be on the first page. We research the searches your customers actually type, fix what's holding your site back, and publish content that climbs.",
    outcomes: [
      "Higher rankings for the searches that bring customers",
      "A stronger Google Business Profile and Maps presence",
      "Traffic that keeps coming without paying per click",
    ],
    includes: [
      "Keyword and competitor research",
      "Technical SEO and site speed fixes",
      "On-page optimisation",
      "Google Business Profile optimisation",
      "Content planning and writing",
      "Google Search Console setup and reporting",
    ],
    idealFor: "Local and service businesses that want long-term, free traffic from Google.",
    faqs: [
      {
        q: "How long does SEO take?",
        a: "SEO builds over months, not days. We start with quick technical wins and keep improving from there.",
      },
      {
        q: "Can you guarantee the number one spot?",
        a: "No honest agency can guarantee rankings. We focus on the work that moves you up and report on it clearly.",
      },
    ],
  },
  {
    slug: "website-design",
    code: "site.build()",
    name: "Website Design & Development",
    short: "Fast, modern websites designed to turn visitors into calls and bookings.",
    seoTitle: "Website Design for Small Businesses | Simply AI Live",
    seoDescription:
      "Fast, mobile-first websites for small businesses, built to rank on Google and turn visitors into calls, quotes and bookings.",
    headline: "A website that works as hard as you do.",
    intro:
      "Your website is often the first impression. We design fast, mobile-first sites that explain what you do in seconds, are built for SEO from day one, and make it easy for visitors to call or book.",
    outcomes: [
      "A professional site that builds trust instantly",
      "More visitors turning into enquiries",
      "A strong base for SEO and ads",
    ],
    includes: [
      "Design and copywriting",
      "Mobile-first, fast-loading build",
      "SEO structure, meta tags and schema",
      "Contact, booking and lead forms",
      "Analytics and Search Console setup",
      "Hosting, updates and maintenance options",
    ],
    idealFor: "Businesses with no site, an outdated one, or one that doesn't bring in leads.",
    faqs: [
      {
        q: "Do I own the website?",
        a: "Yes. You own your domain, your content and your site.",
      },
      {
        q: "Can you work with my existing site?",
        a: "Often, yes. We'll look at what you have on the call and recommend whether to improve it or rebuild.",
      },
    ],
  },
  {
    slug: "custom-ai-tools",
    code: "tools.custom()",
    name: "Custom AI Tools & AI Receptionists",
    short:
      "AI receptionists, quoting tools and internal dashboards — built for your exact workflow.",
    seoTitle: "Custom AI Tools & AI Receptionists for Business | Simply AI Live",
    seoDescription:
      "Custom AI tools for small businesses: AI receptionists that answer and book 24/7, quoting assistants, chatbots and internal dashboards.",
    headline: "Tools built around your business, not the other way round.",
    intro:
      "When off-the-shelf software doesn't fit, we build it. From AI receptionists that answer calls and messages around the clock to quoting tools and internal dashboards, every tool is trained on your business and tested before launch.",
    outcomes: [
      "Customers answered and booked 24/7",
      "Faster quotes and fewer back-and-forth messages",
      "Information your team needs, in one place",
    ],
    includes: [
      "AI receptionist for calls, texts and web chat",
      "Booking and calendar integration",
      "Quoting and estimate assistants",
      "Internal dashboards and reporting",
      "Integration with the tools you already use",
    ],
    idealFor:
      "Businesses that miss calls, answer the same questions all day, or juggle too many tools.",
    faqs: [
      {
        q: "Will an AI receptionist sound robotic?",
        a: "It's trained on your services, prices and tone, and we test it thoroughly before it talks to a customer.",
      },
      {
        q: "What happens if the AI can't answer something?",
        a: "It hands over to you or your team with the details captured, so nothing is lost.",
      },
    ],
  },
  {
    slug: "ai-automation",
    code: "costs.reduce()",
    name: "AI Automation & Cost Reduction",
    short: "Replace repetitive admin with automations that run day and night.",
    seoTitle: "AI Automation for Small Businesses | Simply AI Live",
    seoDescription:
      "Business automation with AI: follow-ups, reminders, data entry, reporting and admin that run on their own — saving time and reducing costs.",
    headline: "Let the busywork run itself.",
    intro:
      "Follow-ups, reminders, data entry, invoices, reports — the jobs that eat your week. We map your workflows and automate the repetitive parts so your team spends time on work that grows the business.",
    outcomes: [
      "Hours of admin taken off your plate every week",
      "Fewer mistakes and nothing forgotten",
      "Lower operating costs as you grow",
    ],
    includes: [
      "Workflow mapping",
      "Lead and customer follow-up automations",
      "Appointment reminders and review requests",
      "Data entry, CRM and reporting automations",
      "Monitoring and ongoing improvements",
    ],
    idealFor: "Teams losing hours to copy-paste work, chasing and manual updates.",
    faqs: [
      {
        q: "What can be automated?",
        a: "Most repeatable tasks: follow-ups, reminders, moving data between apps, reports and more. We'll identify the best candidates on the call.",
      },
      {
        q: "Do I need new software?",
        a: "Usually not. We connect and automate the tools you already use wherever possible.",
      },
    ],
  },
];

export function findService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const PROCESS = [
  {
    code: "step_01",
    title: "Discovery call",
    text: "A free call to learn your business and find where you're losing leads, time and money.",
  },
  {
    code: "step_02",
    title: "Your plan",
    text: "A clear recommendation of what to build first and why, tailored to your goals.",
  },
  {
    code: "step_03",
    title: "We build",
    text: "Ads, website, SEO and AI tools set up, connected and tested end to end.",
  },
  {
    code: "step_04",
    title: "Grow & optimise",
    text: "Monthly reporting and tuning so results keep improving.",
  },
] as const;

export const GENERAL_FAQS = [
  {
    q: "What kind of businesses do you work with?",
    a: "Small and local businesses — especially service businesses that rely on calls, quotes and bookings. If we're not the right fit, we'll tell you.",
  },
  {
    q: "Do I need to understand AI or marketing?",
    a: "Not at all. We handle the technical side and explain everything in plain language.",
  },
  {
    q: "How much does it cost?",
    a: "Every business is different, so we scope the work on a free call once we understand your goals. There's no obligation.",
  },
  {
    q: "Do you lock clients into long contracts?",
    a: "No. We want you to stay because it's working.",
  },
  {
    q: "Who owns the accounts and website?",
    a: "You do — your ad accounts, domain, website and data stay yours.",
  },
] as const;

/** Options for the "what do you need help with" field on the call form. */
export const CALL_TOPICS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: s.name })),
  { value: "not-sure", label: "Not sure yet — I want advice" },
] as const;
