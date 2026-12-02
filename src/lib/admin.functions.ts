import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AdminContext = { userId: string };

/**
 * Confirms the caller is an admin. The very first signed-in user claims the
 * admin seat (one-time bootstrap while no admin exists yet).
 */
async function assertAdmin(context: AdminContext) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: existing } = await supabaseAdmin
    .from("user_roles")
    .select("user_id")
    .eq("role", "admin");

  if (!existing || existing.length === 0) {
    await supabaseAdmin.from("user_roles").insert({ user_id: context.userId, role: "admin" });
    return supabaseAdmin;
  }
  if (!existing.some((row) => row.user_id === context.userId)) {
    throw new Error("Forbidden");
  }
  return supabaseAdmin;
}

export const getAdminAccess = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    try {
      await assertAdmin({ userId: context.userId });
      return { isAdmin: true as const };
    } catch {
      return { isAdmin: false as const };
    }
  });

export type AdminOverview = {
  registrations: number;
  contacts: number;
  messages: number;
  inquiries: number;
  webOrders: number;
  walkthroughs: number;
  emails: number;
};

export const getAdminOverview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminOverview> => {
    const db = await assertAdmin({ userId: context.userId });
    const count = async (table: string) => {
      const { count: n } = await db
        .from(table as never)
        .select("*", { count: "exact", head: true });
      return n ?? 0;
    };
    const [registrations, contacts, messages, inquiries, webOrders, walkthroughs, emails] =
      await Promise.all([
        count("registrations"),
        count("contacts"),
        count("contact_messages"),
        count("business_inquiries"),
        count("web_design_orders"),
        count("walkthrough_inquiries"),
        count("notification_logs"),
      ]);
    return { registrations, contacts, messages, inquiries, webOrders, walkthroughs, emails };
  });

export type AdminRegistration = {
  id: string;
  reference: string;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string | null;
  status: string;
  payment_status: string;
  created_at: string;
  class_title: string | null;
  starts_at: string | null;
};

export const listRegistrations = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminRegistration[]> => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("registrations")
      .select(
        "id, reference, first_name, last_name, email, phone, status, payment_status, created_at, classes(title), class_sessions(starts_at)",
      )
      .order("created_at", { ascending: false })
      .limit(500);
    return (data ?? []).map((row) => {
      const r = row as unknown as AdminRegistration & {
        classes: { title: string } | null;
        class_sessions: { starts_at: string } | null;
      };
      return {
        id: r.id,
        reference: r.reference,
        first_name: r.first_name,
        last_name: r.last_name,
        email: r.email,
        phone: r.phone,
        status: r.status,
        payment_status: r.payment_status,
        created_at: r.created_at,
        class_title: r.classes?.title ?? null,
        starts_at: r.class_sessions?.starts_at ?? null,
      };
    });
  });

export const listContacts = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("contacts")
      .select("id, first_name, last_name, email, phone, country, primary_interest, source_page, created_at")
      .order("created_at", { ascending: false })
      .limit(1000);
    return data ?? [];
  });

export const listMessages = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("contact_messages")
      .select("id, name, email, phone, reason, message, status, created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    return data ?? [];
  });

export const listBusinessInquiries = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("business_inquiries")
      .select(
        "id, contact_name, organization, email, phone, organization_type, participants, timeframe, details, status, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(500);
    return data ?? [];
  });

export const listWebDesignOrders = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("web_design_orders")
      .select(
        "id, reference, full_name, email, phone, business_name, notes, status, payment_status, amount_cents, currency, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(500);
    return data ?? [];
  });

export type AdminWalkthroughInquiry = {
  id: string;
  reference: string;
  full_name: string;
  email: string;
  phone: string | null;
  brokerage: string | null;
  listing_location: string | null;
  notes: string | null;
  status: string;
  created_at: string;
};

export const listWalkthroughInquiries = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminWalkthroughInquiry[]> => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("walkthrough_inquiries")
      .select(
        "id, reference, full_name, email, phone, brokerage, listing_location, notes, status, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(500);
    return (data ?? []) as unknown as AdminWalkthroughInquiry[];
  });

export type AdminEmailLog = {
  id: string;
  template_key: string | null;
  recipient: string | null;
  subject: string | null;
  status: string;
  related_type: string | null;
  related_reference: string | null;
  created_at: string;
};

export const listEmailLogs = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminEmailLog[]> => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("notification_logs")
      .select("id, template_key, recipient, subject, status, related_type, related_reference, created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    return (data ?? []) as unknown as AdminEmailLog[];
  });

export const getEmailLog = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => ({ id: String(data.id) }))
  .handler(async ({ data, context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data: row } = await db
      .from("notification_logs")
      .select("id, template_key, recipient, subject, body_html, status, provider_response, created_at")
      .eq("id", data.id)
      .maybeSingle();
    return row ?? null;
  });

export type OutreachLead = {
  id: string;
  business: string;
  contact_name: string | null;
  category: string | null;
  market: string | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  total_score: number | null;
  wave: string | null;
  observation: string | null;
  outreach_hook: string | null;
  email_angle: string | null;
  status: string;
  source_url: string | null;
  lead_group: string;
};

export const listOutreachLeads = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<OutreachLead[]> => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("outreach_leads")
      .select(
        "id, business, contact_name, category, market, website, email, phone, total_score, wave, observation, outreach_hook, email_angle, status, source_url, lead_group",
      )
      .order("total_score", { ascending: false })
      .limit(2000);
    return (data ?? []) as unknown as OutreachLead[];
  });

export type StarterKitLead = {
  id: string;
  created_at: string;
  first_name: string | null;
  last_name: string | null;
  email: string;
  phone: string | null;
  country: string | null;
  interest: string | null;
  source_page: string | null;
  campaign: string | null;
  marketing_ok: boolean;
};

export const listStarterKitLeads = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<StarterKitLead[]> => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("marketing_consents")
      .select(
        "id, granted, created_at, contacts(id, first_name, last_name, email, phone, country, primary_interest, source_page, campaign)",
      )
      .eq("source", "starter_kit")
      .eq("channel", "email")
      .order("created_at", { ascending: false })
      .limit(1000);

    const seen = new Set<string>();
    const rows: StarterKitLead[] = [];
    for (const raw of data ?? []) {
      const row = raw as unknown as {
        id: string;
        granted: boolean;
        created_at: string;
        contacts: {
          id: string;
          first_name: string | null;
          last_name: string | null;
          email: string;
          phone: string | null;
          country: string | null;
          primary_interest: string | null;
          source_page: string | null;
          campaign: string | null;
        } | null;
      };
      const c = row.contacts;
      if (!c || seen.has(c.id)) continue;
      seen.add(c.id);
      rows.push({
        id: row.id,
        created_at: row.created_at,
        first_name: c.first_name,
        last_name: c.last_name,
        email: c.email,
        phone: c.phone,
        country: c.country,
        interest: c.primary_interest,
        source_page: c.source_page,
        campaign: c.campaign,
        marketing_ok: row.granted,
      });
    }
    return rows;
  });

type LeadRow = {
  id: string;
  business: string;
  contact_name: string | null;
  category: string | null;
  market: string | null;
  website: string | null;
  email: string | null;
  observation: string | null;
  outreach_hook: string | null;
  email_angle: string | null;
  status: string;
};

const LEAD_COLS =
  "id, business, contact_name, category, market, website, email, observation, outreach_hook, email_angle, status, lead_group";

type LeadTemplate = "website" | "realestate";

function normalizeTemplate(value: unknown): LeadTemplate {
  return value === "realestate" ? "realestate" : "website";
}

type BuiltEmail = {
  subject: string;
  templateKey: string;
  html: string;
  replyTo?: string;
  fromName?: string;
};

async function buildFor(template: LeadTemplate, row: LeadRow): Promise<BuiltEmail> {
  if (template === "realestate") {
    const { buildAgentEmail } = await import("./agent-outreach.server");
    return buildAgentEmail(row);
  }
  const { buildLeadEmail } = await import("./lead-outreach.server");
  return buildLeadEmail(row);
}

export const previewLeadEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; template?: string }) => ({
    id: String(data.id),
    template: normalizeTemplate(data?.template),
  }))
  .handler(async ({ data, context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data: row } = await db
      .from("outreach_leads")
      .select(LEAD_COLS)
      .eq("id", data.id)
      .maybeSingle();
    if (!row) return null;
    const built = await buildFor(data.template, row as unknown as LeadRow);
    return { to: (row as unknown as LeadRow).email, ...built };
  });

async function sendOne(
  db: Awaited<ReturnType<typeof assertAdmin>>,
  row: LeadRow,
  template: LeadTemplate = "website",
) {
  if (!row.email) return { sent: false, error: "no_email" as const };
  const { sendEmail } = await import("./email.server");
  const built = await buildFor(template, row);
  const result = await sendEmail({
    to: row.email,
    subject: built.subject,
    html: built.html,
    ...(built.replyTo ? { replyTo: built.replyTo } : {}),
    ...(built.fromName ? { fromName: built.fromName } : {}),
    templateKey: built.templateKey,
    relatedType: "outreach_lead",
    relatedReference: row.id,
  });
  await db
    .from("outreach_leads")
    .update({
      status: result.sent ? "emailed" : "send_failed",
      last_contacted: new Date().toISOString(),
    })
    .eq("id", row.id);
  return result;
}

export const sendLeadEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; template?: string }) => ({
    id: String(data.id),
    template: normalizeTemplate(data?.template),
  }))
  .handler(async ({ data, context }) => {
    const db = await assertAdmin({ userId: context.userId });
    const { data: row } = await db
      .from("outreach_leads")
      .select(LEAD_COLS)
      .eq("id", data.id)
      .maybeSingle();
    if (!row) return { sent: false, error: "not_found" };
    return sendOne(db, row as unknown as LeadRow, data.template);
  });

export const sendLeadBatch = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { limit?: number; angle?: string; template?: string; group?: string }) => ({
    limit: Math.min(Math.max(Number(data?.limit ?? 10), 1), 25),
    angle: data?.angle && data.angle !== "all" ? String(data.angle) : null,
    group: data?.group && data.group !== "all" ? String(data.group) : null,
    template: normalizeTemplate(data?.template),
  }))
  .handler(async ({ data, context }) => {
    const db = await assertAdmin({ userId: context.userId });
    let query = db
      .from("outreach_leads")
      .select(LEAD_COLS)
      .not("email", "is", null)
      .neq("status", "emailed")
      .order("total_score", { ascending: false })
      .limit(data.limit);
    if (data.angle) query = query.eq("email_angle", data.angle);
    if (data.group) query = query.eq("lead_group", data.group);
    const { data: rows } = await query;

    let sent = 0;
    let failed = 0;
    for (const raw of (rows ?? []) as unknown as LeadRow[]) {
      const result = await sendOne(db, raw, data.template);
      if (result.sent) sent += 1;
      else failed += 1;
      await new Promise((r) => setTimeout(r, 700));
    }
    return { sent, failed, remaining: Math.max((rows ?? []).length - sent - failed, 0) };
  });

export type DemoClick = {
  id: string;
  lead_id: string | null;
  demo: string;
  campaign: string | null;
  created_at: string;
};

export const listDemoClicks = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<DemoClick[]> => {
    const db = await assertAdmin({ userId: context.userId });
    const { data } = await db
      .from("demo_clicks")
      .select("id, lead_id, demo, campaign, created_at")
      .order("created_at", { ascending: false })
      .limit(5000);
    return (data ?? []) as unknown as DemoClick[];
  });
