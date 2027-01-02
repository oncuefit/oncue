-- OnCue waitlist, update 3 (admin page at oncuefit.com/admin)
--
-- Run once in Supabase: SQL Editor → New query → paste this whole file → Run.
-- Safe to run again. Your existing signups are untouched.
--
-- What it does
--   * Adds a private list of people allowed to open the admin page
--     (private.waitlist_admins). It starts empty, so nobody has access until
--     you add yourselves with step 2 at the bottom of this file.
--   * Adds waitlist_admin_signups(): returns the waitlist, but ONLY to a
--     signed-in OnCue account on that list. Everyone else gets "not_admin".
--     The table itself stays locked exactly as before: the website still
--     can't read it directly.
--   * Admins sign in with their normal OnCue app account (same Supabase
--     project), so no new passwords or secret keys are needed.

create schema if not exists private;

create table if not exists private.waitlist_admins (
  user_id   uuid primary key references auth.users (id) on delete cascade,
  added_at  timestamptz not null default now()
);

comment on table private.waitlist_admins is
  'Accounts allowed to see the waitlist on oncuefit.com/admin. Add or remove in the SQL Editor.';

alter table private.waitlist_admins enable row level security;
revoke all on table private.waitlist_admins from public, anon, authenticated;

-- Returns the whole list as one JSON array (newest first). One value rather
-- than rows, so Supabase's 1,000-row API limit never cuts the list short.
create or replace function public.waitlist_admin_signups()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null
     or not exists (select 1 from private.waitlist_admins a where a.user_id = (select auth.uid())) then
    raise exception 'not_admin' using errcode = '42501';
  end if;

  return coalesce(
    (select jsonb_agg(
              jsonb_build_object(
                'email', s.email, 'role', s.role, 'city', s.city,
                'source', s.source, 'created_at', s.created_at)
              order by s.created_at desc)
       from public.waitlist_signups s),
    '[]'::jsonb);
end;
$$;

revoke all on function public.waitlist_admin_signups() from public, anon;
grant execute on function public.waitlist_admin_signups() to authenticated;

-- ---------------------------------------------------------------------------
-- Step 2: give yourselves access. Each person needs an OnCue app account
-- (sign up in the app first if you don't have one). Replace the email,
-- remove the two dashes at the start of the line, select just that line and
-- click Run. Repeat for each founder. Running it twice does nothing.
--
-- insert into private.waitlist_admins (user_id) select id from auth.users where lower(email) = lower('you@example.com') on conflict do nothing;
--
-- See who has access:
-- select u.email, a.added_at from private.waitlist_admins a join auth.users u on u.id = a.user_id;
--
-- Remove someone:
-- delete from private.waitlist_admins where user_id = (select id from auth.users where lower(email) = lower('them@example.com'));
