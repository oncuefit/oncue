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
  You read it in Supabase → Table Editor → `waitlist_signups`.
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

## Develop

```bash
npm install
cp .env.example .env.local   # fill in
npm run dev
npm run test:db              # checks the waitlist SQL locks (in-memory Postgres)
```
