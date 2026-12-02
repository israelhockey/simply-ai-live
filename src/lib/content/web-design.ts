import showcase3d from "@/assets/webdesign/showcase-3d.jpg";
import showcaseRestaurant from "@/assets/webdesign/showcase-restaurant.jpg";
import showcaseClinic from "@/assets/webdesign/showcase-clinic.jpg";
import showcaseShop from "@/assets/webdesign/showcase-shop.jpg";
import showcasePortfolio from "@/assets/webdesign/showcase-portfolio.jpg";
import showcaseLocal from "@/assets/webdesign/showcase-local.jpg";
import showcaseTech from "@/assets/webdesign/showcase-tech.jpg";
import showcaseEvents from "@/assets/webdesign/showcase-events.jpg";

export type ShowcaseCategory = "3d" | "business" | "shop" | "personal";

export type ShowcaseItem = {
  id: string;
  title: string;
  style: string;
  blurb: string;
  category: ShowcaseCategory;
  image: string;
  wide?: boolean;
};

export const SHOWCASE_FILTERS: { id: "all" | ShowcaseCategory; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "3d", label: "3D & animated" },
  { id: "business", label: "Business" },
  { id: "shop", label: "Shops" },
  { id: "personal", label: "Personal" },
];

export const SHOWCASE: ShowcaseItem[] = [
  {
    id: "3d-product",
    title: "3D product launch",
    style: "Animated & immersive",
    blurb: "Floating 3D product, glowing dark backdrop, motion on scroll. The kind of site people screenshot.",
    category: "3d",
    image: showcase3d,
    wide: true,
  },
  {
    id: "restaurant",
    title: "Restaurant & bar",
    style: "Cinematic photography",
    blurb: "Full-screen food photography, elegant type, table bookings built in.",
    category: "business",
    image: showcaseRestaurant,
  },
  {
    id: "clinic",
    title: "Clinic & professional",
    style: "Clean and trusted",
    blurb: "Calm, credible layout with an appointment form and review badges front and centre.",
    category: "business",
    image: showcaseClinic,
  },
  {
    id: "shop",
    title: "Online shop",
    style: "E-commerce",
    blurb: "Product grid, search, cart and checkout — ready to take orders.",
    category: "shop",
    image: showcaseShop,
  },
  {
    id: "portfolio",
    title: "Portfolio",
    style: "Editorial & minimal",
    blurb: "Huge type, gallery grid, all the white space. Perfect for creatives and consultants.",
    category: "personal",
    image: showcasePortfolio,
  },
  {
    id: "local",
    title: "Local trade",
    style: "One page, one job",
    blurb: "Bright, friendly and built around one big call button that makes the phone ring.",
    category: "business",
    image: showcaseLocal,
  },
  {
    id: "tech",
    title: "Software & startup",
    style: "Dark mode",
    blurb: "Gradient glow, product preview and pricing tiers. Looks funded on day one.",
    category: "3d",
    image: showcaseTech,
    wide: true,
  },
  {
    id: "events",
    title: "Events & venue",
    style: "Warm & elegant",
    blurb: "Gallery, dates and ticket booking in a look that matches the occasion.",
    category: "shop",
    image: showcaseEvents,
  },
];

export const STYLE_OPTIONS = [
  "Not sure — recommend one for me",
  "3D & animated",
  "Restaurant / food",
  "Clinic / professional service",
  "Online shop",
  "Portfolio",
  "Local trade, one page",
  "Software / startup, dark mode",
  "Events / venue",
];

export const INCLUDED = [
  "Up to 5 pages, written and designed for you",
  "Works on mobile, tablet and desktop",
  "Contact form that emails you new leads",
  "Your photos, logo and text, or we help create them",
  "Basic Google setup",
  "Hosting, security and updates included while on the plan",
  "2 small edits per month",
  "First draft in 24 hours",
];

export const STEPS = [
  { time: "60 seconds", title: "Apply", body: "Apply in 60 seconds, no charge." },
  { time: "Within a few hours", title: "We text you", body: "We text you and collect your details." },
  { time: "Within 24 hours of receiving your details", title: "Your first draft", body: "First draft in 24 hours, plus a round of changes." },
  { time: "At launch", title: "Your site goes live", body: "Your first $79 payment starts then." },
];

export const FAQS = [
  { q: "Is it really $0 down?", a: "Yes. Nothing is charged when you apply or while we design your draft. Your first payment is when your site goes live." },
  { q: "What happens after 10 months?", a: "After 10 payments ($790 total), the website is fully yours. Stay on our optional $39/month Care Plan for hosting, security, small monthly edits and support, or take it anywhere." },
  { q: "Can I cancel?", a: "Anytime. Pay the remaining balance of the $790 to keep your site, or let it go offline with nothing further owed. Your domain always stays yours." },
  { q: "What if I don't like the draft?", a: "Cancel before launch and you pay nothing." },
  { q: "Do I need a domain?", a: "Pointing a domain you already own is free. We can register a new one for you for $60. Your domain name always stays yours." },
];

export const CUSTOM_TOOLS = [
  {
    name: "Your own email sender",
    replaces: "instead of Mailchimp",
    saves: "$30–$300 a month",
    body: "Send newsletters and offers to your customer list from your own system, with your branding and no per-contact fee.",
  },
  {
    name: "Your own short links",
    replaces: "instead of Bitly / TinyURL",
    saves: "$10–$35 a month",
    body: "Tidy links on your own web address, with click tracking so you can see what people actually open.",
  },
  {
    name: "Your own online shop",
    replaces: "instead of Shopify",
    saves: "$40–$100 a month plus fees",
    body: "Products, cart and card payments built into your own site. You keep more of every sale.",
  },
  {
    name: "Bookings and appointments",
    replaces: "instead of Calendly / booking apps",
    saves: "$15–$60 a month",
    body: "Customers pick a time, you get the calendar entry, everyone gets a confirmation. No third-party page.",
  },
  {
    name: "Customer and job tracker",
    replaces: "instead of a CRM subscription",
    saves: "$25–$150 a month",
    body: "One simple screen with your leads, jobs and notes, set up the way your business actually works.",
  },
  {
    name: "Invoices and quotes",
    replaces: "instead of invoicing software",
    saves: "$20–$70 a month",
    body: "Create, send and track quotes and invoices with your logo on them, straight from your own dashboard.",
  },
];
