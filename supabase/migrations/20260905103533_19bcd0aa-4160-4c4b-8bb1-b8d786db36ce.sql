create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;

create type public.app_role as enum ('admin','staff');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid())
$$;

create policy "admins read roles" on public.user_roles for select to authenticated using (public.is_admin());

create table public.instructors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bio text,
  photo_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.instructors to anon, authenticated;
grant all on public.instructors to service_role;
alter table public.instructors enable row level security;
create policy "public read instructors" on public.instructors for select to anon, authenticated using (is_active);
create policy "admins manage instructors" on public.instructors for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_instructors_updated before update on public.instructors for each row execute function public.set_updated_at();

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  outcome text not null,
  description text not null default '',
  category text not null default 'beginner',
  level text not null default 'Beginner',
  format text not null default 'zoom',
  duration_minutes integer not null default 75 check (duration_minutes > 0),
  language text not null default 'English',
  base_price_cents integer not null default 0 check (base_price_cents >= 0),
  currency text not null default 'USD',
  is_free boolean not null default false,
  capacity integer not null default 40 check (capacity > 0),
  replay_included boolean not null default false,
  replay_policy text,
  image_url text,
  learn_points jsonb not null default '[]'::jsonb,
  agenda jsonb not null default '[]'::jsonb,
  audience jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  questions_policy text,
  cancellation_policy text,
  instructor_id uuid references public.instructors(id) on delete set null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  is_sample boolean not null default false,
  sort_order integer not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.classes to anon, authenticated;
grant all on public.classes to service_role;
alter table public.classes enable row level security;
create policy "public read published classes" on public.classes for select to anon, authenticated using (status = 'published');
create policy "admins manage classes" on public.classes for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_classes_updated before update on public.classes for each row execute function public.set_updated_at();
create index idx_classes_status on public.classes(status);

create table public.class_sessions (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  starts_at timestamptz not null,
  event_timezone text not null default 'Asia/Jerusalem',
  language text not null default 'English',
  format text not null default 'zoom',
  capacity integer not null default 40 check (capacity > 0),
  seats_taken integer not null default 0 check (seats_taken >= 0),
  price_cents integer not null default 0 check (price_cents >= 0),
  currency text not null default 'USD',
  zoom_link text,
  venue_name text,
  venue_address text,
  registration_cutoff_hours integer not null default 1,
  status text not null default 'scheduled' check (status in ('scheduled','cancelled','completed','rescheduled')),
  instructor_id uuid references public.instructors(id) on delete set null,
  is_sample boolean not null default false,
  history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.class_sessions to service_role;
alter table public.class_sessions enable row level security;
create policy "admins manage sessions" on public.class_sessions for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_sessions_updated before update on public.class_sessions for each row execute function public.set_updated_at();
create index idx_sessions_class on public.class_sessions(class_id, starts_at);

create view public.public_class_sessions
with (security_invoker = off) as
select s.id, s.class_id, s.starts_at, s.event_timezone, s.language, s.format,
       s.capacity, s.seats_taken, greatest(s.capacity - s.seats_taken, 0) as seats_remaining,
       s.price_cents, s.currency, s.venue_name, s.venue_address,
       s.registration_cutoff_hours, s.status
from public.class_sessions s
where s.status in ('scheduled','rescheduled');
grant select on public.public_class_sessions to anon, authenticated;

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  first_name text,
  last_name text,
  email text not null,
  email_normalized text generated always as (lower(trim(email))) stored,
  phone text,
  country text,
  primary_interest text,
  source_page text,
  campaign text,
  referral_source text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (email_normalized)
);
grant all on public.contacts to service_role;
alter table public.contacts enable row level security;
create policy "admins manage contacts" on public.contacts for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_contacts_updated before update on public.contacts for each row execute function public.set_updated_at();

create table public.contact_notes (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts(id) on delete cascade,
  author_id uuid,
  body text not null,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.contact_notes to authenticated;
grant all on public.contact_notes to service_role;
alter table public.contact_notes enable row level security;
create policy "admins manage contact notes" on public.contact_notes for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table public.marketing_consents (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts(id) on delete cascade,
  channel text not null check (channel in ('email','whatsapp')),
  granted boolean not null,
  source text,
  consent_text text,
  created_at timestamptz not null default now()
);
grant select on public.marketing_consents to authenticated;
grant all on public.marketing_consents to service_role;
alter table public.marketing_consents enable row level security;
create policy "admins read consents" on public.marketing_consents for select to authenticated using (public.is_admin());

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  contact_id uuid references public.contacts(id) on delete set null,
  amount_cents integer not null default 0,
  discount_cents integer not null default 0,
  currency text not null default 'USD',
  status text not null default 'pending' check (status in ('pending','paid','failed','refunded','partially_refunded','complimentary','manually_confirmed','cancelled')),
  provider text,
  provider_reference text,
  discount_code text,
  idempotency_key text unique,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.orders to service_role;
alter table public.orders enable row level security;
create policy "admins manage orders" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_orders_updated before update on public.orders for each row execute function public.set_updated_at();

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  class_id uuid not null references public.classes(id) on delete cascade,
  session_id uuid not null references public.class_sessions(id) on delete cascade,
  contact_id uuid not null references public.contacts(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  first_name text not null,
  last_name text,
  email text not null,
  phone text,
  country text,
  goal text,
  status text not null default 'confirmed' check (status in ('confirmed','pending_payment','cancelled','transferred','attended','no_show')),
  payment_status text not null default 'not_required' check (payment_status in ('not_required','pending','paid','failed','refunded','partially_refunded','complimentary','manually_confirmed')),
  attended boolean,
  timezone text,
  source_page text,
  campaign text,
  referral_source text,
  partner_source text,
  discount_code text,
  internal_notes text,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.registrations to service_role;
alter table public.registrations enable row level security;
create policy "admins manage registrations" on public.registrations for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_registrations_updated before update on public.registrations for each row execute function public.set_updated_at();
create unique index idx_reg_unique_person_session on public.registrations(session_id, lower(email)) where status <> 'cancelled';
create index idx_reg_session on public.registrations(session_id);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text not null default 'none',
  provider_reference text,
  amount_cents integer not null,
  currency text not null default 'USD',
  status text not null default 'pending',
  verified_at timestamptz,
  raw_event jsonb,
  created_at timestamptz not null default now()
);
grant all on public.payments to service_role;
alter table public.payments enable row level security;
create policy "admins read payments" on public.payments for select to authenticated using (public.is_admin());

create table public.refunds (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  amount_cents integer not null,
  reason text,
  recorded_by uuid,
  created_at timestamptz not null default now()
);
grant all on public.refunds to service_role;
alter table public.refunds enable row level security;
create policy "admins manage refunds" on public.refunds for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table public.waitlist_entries (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.class_sessions(id) on delete cascade,
  name text not null,
  email text not null,
  phone text,
  position integer,
  status text not null default 'waiting' check (status in ('waiting','offered','accepted','expired','cancelled')),
  offered_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
grant all on public.waitlist_entries to service_role;
alter table public.waitlist_entries enable row level security;
create policy "admins manage waitlist" on public.waitlist_entries for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table public.discount_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  kind text not null default 'percent' check (kind in ('percent','fixed','free')),
  value integer not null default 0,
  class_id uuid references public.classes(id) on delete cascade,
  organization text,
  max_uses integer,
  used_count integer not null default 0,
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.discount_codes to service_role;
alter table public.discount_codes enable row level security;
create policy "admins manage discounts" on public.discount_codes for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_discounts_updated before update on public.discount_codes for each row execute function public.set_updated_at();

create table public.discount_uses (
  id uuid primary key default gen_random_uuid(),
  discount_code_id uuid not null references public.discount_codes(id) on delete cascade,
  registration_id uuid references public.registrations(id) on delete set null,
  created_at timestamptz not null default now()
);
grant all on public.discount_uses to service_role;
alter table public.discount_uses enable row level security;
create policy "admins read discount uses" on public.discount_uses for select to authenticated using (public.is_admin());

create table public.partner_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  notes text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
grant all on public.partner_sources to service_role;
alter table public.partner_sources enable row level security;
create policy "admins manage partners" on public.partner_sources for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table public.resources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  cover_image_url text,
  audience text,
  category text,
  file_url text,
  requires_lead boolean not null default true,
  status text not null default 'coming_soon' check (status in ('active','coming_soon','archived')),
  download_count integer not null default 0,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.resources to anon, authenticated;
grant all on public.resources to service_role;
alter table public.resources enable row level security;
create policy "public read resources" on public.resources for select to anon, authenticated using (status in ('active','coming_soon'));
create policy "admins manage resources" on public.resources for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_resources_updated before update on public.resources for each row execute function public.set_updated_at();

create table public.resource_downloads (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid references public.resources(id) on delete set null,
  contact_id uuid references public.contacts(id) on delete set null,
  source_page text,
  campaign text,
  created_at timestamptz not null default now()
);
grant all on public.resource_downloads to service_role;
alter table public.resource_downloads enable row level security;
create policy "admins read downloads" on public.resource_downloads for select to authenticated using (public.is_admin());

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  photo_url text,
  location text,
  class_attended text,
  quote text not null,
  approved boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.testimonials to anon, authenticated;
grant all on public.testimonials to service_role;
alter table public.testimonials enable row level security;
create policy "public read approved testimonials" on public.testimonials for select to anon, authenticated using (approved);
create policy "admins manage testimonials" on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_testimonials_updated before update on public.testimonials for each row execute function public.set_updated_at();

create table public.business_inquiries (
  id uuid primary key default gen_random_uuid(),
  contact_name text not null,
  organization text not null,
  email text not null,
  phone text,
  country text,
  organization_type text,
  participants text,
  delivery_mode text,
  timeframe text,
  goals text,
  details text,
  status text not null default 'new' check (status in ('new','contacted','proposal_sent','won','lost')),
  follow_up_due timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.business_inquiries to service_role;
alter table public.business_inquiries enable row level security;
create policy "admins manage inquiries" on public.business_inquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_inquiries_updated before update on public.business_inquiries for each row execute function public.set_updated_at();

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  reason text,
  message text not null,
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);
grant all on public.contact_messages to service_role;
alter table public.contact_messages enable row level security;
create policy "admins manage messages" on public.contact_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table public.affiliate_tools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  logo_url text,
  description text not null default '',
  best_for text,
  outcome_group text not null default 'Start Using AI',
  difficulty text not null default 'Very Easy',
  has_free_plan boolean not null default false,
  starting_price text,
  advantages jsonb not null default '[]'::jsonb,
  limitations jsonb not null default '[]'::jsonb,
  used_in_class boolean not null default false,
  official_url text,
  standard_url text,
  affiliate_url text,
  affiliate_network text,
  application_status text,
  approval_status text,
  commission_type text,
  commission_amount text,
  cookie_duration text,
  geo_restrictions text,
  program_terms_url text,
  terms_verified_at date,
  disclosure_text text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.affiliate_tools to service_role;
alter table public.affiliate_tools enable row level security;
create policy "admins manage tools" on public.affiliate_tools for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_tools_updated before update on public.affiliate_tools for each row execute function public.set_updated_at();

create view public.public_affiliate_tools
with (security_invoker = off) as
select id, name, slug, logo_url, description, best_for, outcome_group, difficulty,
       has_free_plan, starting_price, advantages, limitations, used_in_class,
       coalesce(nullif(affiliate_url,''), nullif(standard_url,''), official_url) as go_url,
       (nullif(affiliate_url,'') is not null) as is_affiliate,
       disclosure_text, sort_order
from public.affiliate_tools where is_active;
grant select on public.public_affiliate_tools to anon, authenticated;

create table public.affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  tool_id uuid references public.affiliate_tools(id) on delete set null,
  source_page text,
  class_id uuid references public.classes(id) on delete set null,
  session_id uuid references public.class_sessions(id) on delete set null,
  campaign text,
  country text,
  created_at timestamptz not null default now()
);
grant all on public.affiliate_clicks to service_role;
alter table public.affiliate_clicks enable row level security;
create policy "admins read clicks" on public.affiliate_clicks for select to authenticated using (public.is_admin());

create table public.affiliate_conversions (
  id uuid primary key default gen_random_uuid(),
  tool_id uuid references public.affiliate_tools(id) on delete set null,
  status text not null default 'pending' check (status in ('pending','approved','paid','rejected')),
  amount_cents integer,
  currency text default 'USD',
  occurred_on date,
  notes text,
  created_at timestamptz not null default now()
);
grant all on public.affiliate_conversions to service_role;
alter table public.affiliate_conversions enable row level security;
create policy "admins manage conversions" on public.affiliate_conversions for all to authenticated using (public.is_admin()) with check (public.is_admin());

create table public.notification_templates (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  name text not null,
  channel text not null default 'email',
  subject text,
  body text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.notification_templates to service_role;
alter table public.notification_templates enable row level security;
create policy "admins manage templates" on public.notification_templates for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_templates_updated before update on public.notification_templates for each row execute function public.set_updated_at();

create table public.reminder_queue (
  id uuid primary key default gen_random_uuid(),
  template_key text not null,
  registration_id uuid references public.registrations(id) on delete cascade,
  session_id uuid references public.class_sessions(id) on delete cascade,
  channel text not null default 'email',
  send_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('draft','scheduled','queued','sent','delivered','failed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.reminder_queue to service_role;
alter table public.reminder_queue enable row level security;
create policy "admins manage reminders" on public.reminder_queue for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_reminders_updated before update on public.reminder_queue for each row execute function public.set_updated_at();

create table public.notification_logs (
  id uuid primary key default gen_random_uuid(),
  template_key text,
  channel text,
  recipient text,
  status text not null default 'draft',
  provider_response jsonb,
  created_at timestamptz not null default now()
);
grant all on public.notification_logs to service_role;
alter table public.notification_logs enable row level security;
create policy "admins read logs" on public.notification_logs for select to authenticated using (public.is_admin());

create table public.analytics_events (
  id bigserial primary key,
  event_name text not null,
  path text,
  class_id uuid,
  session_id uuid,
  contact_id uuid,
  campaign text,
  referral_source text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
grant all on public.analytics_events to service_role;
alter table public.analytics_events enable row level security;
create policy "admins read analytics" on public.analytics_events for select to authenticated using (public.is_admin());
create index idx_analytics_name_time on public.analytics_events(event_name, created_at);

create table public.site_content (
  id uuid primary key default gen_random_uuid(),
  key text not null,
  locale text not null default 'en',
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (key, locale)
);
grant select on public.site_content to anon, authenticated;
grant all on public.site_content to service_role;
alter table public.site_content enable row level security;
create policy "public read content" on public.site_content for select to anon, authenticated using (true);
create policy "admins manage content" on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_content_updated before update on public.site_content for each row execute function public.set_updated_at();

create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "admins manage settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

create view public.public_site_settings
with (security_invoker = off) as
select key, value from public.site_settings where is_public;
grant select on public.public_site_settings to anon, authenticated;