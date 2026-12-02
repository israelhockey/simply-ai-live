import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { WEBSITE_PLAN, websiteApplicationSchema } from "./website-plan";

const email = z.string().trim().email("Please enter a valid email address").max(255);
const phone = z.string().trim().max(40).optional().or(z.literal(""));
const name = z.string().trim().min(1, "This field is required").max(80);

function reference(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function upsertContact(
  db: Awaited<ReturnType<typeof admin>>,
  input: {
    first_name?: string | undefined;
    last_name?: string | undefined;
    email: string;
    phone?: string | undefined;
    country?: string | undefined;
    primary_interest?: string | undefined;
    source_page?: string | undefined;
    campaign?: string | undefined;
    referral_source?: string | undefined;
  },
) {
  const { data } = await db
    .from("contacts")
    .upsert(
      {
        first_name: input.first_name ?? null,
        last_name: input.last_name ?? null,
        email: input.email.trim(),
        phone: input.phone || null,
        country: input.country ?? null,
        primary_interest: input.primary_interest ?? null,
        source_page: input.source_page ?? null,
        campaign: input.campaign ?? null,
        referral_source: input.referral_source ?? null,
      },
      { onConflict: "email_normalized" },
    )
    .select("id")
    .single();
  return data?.id as string | undefined;
}

async function recordConsents(
  db: Awaited<ReturnType<typeof admin>>,
  contactId: string,
  source: string,
  emailConsent: boolean,
  whatsappConsent: boolean,
) {
  await db.from("marketing_consents").insert([
    {
      contact_id: contactId,
      channel: "email",
      granted: emailConsent,
      source,
      consent_text: "Send me free AI tips, useful resources, and information about upcoming classes.",
    },
    {
      contact_id: contactId,
      channel: "whatsapp",
      granted: whatsappConsent,
      source,
      consent_text: "I would also like to receive occasional Simply AI Live updates by WhatsApp.",
    },
  ]);
}

const leadSchema = z.object({
  firstName: name,
  email,
  phone,
  interest: z.enum(["everyday", "business", "both"]).default("both"),
  emailConsent: z.boolean().default(false),
  whatsappConsent: z.boolean().default(false),
  sourcePage: z.string().max(200).optional(),
  campaign: z.string().max(120).optional(),
});

export const submitStarterKitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const db = await admin();
    const contactId = await upsertContact(db, {
      first_name: data.firstName,
      email: data.email,
      phone: data.phone || undefined,
      primary_interest: data.interest,
      source_page: data.sourcePage,
      campaign: data.campaign,
    });
    if (!contactId) throw new Error("We could not save your details. Please try again.");
    await recordConsents(db, contactId, "starter_kit", data.emailConsent, data.whatsappConsent);

    const { data: resource } = await db
      .from("resources")
      .select("id, file_url, title")
      .eq("slug", "25-chatgpt-prompts")
      .maybeSingle();

    if (resource?.id) {
      await db.from("resource_downloads").insert({
        resource_id: resource.id,
        contact_id: contactId,
        source_page: data.sourcePage ?? null,
        campaign: data.campaign ?? null,
      });
    }
    await db.from("analytics_events").insert({
      event_name: "free_resource_requested",
      path: data.sourcePage ?? null,
      contact_id: contactId,
      campaign: data.campaign ?? null,
    });

    const { sendEmail, layout, buttonRow, serviceList } = await import("./email.server");
    const SITE = "https://simplyailive.com";
    await sendEmail({
      templateKey: "starter_kit",
      relatedType: "starter_kit",
      relatedReference: data.email.trim(),
      to: data.email.trim(),
      subject: "Here's your free AI Starter Kit",
      html: layout({
        heading: `Thanks, ${data.firstName} — here's your Starter Kit`,
        intro:
          "It's ready right now. Read it on your phone, or download it as a PDF and print it out — it's yours to keep, free.",
        blocks: [
          buttonRow([
            { href: `${SITE}/starter-kit?download=1`, label: "Download the PDF", primary: true },
            { href: `${SITE}/starter-kit`, label: "Read it online" },
          ]),
          `<p style="margin:26px 0 0;font-size:16px;line-height:1.6;color:#3b4560">Inside you'll find:</p>`,
          `<ul style="margin:10px 0 0;padding-left:20px;font-size:16px;line-height:1.7;color:#3b4560">
            <li>30 copy-and-paste prompts for everyday life and small business</li>
            <li>The recipe for getting a good answer first time</li>
            <li>A 7-day plan — ten minutes a day</li>
            <li>Six safety rules, in plain English</li>
            <li>A glossary, free tools worth knowing, and a printable checklist</li>
          </ul>`,
          serviceList("Everything else we do", [
            {
              href: `${SITE}/classes`,
              name: "Live beginner classes",
              blurb: "Small, friendly, jargon-free classes online. ChatGPT basics, AI for everyday life, AI for small business, and building a website with AI.",
            },
            {
              href: `${SITE}/taster`,
              name: "Free 10-minute taster",
              blurb: "Try a short lesson first and see how it feels. No cost, no commitment.",
            },
            {
              href: `${SITE}/24-hour-website`,
              name: "24-hour website design — $0 down, $79/month",
              blurb: "Yours to keep after 10 months. First draft within 24 hours of receiving your details; first payment at launch.",
            },
            {
              href: `${SITE}/24-hour-website`,
              name: "Custom business tools",
              blurb: "Your own booking system, email sender, shop, short links or invoicing — built for you, so you can stop paying monthly for them.",
            },
            {
              href: `${SITE}/business`,
              name: "Training for your team",
              blurb: "Private group sessions for staff, teams and organisations.",
            },
            {
              href: `${SITE}/prompts`,
              name: "Free prompt library & tips",
              blurb: "Hundreds of ready-made prompts and plain-English guides, always free.",
            },
          ]),
        ],
      }),
    });


    return {
      ok: true as const,
      fileUrl: (resource?.file_url as string | null) ?? null,
      emailConnected: true,
    };
  });


export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ email, sourcePage: z.string().max(200).optional() }).parse(data),
  )
  .handler(async ({ data }) => {
    const db = await admin();
    const contactId = await upsertContact(db, { email: data.email, source_page: data.sourcePage });
    if (contactId) await recordConsents(db, contactId, "newsletter", true, false);
    await db.from("analytics_events").insert({ event_name: "newsletter_signup", path: data.sourcePage ?? null });
    return { ok: true as const };
  });

const registrationSchema = z.object({
  sessionId: z.string().uuid(),
  firstName: name,
  lastName: z.string().trim().max(80).optional().or(z.literal("")),
  email,
  phone,
  country: z.string().trim().max(80).optional().or(z.literal("")),
  goal: z.string().trim().max(500).optional().or(z.literal("")),
  timezone: z.string().max(60).optional(),
  emailConsent: z.boolean().default(false),
  whatsappConsent: z.boolean().default(false),
  discountCode: z.string().trim().max(40).optional().or(z.literal("")),
  sourcePage: z.string().max(200).optional(),
  campaign: z.string().max(120).optional(),
  idempotencyKey: z.string().min(6).max(80),
});

export const createRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => registrationSchema.parse(data))
  .handler(async ({ data }) => {
    const db = await admin();

    const existingOrder = await db
      .from("orders")
      .select("id, reference, metadata")
      .eq("idempotency_key", data.idempotencyKey)
      .maybeSingle();
    if (existingOrder.data) {
      const meta = existingOrder.data.metadata as { registration_reference?: string } | null;
      if (meta?.registration_reference) {
        return { ok: true as const, reference: meta.registration_reference, requiresPayment: false };
      }
    }

    const { data: session } = await db
      .from("class_sessions")
      .select("id, class_id, capacity, seats_taken, price_cents, currency, status, starts_at")
      .eq("id", data.sessionId)
      .maybeSingle();
    if (!session || session.status === "cancelled") {
      return { ok: false as const, error: "That date is no longer available. Please choose another." };
    }
    if (session.seats_taken >= session.capacity) {
      return { ok: false as const, error: "That date is now full. Please join the waitlist or choose another date." };
    }

    const { data: klass } = await db
      .from("classes")
      .select("id, title, slug, is_free")
      .eq("id", session.class_id)
      .maybeSingle();
    if (!klass) return { ok: false as const, error: "That class is no longer available." };

    const contactId = await upsertContact(db, {
      first_name: data.firstName,
      last_name: data.lastName || undefined,
      email: data.email,
      phone: data.phone || undefined,
      country: data.country || undefined,
      source_page: data.sourcePage,
      campaign: data.campaign,
    });
    if (!contactId) return { ok: false as const, error: "We could not save your details. Please try again." };
    await recordConsents(db, contactId, "registration", data.emailConsent, data.whatsappConsent);

    const isFree = klass.is_free || session.price_cents === 0;
    const orderReference = reference("AMS");
    const registrationReference = orderReference;

    const { data: order } = await db
      .from("orders")
      .insert({
        reference: orderReference,
        contact_id: contactId,
        amount_cents: isFree ? 0 : session.price_cents,
        currency: session.currency,
        status: isFree ? "complimentary" : "pending",
        provider: isFree ? null : "unconnected",
        discount_code: data.discountCode || null,
        idempotency_key: data.idempotencyKey,
        metadata: { registration_reference: registrationReference },
      })
      .select("id")
      .single();

    const { error: regError } = await db.from("registrations").insert({
      reference: registrationReference,
      class_id: klass.id,
      session_id: session.id,
      contact_id: contactId,
      order_id: order?.id ?? null,
      first_name: data.firstName,
      last_name: data.lastName || null,
      email: data.email.trim(),
      phone: data.phone || null,
      country: data.country || null,
      goal: data.goal || null,
      status: isFree ? "confirmed" : "pending_payment",
      payment_status: isFree ? "not_required" : "pending",
      timezone: data.timezone ?? null,
      source_page: data.sourcePage ?? null,
      campaign: data.campaign ?? null,
      discount_code: data.discountCode || null,
    });

    if (regError) {
      if (regError.code === "23505") {
        return {
          ok: false as const,
          error: "You are already registered for this date with that email address.",
        };
      }
      return { ok: false as const, error: "We could not complete your registration. Please try again." };
    }

    if (isFree) {
      await db
        .from("class_sessions")
        .update({ seats_taken: session.seats_taken + 1 })
        .eq("id", session.id);
    }

    await db.from("analytics_events").insert({
      event_name: isFree ? "registration_completed" : "checkout_started",
      path: data.sourcePage ?? null,
      class_id: klass.id,
      session_id: session.id,
      contact_id: contactId,
      campaign: data.campaign ?? null,
    });

    {
      const { sendEmail, layout, detailList } = await import("./email.server");
      const { formatFullDate, multiZoneLine } = await import("./format");
      const tz = data.timezone || "Asia/Jerusalem";
      await sendEmail({
        templateKey: isFree ? "class_booked_free" : "class_booked_pending",
        relatedType: "registration",
        relatedReference: registrationReference,
        to: data.email.trim(),
        subject: isFree
          ? `You're booked: ${klass.title}`
          : `Your spot is booked: ${klass.title}`,
        html: layout({
          heading: `Thanks, ${data.firstName} — your spot is booked`,
          intro: isFree
            ? "Here are your class details. We will email your joining link before the class starts."
            : "Your spot is saved. There is nothing to pay right now — we will email you a secure payment link 24 hours before the class starts, and your joining link comes with it.",
          blocks: [
            detailList([
              ["Class", klass.title],
              ["Date", formatFullDate(session.starts_at, tz)],
              ["Times", multiZoneLine(session.starts_at)],
              ["Booking reference", registrationReference],
            ]),
          ],
          cta: {
            href: `https://simplyailive.com/confirmation/${registrationReference}`,
            label: "View my booking",
          },
        }),
      });
    }

    return { ok: true as const, reference: registrationReference, requiresPayment: !isFree };

  });

export const getRegistrationByReference = createServerFn({ method: "GET" })
  .inputValidator((data: { reference: string }) => ({
    reference: String(data.reference).trim().slice(0, 40),
  }))
  .handler(async ({ data }) => {
    const db = await admin();
    const { data: reg } = await db
      .from("registrations")
      .select(
        "reference, first_name, email, status, payment_status, timezone, class_id, session_id",
      )
      .eq("reference", data.reference)
      .maybeSingle();
    if (!reg) return null;
    const { data: klass } = await db
      .from("classes")
      .select("title, slug, duration_minutes, outcome")
      .eq("id", reg.class_id)
      .maybeSingle();
    const { data: session } = await db
      .from("class_sessions")
      .select("starts_at, event_timezone, language, format, venue_name, venue_address")
      .eq("id", reg.session_id)
      .maybeSingle();
    return { registration: reg, klass, session };
  });

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ sessionId: z.string().uuid(), name, email, phone }).parse(data),
  )
  .handler(async ({ data }) => {
    const db = await admin();
    const { count } = await db
      .from("waitlist_entries")
      .select("id", { count: "exact", head: true })
      .eq("session_id", data.sessionId);
    await db.from("waitlist_entries").insert({
      session_id: data.sessionId,
      name: data.name,
      email: data.email.trim(),
      phone: data.phone || null,
      position: (count ?? 0) + 1,
    });
    return { ok: true as const };
  });

export const submitBusinessInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        contactName: name,
        organization: name,
        email,
        phone,
        country: z.string().trim().max(80).optional().or(z.literal("")),
        organizationType: z.string().trim().max(80).optional().or(z.literal("")),
        participants: z.string().trim().max(40).optional().or(z.literal("")),
        deliveryMode: z.string().trim().max(40).optional().or(z.literal("")),
        timeframe: z.string().trim().max(80).optional().or(z.literal("")),
        goals: z.string().trim().max(1500).optional().or(z.literal("")),
        details: z.string().trim().max(1500).optional().or(z.literal("")),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const db = await admin();
    const followUp = new Date();
    followUp.setDate(followUp.getDate() + 2);
    await db.from("business_inquiries").insert({
      contact_name: data.contactName,
      organization: data.organization,
      email: data.email.trim(),
      phone: data.phone || null,
      country: data.country || null,
      organization_type: data.organizationType || null,
      participants: data.participants || null,
      delivery_mode: data.deliveryMode || null,
      timeframe: data.timeframe || null,
      goals: data.goals || null,
      details: data.details || null,
      follow_up_due: followUp.toISOString(),
    });
    await db.from("analytics_events").insert({ event_name: "business_inquiry_submitted" });
    return { ok: true as const };
  });

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        name,
        email,
        phone,
        reason: z.string().trim().max(80).optional().or(z.literal("")),
        message: z.string().trim().min(1, "Please write a short message").max(2000),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const db = await admin();
    await db.from("contact_messages").insert({
      name: data.name,
      email: data.email.trim(),
      phone: data.phone || null,
      reason: data.reason || null,
      message: data.message,
    });
    await db.from("analytics_events").insert({ event_name: "contact_form_submitted" });
    return { ok: true as const };
  });

const webDesignSchema = websiteApplicationSchema.extend({
  sourcePage: z.string().max(200).optional(),
  campaign: z.string().max(120).optional(),
});

export const submitWebDesignOrder = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => webDesignSchema.parse(data))
  .handler(async ({ data }) => {
    const db = await admin();
    const orderReference = reference("WEB");

    await upsertContact(db, {
      first_name: data.fullName,
      email: data.email,
      phone: data.phone || undefined,
      primary_interest: "web_design",
      source_page: data.sourcePage,
      campaign: data.campaign,
    });

    const { error } = await db.from("web_design_orders").insert({
      reference: orderReference,
      full_name: data.fullName,
      email: data.email.trim(),
      phone: data.phone || null,
      business_name: data.businessName,
      business_description: data.businessType,
      notes: `Type of business: ${data.businessType}\nCity: ${data.city}\nCurrent website: ${data.websiteStatus}`,
      addons: [],
      amount_cents: WEBSITE_PLAN.total * 100,
      source_page: data.sourcePage ?? null,
      campaign: data.campaign ?? null,
    });
    if (error) {
      console.error("[website application] save failed", error.code, error.message);
      return { ok: false as const, error: "We could not save your request. Please try again." };
    }

    await db.from("analytics_events").insert({
      event_name: "web_design_order_submitted",
      path: data.sourcePage ?? null,
      campaign: data.campaign ?? null,
    });

    {
      const { sendEmail, layout, detailList } = await import("./email.server");
      await sendEmail({
        templateKey: "web_design_request",
        relatedType: "web_design_order",
        relatedReference: orderReference,
        to: data.email.trim(),
        subject: "We got your website application — nothing charged",
        html: layout({
          heading: `Thanks, ${data.fullName} — we have your application`,
          intro:
            "We'll text you within a few hours to collect your details. Your first draft is ready within 24 hours of receiving them, plus a round of changes.",
          blocks: [
            detailList([
              ["Business", data.businessName],
              ["Phone", data.phone || ""],
              ["Type of business", data.businessType],
              ["City", data.city],
              ["Current website", data.websiteStatus],
              ["Reference", orderReference],
            ]),
            `<p style="margin:20px 0 0;font-size:16px;line-height:1.6;color:#3b4560">$0 down. $79/month. Yours to keep after 10 months. Nothing is charged when you apply. Your first $79 payment happens when your site goes live.</p>`,
            `<p style="margin:20px 0 0;font-size:16px;line-height:1.6;color:#3b4560">After 10 payments ($790 total), the website is fully yours. Move it anywhere, or stay on our optional $39/month Care Plan for hosting, security, small monthly edits and support.</p>`,
            `<p style="margin:20px 0 0;font-size:16px;line-height:1.6;color:#3b4560">Cancel anytime: pay the remaining balance of the $790 to keep your website, or let it go offline with nothing further owed. Your domain always stays yours. Not happy with your first draft? Cancel before launch and you pay nothing.</p>`,
          ],
          cta: { href: "https://simplyailive.com/24-hour-website", label: "See what's included" },
        }),
      });
    }

    return { ok: true as const, reference: orderReference, paymentConnected: false };

  });

const walkthroughSchema = z.object({
  fullName: name,
  email,
  phone,
  brokerage: z.string().trim().max(160).optional().or(z.literal("")),
  listingLocation: z.string().trim().max(200).optional().or(z.literal("")),
  notes: z.string().trim().max(1500).optional().or(z.literal("")),
  sourcePage: z.string().max(200).optional(),
  campaign: z.string().max(120).optional(),
});

export const submitWalkthroughInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => walkthroughSchema.parse(data))
  .handler(async ({ data }) => {
    const db = await admin();
    const inquiryReference = reference("WTH");

    await upsertContact(db, {
      first_name: data.fullName,
      email: data.email,
      phone: data.phone || undefined,
      primary_interest: "real_estate_walkthrough",
      source_page: data.sourcePage,
      campaign: data.campaign,
    });

    const { error } = await db.from("walkthrough_inquiries").insert({
      reference: inquiryReference,
      full_name: data.fullName,
      email: data.email.trim(),
      phone: data.phone || null,
      brokerage: data.brokerage || null,
      listing_location: data.listingLocation || null,
      notes: data.notes || null,
      source_page: data.sourcePage ?? null,
      campaign: data.campaign ?? null,
    });
    if (error) {
      return { ok: false as const, error: "We could not save your request. Please try again." };
    }

    await db.from("analytics_events").insert({
      event_name: "walkthrough_inquiry_submitted",
      path: data.sourcePage ?? null,
      campaign: data.campaign ?? null,
    });

    {
      const { sendEmail, layout, detailList } = await import("./email.server");
      await sendEmail({
        templateKey: "walkthrough_inquiry",
        relatedType: "walkthrough_inquiry",
        relatedReference: inquiryReference,
        to: data.email.trim(),
        subject: "We got your listing walkthrough request",
        html: layout({
          heading: `Thanks, ${data.fullName} — we have your request`,
          intro:
            "We will call you shortly to talk through the listing and how the walkthrough will work. Nothing to arrange or pay right now.",
          blocks: [
            detailList([
              ["Listing area", data.listingLocation || ""],
              ["Agency", data.brokerage || ""],
              ["Phone", data.phone || ""],
              ["Reference", inquiryReference],
            ]),
          ],
          cta: { href: "https://israel.simplyailive.com", label: "See the example walkthrough again" },
        }),
      });
    }

    return { ok: true as const, reference: inquiryReference };
  });


export const trackEvent = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        eventName: z.string().max(60),
        path: z.string().max(200).optional(),
        classId: z.string().uuid().optional(),
        sessionId: z.string().uuid().optional(),
        campaign: z.string().max(120).optional(),
        referralSource: z.string().max(120).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const db = await admin();
    await db.from("analytics_events").insert({
      event_name: data.eventName,
      path: data.path ?? null,
      class_id: data.classId ?? null,
      session_id: data.sessionId ?? null,
      campaign: data.campaign ?? null,
      referral_source: data.referralSource ?? null,
    });
    return { ok: true as const };
  });

export const trackAffiliateClick = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z
      .object({
        toolId: z.string().uuid(),
        sourcePage: z.string().max(200).optional(),
        campaign: z.string().max(120).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const db = await admin();
    await db.from("affiliate_clicks").insert({
      tool_id: data.toolId,
      source_page: data.sourcePage ?? null,
      campaign: data.campaign ?? null,
    });
    await db.from("analytics_events").insert({
      event_name: "affiliate_link_clicked",
      path: data.sourcePage ?? null,
    });
    return { ok: true as const };
  });
