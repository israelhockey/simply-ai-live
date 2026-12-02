import { createServerFn } from "@tanstack/react-start";
import type {
  ClassWithSessions,
  PublicSettings,
  ResourceRow,
  SessionRow,
  TestimonialRow,
  ToolRow,
} from "./types";

const CLASS_COLUMNS =
  "id, slug, title, outcome, description, category, level, format, duration_minutes, language, base_price_cents, currency, is_free, capacity, replay_included, replay_policy, image_url, learn_points, agenda, audience, requirements, questions_policy, cancellation_policy, seo_title, seo_description, sort_order";

const SESSION_COLUMNS =
  "id, class_id, starts_at, event_timezone, language, format, capacity, seats_taken, price_cents, currency, venue_name, venue_address, status, registration_cutoff_hours";

export const listClasses = createServerFn({ method: "GET" }).handler(
  async (): Promise<ClassWithSessions[]> => {
    const { getPublicClient } = await import("./supabase-public.server");
    const supabase = getPublicClient();
    const [{ data: classes }, { data: sessions }] = await Promise.all([
      supabase.from("classes").select(CLASS_COLUMNS).eq("status", "published").order("sort_order"),
      supabase
        .from("class_sessions")
        .select(SESSION_COLUMNS)
        .gte("starts_at", new Date().toISOString())
        .order("starts_at"),
    ]);
    const rows = (classes ?? []) as unknown as ClassWithSessions[];
    const allSessions = (sessions ?? []) as unknown as SessionRow[];
    return rows.map((c) => ({ ...c, sessions: allSessions.filter((s) => s.class_id === c.id) }));
  },
);

export const getClassBySlug = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => ({ slug: String(data.slug).slice(0, 120) }))
  .handler(async ({ data }): Promise<ClassWithSessions | null> => {
    const { getPublicClient } = await import("./supabase-public.server");
    const supabase = getPublicClient();
    const { data: cls } = await supabase
      .from("classes")
      .select(CLASS_COLUMNS)
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();
    if (!cls) return null;
    const record = cls as unknown as ClassWithSessions;
    const { data: sessions } = await supabase
      .from("class_sessions")
      .select(SESSION_COLUMNS)
      .eq("class_id", record.id)
      .gte("starts_at", new Date().toISOString())
      .order("starts_at");
    return { ...record, sessions: (sessions ?? []) as unknown as SessionRow[] };
  });

export const getSessionById = createServerFn({ method: "GET" })
  .inputValidator((data: { id: string }) => ({ id: String(data.id).slice(0, 60) }))
  .handler(async ({ data }): Promise<{ session: SessionRow; klass: ClassWithSessions } | null> => {
    const { getPublicClient } = await import("./supabase-public.server");
    const supabase = getPublicClient();
    const { data: session } = await supabase
      .from("class_sessions")
      .select(SESSION_COLUMNS)
      .eq("id", data.id)
      .maybeSingle();
    if (!session) return null;
    const row = session as unknown as SessionRow;
    const { data: cls } = await supabase
      .from("classes")
      .select(CLASS_COLUMNS)
      .eq("id", row.class_id)
      .eq("status", "published")
      .maybeSingle();
    if (!cls) return null;
    return { session: row, klass: { ...(cls as unknown as ClassWithSessions), sessions: [row] } };
  });

export const listResources = createServerFn({ method: "GET" }).handler(
  async (): Promise<ResourceRow[]> => {
    const { getPublicClient } = await import("./supabase-public.server");
    const { data } = await getPublicClient()
      .from("resources")
      .select("id, slug, title, description, cover_image_url, audience, category, status, file_url")
      .in("status", ["active", "coming_soon"])
      .order("sort_order");
    return (data ?? []) as unknown as ResourceRow[];
  },
);

export const listTools = createServerFn({ method: "GET" }).handler(async (): Promise<ToolRow[]> => {
  const { getPublicClient } = await import("./supabase-public.server");
  const { data } = await getPublicClient()
    .from("affiliate_tools")
    .select(
      "id, name, slug, logo_url, description, best_for, outcome_group, difficulty, has_free_plan, starting_price, advantages, limitations, used_in_class, public_url, is_affiliate, disclosure_text",
    )
    .eq("is_active", true)
    .order("sort_order");
  return (data ?? []) as unknown as ToolRow[];
});

export const listTestimonials = createServerFn({ method: "GET" }).handler(
  async (): Promise<TestimonialRow[]> => {
    const { getPublicClient } = await import("./supabase-public.server");
    const { data } = await getPublicClient()
      .from("testimonials")
      .select("id, name, photo_url, location, class_attended, quote, featured")
      .eq("approved", true)
      .order("featured", { ascending: false });
    return (data ?? []) as unknown as TestimonialRow[];
  },
);

export const getPublicSettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicSettings> => {
    const { getPublicClient } = await import("./supabase-public.server");
    const { data } = await getPublicClient()
      .from("site_settings")
      .select("key, value")
      .eq("is_public", true);
    const settings: PublicSettings = {};
    for (const row of (data ?? []) as { key: string; value: string | number | boolean | null }[]) {
      settings[row.key] = row.value;
    }
    return settings;
  },
);
