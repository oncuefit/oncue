// Type-ahead search over the built-in US city list (src/lib/us-cities.data.ts).
// No outside service: the list ships with the page and is loaded the first
// time someone focuses the City field.

// What people actually type → the city it means ("City, ST", as in the list).
export const CITY_NICKNAMES: Record<string, string> = {
  nyc: "New York, NY",
  ny: "New York, NY",
  "new york city": "New York, NY",
  "the big apple": "New York, NY",
  "big apple": "New York, NY",
  bk: "Brooklyn, NY",
  bklyn: "Brooklyn, NY",
  bx: "The Bronx, NY",
  bronx: "The Bronx, NY",
  si: "Staten Island, NY",
  la: "Los Angeles, CA",
  "l a": "Los Angeles, CA",
  sf: "San Francisco, CA",
  "san fran": "San Francisco, CA",
  frisco: "San Francisco, CA",
  sd: "San Diego, CA",
  sj: "San Jose, CA",
  philly: "Philadelphia, PA",
  phl: "Philadelphia, PA",
  pgh: "Pittsburgh, PA",
  pitt: "Pittsburgh, PA",
  dc: "Washington, DC",
  "d c": "Washington, DC",
  "washington dc": "Washington, DC",
  chi: "Chicago, IL",
  chitown: "Chicago, IL",
  "chi town": "Chicago, IL",
  atl: "Atlanta, GA",
  nola: "New Orleans, LA",
  vegas: "Las Vegas, NV",
  lv: "Las Vegas, NV",
  slc: "Salt Lake City, UT",
  kc: "Kansas City, MO",
  okc: "Oklahoma City, OK",
  stl: "St. Louis, MO",
  htx: "Houston, TX",
  "h town": "Houston, TX",
  atx: "Austin, TX",
  dfw: "Dallas, TX",
  "big d": "Dallas, TX",
  satx: "San Antonio, TX",
  msp: "Minneapolis, MN",
  "twin cities": "Minneapolis, MN",
  bmore: "Baltimore, MD",
  beantown: "Boston, MA",
  bos: "Boston, MA",
  "motor city": "Detroit, MI",
  pdx: "Portland, OR",
  nash: "Nashville, TN",
  jax: "Jacksonville, FL",
  cle: "Cleveland, OH",
  cincy: "Cincinnati, OH",
  abq: "Albuquerque, NM",
  indy: "Indianapolis, IN",
  phx: "Phoenix, AZ",
  "mile high city": "Denver, CO",
  mia: "Miami, FL",
  "the 305": "Miami, FL",
  sea: "Seattle, WA",
  clt: "Charlotte, NC",
  "the bay": "San Francisco, CA",
};

// Lowercase, no accents or punctuation, and the usual abbreviations spelled
// out, so "st louis", "St. Louis" and "saint louis" all match.
export function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\b(st|ste)\b(?= \S)/g, "saint")
    .replace(/\bft\b(?= \S)/g, "fort")
    .replace(/\bmt\b(?= \S)/g, "mount");
}

type Entry = { label: string; city: string; full: string; words: string[] };

let index: Entry[] | null = null;

export async function loadCities() {
  if (index) return;
  const { US_CITIES } = await import("./us-cities.data");
  index = US_CITIES.map((label) => {
    const city = normalize(label.slice(0, label.lastIndexOf(",")));
    return { label, city, full: normalize(label), words: city.split(" ") };
  });
}

export function citiesLoaded() {
  return index !== null;
}

// Best matches first: a nickname, then names that start with what was typed
// (bigger cities first), then names with a later word that does.
export function searchCities(query: string, limit = 8): string[] {
  const q = normalize(query);
  if (!q || !index) return [];
  const out: string[] = [];
  const nick = CITY_NICKNAMES[q];
  if (nick) out.push(nick);
  const add = (e: Entry) => {
    if (out.length < limit && !out.includes(e.label)) out.push(e.label);
  };
  // "austin tx" / "austin, tx": match against "city st" too.
  for (const e of index) if (e.city.startsWith(q) || e.full.startsWith(q)) add(e);
  if (out.length < limit && q.length >= 2)
    for (const e of index) if (e.words.some((w, i) => i > 0 && e.words.slice(i).join(" ").startsWith(q))) add(e);
  return out;
}

// The single city a finished entry clearly means, if any (used when someone
// types a city and submits without picking from the list).
export function resolveCity(query: string): string | null {
  const q = normalize(query);
  if (!q || !index) return null;
  if (CITY_NICKNAMES[q]) return CITY_NICKNAMES[q];
  const exactFull = index.find((e) => e.full === q);
  if (exactFull) return exactFull.label;
  // A bare name ("denver") resolves only if no other state has that name.
  const sameName = index.filter((e) => e.city === q);
  return sameName.length === 1 ? sameName[0].label : null;
}
