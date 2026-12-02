drop view if exists public.public_class_sessions;
drop view if exists public.public_affiliate_tools;
drop view if exists public.public_site_settings;

create table public.session_access (
  session_id uuid primary key references public.class_sessions(id) on delete cascade,
  zoom_link text,
  internal_notes text,
  updated_at timestamptz not null default now()
);
grant all on public.session_access to service_role;
alter table public.session_access enable row level security;
create policy "admins manage session access" on public.session_access for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_session_access_updated before update on public.session_access for each row execute function public.set_updated_at();

insert into public.session_access (session_id, zoom_link)
select id, zoom_link from public.class_sessions where zoom_link is not null;
alter table public.class_sessions drop column zoom_link;

grant select on public.class_sessions to anon, authenticated;
create policy "public read scheduled sessions" on public.class_sessions
  for select to anon, authenticated
  using (status in ('scheduled','rescheduled')
         and exists (select 1 from public.classes c where c.id = class_id and c.status = 'published'));

create table public.affiliate_programs (
  tool_id uuid primary key references public.affiliate_tools(id) on delete cascade,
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
  updated_at timestamptz not null default now()
);
grant all on public.affiliate_programs to service_role;
alter table public.affiliate_programs enable row level security;
create policy "admins manage affiliate programs" on public.affiliate_programs for all to authenticated using (public.is_admin()) with check (public.is_admin());
create trigger t_affiliate_programs_updated before update on public.affiliate_programs for each row execute function public.set_updated_at();

alter table public.affiliate_tools add column public_url text;
alter table public.affiliate_tools add column is_affiliate boolean not null default false;
update public.affiliate_tools set public_url = coalesce(nullif(affiliate_url,''), nullif(standard_url,''), official_url),
  is_affiliate = (nullif(affiliate_url,'') is not null);
alter table public.affiliate_tools
  drop column affiliate_url,
  drop column affiliate_network,
  drop column application_status,
  drop column approval_status,
  drop column commission_type,
  drop column commission_amount,
  drop column cookie_duration,
  drop column geo_restrictions,
  drop column program_terms_url,
  drop column terms_verified_at;
grant select on public.affiliate_tools to anon, authenticated;
create policy "public read active tools" on public.affiliate_tools for select to anon, authenticated using (is_active);

grant select on public.site_settings to anon, authenticated;
create policy "public read public settings" on public.site_settings for select to anon, authenticated using (is_public);

revoke execute on function public.has_role(uuid, public.app_role) from anon, authenticated, public;
revoke execute on function public.is_admin() from anon, authenticated, public;
revoke execute on function public.set_updated_at() from anon, authenticated, public;