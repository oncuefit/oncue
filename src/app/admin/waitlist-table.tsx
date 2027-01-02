"use client";

import { useMemo, useState } from "react";

import { Download, Search } from "@/components/icons";
import { buttonPrimary, field, sizeSmall } from "@/components/styles";
import type { Signup } from "@/lib/admin/auth";
import { roles } from "@/lib/roles";

const ROLE_LABEL: Record<string, string> = Object.fromEntries(roles.map((r) => [r.value, r.short]));
const PAGE = 200;

// Dates in New York time, where the founders are.
const tz = "America/New_York";
const shortDate = new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "short", day: "numeric" });
const shortDateYear = new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "short", day: "numeric", year: "numeric" });
const fullDate = new Intl.DateTimeFormat("en-US", { timeZone: tz, dateStyle: "medium", timeStyle: "short" });

// Cities are typed freely ("NYC", "new york"), so group them case-insensitively.
const cityKey = (city: string) => city.trim().toLowerCase();
// Sources are short codes (instagram, tiktok, share…) or a referring site.
const NO_SOURCE = "__none__";
const sourceKey = (source: string | null) => source?.trim().toLowerCase() || NO_SOURCE;

export function WaitlistTable({
  rows,
  joinedThisWeek,
  year,
  signOut,
}: {
  rows: Signup[];
  joinedThisWeek: number;
  year: number;
  signOut: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [city, setCity] = useState("");
  const [source, setSource] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const byRole = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of rows) counts[r.role] = (counts[r.role] ?? 0) + 1;
    return counts;
  }, [rows]);

  const cities = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const r of rows) {
      const k = cityKey(r.city);
      const entry = map.get(k);
      if (entry) entry.count++;
      else map.set(k, { label: r.city.trim(), count: 1 });
    }
    return [...map.entries()].sort((a, b) => a[1].label.localeCompare(b[1].label));
  }, [rows]);

  const sources = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const r of rows) {
      const k = sourceKey(r.source);
      const entry = map.get(k);
      if (entry) entry.count++;
      else map.set(k, { label: k === NO_SOURCE ? "No source" : r.source!.trim(), count: 1 });
    }
    // Biggest sources first; "No source" always last.
    return [...map.entries()].sort((a, b) =>
      a[0] === NO_SOURCE ? 1 : b[0] === NO_SOURCE ? -1 : b[1].count - a[1].count || a[1].label.localeCompare(b[1].label),
    );
  }, [rows]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!role || r.role === role) &&
        (!city || cityKey(r.city) === city) &&
        (!source || sourceKey(r.source) === source) &&
        (!q || r.email.includes(q) || r.city.toLowerCase().includes(q) || (r.source ?? "").toLowerCase().includes(q)),
    );
  }, [rows, query, role, city, source]);

  const filtered = Boolean(query.trim() || role || city || source);

  return (
    <main className="mt-10 md:mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">The waitlist</p>
          <h1 className="mt-2 font-display text-h1 text-navy md:text-[2.75rem]">Sign-ups</h1>
        </div>
        {signOut}
      </div>

      {/* Totals for the whole list, whatever the filters */}
      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Stat label="Total sign-ups" value={rows.length} className="col-span-2 sm:col-span-1" />
        {roles.map((r) => (
          <Stat key={r.value} label={`${r.short}s`} value={byRole[r.value] ?? 0} />
        ))}
        <Stat label="Joined this week" value={joinedThisWeek} prefix={joinedThisWeek > 0 ? "+" : ""} />
      </dl>

      <div className="mt-8 rounded-lg border bg-paper p-4 md:p-6">
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1fr_auto]">
          <label className="relative sm:col-span-2 md:col-span-4">
            <span className="sr-only">Search</span>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-navy-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }}
              placeholder="Search email, city or source"
              className={`${field} pl-10`}
            />
          </label>
          <label>
            <span className="sr-only">Role</span>
            <select value={role} onChange={(e) => { setRole(e.target.value); setLimit(PAGE); }} className={field}>
              <option value="">All roles</option>
              {roles.map((r) => (
                <option key={r.value} value={r.value}>{r.short}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">City</span>
            <select value={city} onChange={(e) => { setCity(e.target.value); setLimit(PAGE); }} className={field}>
              <option value="">All cities</option>
              {cities.map(([k, c]) => (
                <option key={k} value={k}>{c.label} ({c.count})</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Source</span>
            <select value={source} onChange={(e) => { setSource(e.target.value); setLimit(PAGE); }} className={field}>
              <option value="">All sources</option>
              {sources.map(([k, c]) => (
                <option key={k} value={k}>{c.label} ({c.count})</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => downloadCsv(shown)}
            disabled={shown.length === 0}
            className={`${buttonPrimary} ${sizeSmall} h-12`}
          >
            <Download aria-hidden className="size-4" />
            Download CSV
          </button>
        </div>

        <p className="mt-4 text-small text-navy-muted" aria-live="polite">
          {filtered
            ? `Showing ${shown.length} of ${rows.length}. The CSV includes just these.`
            : `${rows.length} ${rows.length === 1 ? "person" : "people"}, newest first.`}
        </p>

        {shown.length === 0 ? (
          <p className="py-12 text-center text-navy-muted">
            {rows.length === 0 ? "No sign-ups yet." : "No one matches these filters."}
          </p>
        ) : (
          <table className="mt-2 w-full text-left text-small">
            <thead className="hidden md:table-header-group">
              <tr className="border-b text-navy-muted">
                <th className="py-3 pr-4 font-semibold">Email</th>
                <th className="py-3 pr-4 font-semibold">Role</th>
                <th className="py-3 pr-4 font-semibold">City</th>
                <th className="py-3 pr-4 font-semibold">Source</th>
                <th className="py-3 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody>
              {shown.slice(0, limit).map((r) => {
                const d = new Date(r.created_at);
                return (
                  <tr key={r.email} className="grid grid-cols-[1fr_auto] gap-x-4 border-b py-3 last:border-b-0 md:table-row md:py-0">
                    <td className="min-w-0 truncate font-semibold text-navy md:py-3 md:pr-4 md:font-normal">{r.email}</td>
                    <td className="row-start-2 text-navy-muted md:py-3 md:pr-4 md:text-navy">
                      {ROLE_LABEL[r.role] ?? r.role}
                      <span className="md:hidden"> · {r.city}</span>
                    </td>
                    <td className="hidden py-3 pr-4 text-navy md:table-cell">{r.city}</td>
                    <td className="hidden py-3 pr-4 text-navy-muted md:table-cell">{r.source ?? "—"}</td>
                    <td className="col-start-2 row-span-2 row-start-1 text-right text-navy-muted md:py-3 md:text-left">
                      <time dateTime={r.created_at} title={fullDate.format(d)}>
                        {(d.getFullYear() === year ? shortDate : shortDateYear).format(d)}
                      </time>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {shown.length > limit && (
          <div className="mt-4 flex justify-center">
            <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="text-small font-semibold text-navy underline underline-offset-4">
              Show more ({shown.length - limit} left)
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value, prefix = "", className = "" }: { label: string; value: number; prefix?: string; className?: string }) {
  return (
    <div className={`rounded-lg border bg-paper px-4 py-4 ${className}`}>
      <dd className="font-display text-[2.25rem] leading-none text-navy">
        {prefix}
        {value.toLocaleString("en-US")}
      </dd>
      <dt className="mt-2 text-small text-navy-muted">{label}</dt>
    </div>
  );
}

// Builds the CSV in the browser from the rows on screen: nothing extra is
// fetched. Cells that start like a formula get a leading ' so a spreadsheet
// shows them as text instead of running them.
function downloadCsv(rows: Signup[]) {
  const stamp = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  const cell = (v: string) => {
    const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  const lines = [
    ["Email", "Role", "City", "Source", "Joined (New York time)"],
    ...rows.map((r) => [r.email, ROLE_LABEL[r.role] ?? r.role, r.city, r.source ?? "", stamp.format(new Date(r.created_at)).replace(",", "")]),
  ].map((cols) => cols.map(cell).join(","));

  // The BOM makes Excel read accents in names and cities correctly.
  const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `oncue-waitlist-${stamp.format(new Date()).slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
