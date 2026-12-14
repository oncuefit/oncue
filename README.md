# OnCue landing page + waitlist

The pre-launch marketing site for OnCue. It is deliberately **separate from the
app** (`oncuefit/oncue-web`): it shares the app's look (palette, Instrument Serif
+ Geist, pill buttons, eyebrow labels) but none of its code, so the app can keep
changing without touching this page.

- One page: hero with a product peek, the three ways to use OnCue, what's
  coming, and the waitlist form.
- Signups go to the same Supabase project as the app, into
  `waitlist_signups` (email, role, city, source). The website can only *add*
  people, through `join_waitlist()`; nobody can read the list from the web.
  You read it at **oncuefit.com/admin** (see below) or in Supabase → Table
  Editor → `waitlist_signups`.
- The City field suggests cities from a built-in list (`src/lib/us-cities.data.ts`,
  US places with 10,000+ people, from GeoNames, CC BY 4.0) and saves them as
  "City, ST". Nicknames (nyc, philly, atl…) live in `src/lib/us-cities.ts`.
  "My city isn't listed" lets people type anything. To rebuild the list:
  `npm i --no-save all-the-cities@3.1.0 && node scripts/build-us-cities.cjs`.
- Hero headshots go in `public/peek/` and are switched on in
  `src/components/product-peek.tsx` (`people`); without a photo a card shows initials.
- `source` records a campaign link's `utm_source` / `utm_campaign` (or `?ref=`),
  else the referring site, so you can see which posts bring people in.

## One-time setup

1. **Database.** Supabase → SQL Editor → New query → paste
   `supabase/waitlist.sql` → Run. Safe to run twice.
2. **Vercel.** Add New → Project → import `oncuefit/oncue` → add the two
   environment variables from `.env.example` (same values as the app) → Deploy.
3. **Confirmation emails.** Run `supabase/waitlist-v2-update.sql` the same way
   (step 1). In Resend → API Keys, create a key with Sending access for
   mail.oncuefit.com, and add it to this Vercel project as `RESEND_API_KEY`, then
   redeploy. Without it signups still work; they just get no email.
4. **Domain.** In that Vercel project → Settings → Domains → add the main
   domain. At launch, give the app `app.` and switch the buttons here to "Sign up".

## Admin page (oncuefit.com/admin)

A private page with the sign-up totals, a list you can search and filter by
role or city, and a Download CSV button (it downloads the rows you're looking
at). Founders log in with their normal OnCue app account; nobody else can see
it, and it's hidden from search engines.

- **Who gets in** is decided by the database, not the website: only accounts
  listed in `private.waitlist_admins` can call `waitlist_admin_signups()`.
- **Setup (once):** Supabase → SQL Editor → paste `supabase/waitlist-admin.sql`
  → Run. Then add each founder with the one-line command at the bottom of that
  file (they need an app account first). No new keys or settings in Vercel.
- **Staying signed in:** about a week, then you log in again. "Log out" ends
  only this browser's session; the app stays signed in.

## Develop

```bash
npm install
cp .env.example .env.local   # fill in
npm run dev
npm run test:db              # checks the waitlist SQL locks (in-memory Postgres)
```
