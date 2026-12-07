-- OnCue waitlist (pre-launch landing page)
--
-- Run once in Supabase: SQL Editor → New query → paste this whole file → Run.
-- Safe to run again: it only creates what's missing.
--
-- What it does
--   * Creates `waitlist_signups`: email, role, city, where they came from.
--   * The public can ONLY add themselves, through join_waitlist(). Nobody can
--     read, change or delete rows from the website. You see them in
--     Table Editor → waitlist_signups (the dashboard bypasses these locks).
--   * Signing up twice with the same email keeps the first row and still
--     says "You're on the list", so the form never reveals who has joined.
--     join_waitlist() returns true only for a new signup, so the website
--     sends the confirmation email once per person.

create table if not exists public.waitlist_signups (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  role        text not null
              check (role in ('instructor', 'future_instructor', 'studio')),
  city        text not null check (char_length(city) between 2 and 120),
  source      text check (char_length(source) <= 200),
  created_at  timestamptz not null default now(),
  invited_at  timestamptz,
  constraint waitlist_email_shape
    check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254)
);

comment on table public.waitlist_signups is
  'Pre-launch waitlist from the landing site. Insert-only via join_waitlist(); read in the dashboard.';

create unique index if not exists waitlist_signups_email_key
  on public.waitlist_signups (lower(email));

-- Locked down: RLS on, no policies, no table grants to the website's keys.
alter table public.waitlist_signups enable row level security;
revoke all on table public.waitlist_signups from public, anon, authenticated;

-- v2 returns boolean (v1 returned void); a return type can't be changed in
-- place, so drop the old one first.
drop function if exists public.join_waitlist(text, text, text, text);

create function public.join_waitlist(
  p_email  text,
  p_role   text,
  p_city   text,
  p_source text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id    uuid;
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_city  text := btrim(regexp_replace(coalesce(p_city, ''), '\s+', ' ', 'g'));
begin
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(v_email) > 254 then
    raise exception 'invalid_email' using errcode = '22023';
  end if;
  if p_role is null or p_role not in ('instructor', 'future_instructor', 'studio') then
    raise exception 'invalid_role' using errcode = '22023';
  end if;
  if char_length(v_city) < 2 or char_length(v_city) > 120 then
    raise exception 'invalid_city' using errcode = '22023';
  end if;

  insert into public.waitlist_signups (email, role, city, source)
  values (v_email, p_role, v_city, nullif(left(btrim(coalesce(p_source, '')), 200), ''))
  on conflict ((lower(email))) do nothing
  returning id into v_id;

  return v_id is not null;
end;
$$;

revoke all on function public.join_waitlist(text, text, text, text) from public;
grant execute on function public.join_waitlist(text, text, text, text) to anon, authenticated;
