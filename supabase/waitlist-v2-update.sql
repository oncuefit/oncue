-- OnCue waitlist, update 2 (confirmation emails)
--
-- Run once in Supabase: SQL Editor → New query → paste this whole file → Run.
-- It changes join_waitlist() to say whether a signup is new, so the website
-- emails each person once. Your existing signups are untouched.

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
