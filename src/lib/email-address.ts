// Email address clean-up and checks, shared by the form (in the browser) and
// the server, so a typo never leaves someone signed up without their email.

// Removes spaces and stray punctuation at the ends ("name@gmail.com." is a
// common autocorrect slip).
export function cleanEmail(raw: string): string {
  return raw.trim().replace(/^[.,;:]+/, "").replace(/[.,;:]+$/, "").trim();
}

// A sendable address: something@domain.ending, no spaces, no ".." anywhere,
// no dot at the start or end of the part before the @, and a real-looking
// ending (2+ letters). Stricter than the database's check, on purpose.
export function isValidEmail(email: string): boolean {
  if (email.length > 254 || email.includes("..")) return false;
  const at = email.lastIndexOf("@");
  if (at < 1) return false;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (/\s|@/.test(local) || local.startsWith(".") || local.endsWith(".")) return false;
  return /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(domain) && !domain.split(".").some((p) => p.startsWith("-") || p.endsWith("-"));
}

// Big email providers whose misspellings we catch. Real look-alike domains
// (mail.com, gmx.com, ymail.com, email.com, me.com, mac.com…) are never
// "corrected" into these.
const PROVIDERS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com"];
const REAL = new Set([
  ...PROVIDERS, "mail.com", "email.com", "gmx.com", "ymail.com", "me.com", "mac.com", "live.com", "msn.com",
  "aim.com", "proton.me", "protonmail.com", "hey.com", "fastmail.com", "zoho.com", "comcast.net", "verizon.net",
  "att.net", "sbcglobal.net", "googlemail.com", "rocketmail.com",
]);
const TLD_TYPOS = new Set(["co", "cm", "om", "con", "comm", "cmo", "ocm", "vom", "xom", "c", "cpm", "coom"]);

// Edit distance where swapping two neighbouring letters counts as one slip.
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}
const squeeze = (s: string) => s.replace(/(.)\1+/g, "$1"); // "gamilll" -> "gamil"

// "name@gamilll.com" -> "name@gmail.com"; null when there's nothing to suggest.
export function suggestEmail(email: string): string | null {
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const domain = email.slice(at + 1).toLowerCase();
  if (REAL.has(domain)) return null;
  const dot = domain.indexOf(".");
  const name = dot === -1 ? domain : domain.slice(0, dot);
  const ending = dot === -1 ? "" : domain.slice(dot + 1);
  // Only guess when the ending is .com or a slip of it ("con", "cm"…); other
  // endings (yahoo.co.uk, school.edu) are left alone.
  if (ending !== "com" && !TLD_TYPOS.has(ending)) return null;
  let best: string | null = null;
  let bestScore = 3;
  for (const p of PROVIDERS) {
    const pName = p.slice(0, p.indexOf("."));
    const score = Math.min(distance(name, pName), distance(squeeze(name), squeeze(pName)));
    const allowed = pName.length <= 3 ? 1 : 2;
    if (score <= allowed && score < bestScore) {
      best = p;
      bestScore = score;
    }
  }
  if (!best || `${name}.${ending}` === best) return null;
  return `${email.slice(0, at)}@${best}`;
}
