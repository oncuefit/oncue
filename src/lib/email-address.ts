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

// Common misspellings of the big email providers -> the right spelling.
const FIXES: Record<string, string> = {
  "gmial.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com",
  "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.co": "gmail.com", "gmail.cm": "gmail.com",
  "gmail.con": "gmail.com", "gmail.om": "gmail.com", "gmail.comm": "gmail.com", "gmali.com": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.co": "hotmail.com",
  "hotmail.con": "hotmail.com", "hotmali.com": "hotmail.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.co": "yahoo.com", "yahoo.con": "yahoo.com", "yhoo.com": "yahoo.com",
  "iclod.com": "icloud.com", "icoud.com": "icloud.com", "icloud.co": "icloud.com", "icloud.con": "icloud.com", "iclould.com": "icloud.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com", "outlook.con": "outlook.com", "outllook.com": "outlook.com",
  "aol.co": "aol.com", "aol.con": "aol.com",
};

// "name@gmial.com" -> "name@gmail.com"; null when there's nothing to suggest.
export function suggestEmail(email: string): string | null {
  const at = email.lastIndexOf("@");
  if (at < 1) return null;
  const fix = FIXES[email.slice(at + 1).toLowerCase()];
  return fix ? `${email.slice(0, at)}@${fix}` : null;
}
