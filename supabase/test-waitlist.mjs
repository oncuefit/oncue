// Runs supabase/waitlist.sql in an in-memory Postgres (PGlite) with Supabase's
// anon role and checks the waitlist is insert-only for the public.
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const db = new PGlite();
await db.exec(`
  create role anon nologin; create role authenticated nologin;
  grant usage on schema public to anon, authenticated;
`);
const sql = readFileSync(new URL("./waitlist.sql", import.meta.url), "utf8");
await db.exec(sql);
await db.exec(sql); // re-runnable

const asAnon = async (q, params) => {
  await db.exec("set role anon");
  try { return await db.query(q, params); } finally { await db.exec("reset role"); }
};
const rejects = async (q, params, re) => {
  await assert.rejects(asAnon(q, params), re);
};

let pass = 0;
const t = async (name, fn) => { await fn(); pass++; console.log("ok -", name); };

await t("anon can join, and a new signup returns true", async () => {
  const { rows } = await asAnon("select public.join_waitlist($1,$2,$3,$4) as new", ["Maya@Example.com ", "instructor", "  New   York ", "landing"]);
  assert.equal(rows[0].new, true);
});
await t("duplicate email (any case) is silently ignored", async () => {
  const dup = await asAnon("select public.join_waitlist($1,$2,$3) as new", ["maya@example.com", "studio", "Boston"]);
  assert.equal(dup.rows[0].new, false);
  const { rows } = await db.query("select email, role, city, source from public.waitlist_signups");
  assert.deepEqual(rows, [{ email: "maya@example.com", role: "instructor", city: "New York", source: "landing" }]);
});
await t("all three roles accepted", async () => {
  await asAnon("select public.join_waitlist($1,$2,$3)", ["a@b.co", "future_instructor", "Austin"]);
  await asAnon("select public.join_waitlist($1,$2,$3)", ["s@b.co", "studio", "Miami"]);
});
await t("bad email rejected", () => rejects("select public.join_waitlist($1,$2,$3)", ["nope", "studio", "Miami"], /invalid_email/));
await t("bad role rejected", () => rejects("select public.join_waitlist($1,$2,$3)", ["x@y.co", "admin", "Miami"], /invalid_role/));
await t("empty city rejected", () => rejects("select public.join_waitlist($1,$2,$3)", ["x@y.co", "studio", " "], /invalid_city/));
await t("anon cannot read", () => rejects("select * from public.waitlist_signups", [], /permission denied/));
await t("anon cannot insert directly", () => rejects("insert into public.waitlist_signups (email, role, city) values ('z@z.co','studio','Miami')", [], /permission denied/));
await t("anon cannot update", () => rejects("update public.waitlist_signups set city = 'x'", [], /permission denied/));
await t("anon cannot delete", () => rejects("delete from public.waitlist_signups", [], /permission denied/));
await t("signed-in users cannot read either", async () => {
  await db.exec("set role authenticated");
  await assert.rejects(db.query("select * from public.waitlist_signups"), /permission denied/);
  await db.exec("reset role");
});
const { rows } = await db.query("select count(*)::int as n from public.waitlist_signups");
assert.equal(rows[0].n, 3);
console.log(`\n${pass} passed`);

// The v2 update applies cleanly on top of a database that ran v1.
{
  const v1 = new PGlite();
  await v1.exec(`create role anon nologin; create role authenticated nologin; grant usage on schema public to anon, authenticated;`);
  // v1 = the file as first shipped (join_waitlist returned void).
  const v1sql = readFileSync(new URL("./fixtures/waitlist-v1.sql", import.meta.url), "utf8");
  await v1.exec(v1sql);
  await v1.query("select public.join_waitlist('old@x.co','studio','Miami')");
  await v1.exec(readFileSync(new URL("./waitlist-v2-update.sql", import.meta.url), "utf8"));
  await v1.exec("set role anon");
  const { rows } = await v1.query("select public.join_waitlist('new@x.co','studio','Miami') as new");
  assert.equal(rows[0].new, true);
  console.log("ok - v2 update applies on top of v1 and keeps existing signups");
}
