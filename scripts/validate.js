#!/usr/bin/env node
// Data integrity checks for conferences.js. Exits non-zero on any error.
// Run after every data change: node scripts/validate.js

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "conferences.js");
const src = fs.readFileSync(FILE, "utf8");
const CONFERENCES = eval("(function(){" + src + "\nreturn CONFERENCES;})()");

// A stray double comma in the array literal leaves an `undefined` hole that
// reads as a normal-length array and slips past every field check below.
{
  const holes = [];
  for (let i = 0; i < CONFERENCES.length; i++) if (!CONFERENCES[i]) holes.push(i);
  if (holes.length) {
    console.error(`validate: FAIL \u2014 ${holes.length} empty slot(s) in CONFERENCES at index ${holes.join(", ")} (look for ",," in conferences.js)`);
    process.exit(1);
  }
}

// Keep in sync with SPECIALTY_GROUPS in script.js
const VALID_SPECIALTIES = new Set([
  "General Surgery", "Cardiothoracic Surgery", "Neurosurgery", "Orthopedic Surgery",
  "Plastic Surgery", "Bariatric Surgery", "Vascular Surgery", "Urology",
  "Colorectal Surgery", "Trauma Surgery", "Surgical Oncology", "Pediatric Surgery",
  "HPB / Transplant Surgery", "Endocrine / ENT Surgery", "Wound Care",
  "Internal Medicine", "Cardiology", "Gastroenterology", "Pulmonology", "Nephrology",
  "Endocrinology", "Rheumatology", "Infectious Disease", "Hematology", "Allergy & Immunology",
  "Medical Oncology", "Radiation Oncology", "Palliative & Supportive Care",
  "Neurology", "Psychiatry", "Physical Medicine & Rehabilitation", "Pain Medicine",
  "Emergency Medicine", "Anesthesiology", "Critical Care", "Hospital Medicine", "Radiology",
  "Family Medicine", "Pediatrics", "Obstetrics & Gynecology", "Geriatrics",
  "Sports & Wilderness Medicine", "Sports Medicine", "Lifestyle & Preventive Medicine",
  "Integrative Medicine",
  "Pathology", "Dermatology", "Ophthalmology"
]);

// Aggregators that fabricate or misreport listings — never acceptable as a source URL.
// irisscientificgroup added 2026-10-06: submitted "GCPR 2027" twice through the site's form,
// and is the same outfit whose four department mailboxes padded the newsletter list in September.
// longdom / omicsonline / memeetings added 2026-09-18: the first two submissions through the
// site's own form were Longdom mill events (one listed Chiba as the city and Tokyo in the blurb).
const BANNED_HOSTS = /magnusgroup|conferenceseries|conferenceindex|allconferencealert|internationalconferencealert|conferencealerts?\.com|10times|emedevents|clocate|showsbee|pr-medicalevents|vendelux|aconf\.org|longdom|omicsonline|memeetings|scitechnol|hilarispublisher|walshmedicalmedia|pulsus|meetingsint|euroscicon|scientificfederation|coalesceresearch|peersalley|continuumforums|unitedscientificgroup|irisscientificgroup|pgconferences|[a-z]+worldconference\.com/i;

const REQUIRED = ["name", "specialty", "year", "startDate", "endDate", "city",
                  "country", "lat", "lng", "url", "organizer", "description"];
const ISO = /^\d{4}-\d{2}-\d{2}$/;

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);

// The site's own submission form screens the same hosts before anything reaches the
// inbox, but it has to carry its own copy of the pattern because script.js cannot import
// from here. Two copies drift silently, and the cost of drift is a mill event landing in
// the dataset, so a mismatch is an error rather than a warning.
(() => {
  const formScript = path.join(__dirname, "..", "script.js");
  if (!fs.existsSync(formScript)) { err("script.js missing: cannot check the submit-form host screen"); return; }
  const js = fs.readFileSync(formScript, "utf8");
  if (!js.includes(BANNED_HOSTS.source)) {
    err("script.js does not contain this exact BANNED_HOSTS pattern. The submit form and " +
        "validate.js must screen the same hosts; update the literal in script.js to:\n  " +
        BANNED_HOSTS.source);
  }
})();


// Cloudflare rejects a deploy whose _redirects holds more than 100 rules, and it rejects
// the WHOLE deploy: the site keeps serving the previous build while git, the repo and the
// site all look fine. That is exactly how convene.md served an 11 December build until
// 21 December. build-hubs.js budgets the generated block, but a hand-written rule added
// above it can still tip the file over, so check the finished file -- here, in a second,
// rather than in Cloudflare six days later.
(() => {
  const REDIRECTS = path.join(__dirname, "..", "_redirects");
  if (!fs.existsSync(REDIRECTS)) return;              // no redirects file is fine
  const rules = fs.readFileSync(REDIRECTS, "utf8")
    .split("\n").filter((l) => l.trim().startsWith("/")).length;
  if (rules > 95) {
    err(`_redirects holds ${rules} rules. Cloudflare's limit is 100 and it refuses the entire `
      + `deploy above it, leaving the previous build live. Keep it at 95 or fewer: lower `
      + `RULE_BUDGET in scripts/build-hubs.js, or remove a hand-written rule.`);
  }
})();


// The specialty taxonomy lives in THREE places and none can import from the others:
// SPECIALTY_GROUPS in script.js (canonical — it also assigns the pin colour), the set above,
// and SPECIALTIES in scripts/signup-block.js (the submit form's dropdown). Adding "Wound Care"
// on 2026-12-21 meant editing all three by hand. A specialty present in one list and absent
// from another fails in a different way in each: an unknown-specialty error here, an
// uncoloured pin on the map, or a conference nobody can submit. So compare them.
(() => {
  const read = (f) => { try { return fs.readFileSync(path.join(__dirname, "..", f), "utf8"); } catch { return null; } };
  const names = (src, re) => {
    const m = src && src.match(re);
    return m ? [...m[0].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : null;
  };
  const scriptSrc = read("script.js");
  const groups = scriptSrc && scriptSrc.match(/const SPECIALTY_GROUPS = \[[\s\S]*?\n\];/);
  const inScript = groups
    ? [...groups[0].matchAll(/specialties: \[([\s\S]*?)\]/g)]
        .flatMap((m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]))
    : null;
  const inSignup = names(read("scripts/signup-block.js"), /const SPECIALTIES = \[[\s\S]*?\];/);
  if (!inScript) { err("could not read SPECIALTY_GROUPS from script.js to check the taxonomy"); return; }
  if (!inSignup) { err("could not read SPECIALTIES from scripts/signup-block.js to check the taxonomy"); return; }
  const compare = (list, where) => {
    const set = new Set(list);
    for (const sp of VALID_SPECIALTIES) if (!set.has(sp)) err(`taxonomy drift: "${sp}" is in validate.js but not ${where}`);
    for (const sp of set) if (!VALID_SPECIALTIES.has(sp)) err(`taxonomy drift: "${sp}" is in ${where} but not validate.js`);
  };
  compare(inScript, "SPECIALTY_GROUPS in script.js");
  compare(inSignup, "SPECIALTIES in scripts/signup-block.js");
})();


CONFERENCES.forEach((c, i) => {
  if (!c || typeof c !== "object") { err(`index ${i}: array hole or non-object`); return; }
  const id = c.name || `index ${i}`;

  for (const k of REQUIRED) {
    if (c[k] === undefined || c[k] === null || c[k] === "") err(`${id}: missing "${k}"`);
  }
  if (!VALID_SPECIALTIES.has(c.specialty)) err(`${id}: unknown specialty "${c.specialty}"`);
  if (!ISO.test(c.startDate || "")) err(`${id}: startDate not YYYY-MM-DD`);
  if (!ISO.test(c.endDate || "")) err(`${id}: endDate not YYYY-MM-DD`);
  if (ISO.test(c.startDate || "") && ISO.test(c.endDate || "") && c.endDate < c.startDate) {
    err(`${id}: endDate before startDate`);
  }
  if (ISO.test(c.startDate || "") && String(c.year) !== c.startDate.slice(0, 4)) {
    err(`${id}: year ${c.year} does not match startDate ${c.startDate}`);
  }
  if (typeof c.lat !== "number" || typeof c.lng !== "number") {
    err(`${id}: lat/lng must be numbers`);
  } else {
    if (Math.abs(c.lat) > 90 || Math.abs(c.lng) > 180) err(`${id}: lat/lng out of range`);
    if (c.lat === 0 && c.lng === 0) err(`${id}: null-island coordinates (0,0)`);
  }
  if (typeof c.url === "string") {
    if (!/^https?:\/\//.test(c.url)) err(`${id}: url must start with http(s)://`);
    if (BANNED_HOSTS.test(c.url)) err(`${id}: url points at a banned aggregator — ${c.url}`);
  }
  if (c._id !== undefined) err(`${id}: _id must not be hand-set (assigned at runtime)`);
});

// Helpers shared by the duplicate checks below. Two records are "the same event"
// if they point at the same URL, or their distinctive title words mostly match.
const norm = (u) => String(u || "").replace(/\/$/, "").toLowerCase();
const titleWords = (n) => new Set(
  String(n).toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/)
    .filter((w) => w.length > 3 && !/^(the|and|with|for|annual|conference|congress|meeting|update|course|symposium|20\d\d)$/.test(w))
);
function sameEventish(a, b) {
  if (norm(a.url) === norm(b.url)) return true;
  const wa = titleWords(a.name), wb = titleWords(b.name);
  if (!wa.size || !wb.size) return false;
  let shared = 0;
  for (const w of wa) if (wb.has(w)) shared++;
  // Two records that link to DIFFERENT pages on the organiser's own site are usually
  // two different courses, not one course entered twice — a real double-entry almost
  // always shares the URL (that is the WCN case this check was written for). Series
  // providers make this bite: every MER course is titled "Internal Medicine for
  // Primary Care: <topics>", so the shared boilerplate alone clears 0.6 and back-to-back
  // courses at one resort got flagged as duplicates. Demand a near-identical title
  // before overriding the evidence of two distinct URLs.
  const distinctUrls = a.url && b.url && norm(a.url) !== norm(b.url);
  return shared / Math.min(wa.size, wb.size) >= (distinctUrls ? 0.85 : 0.6);
}

// Same event listed twice. City + start date + specialty catches most of it — but a
// large CME office can legitimately run two different courses in one specialty, in
// one city, on the same day. So a key collision is only an ERROR when the records
// also look like the same event; otherwise it is a warning to eyeball.
const byKey = new Map();
for (const c of CONFERENCES) {
  if (!c) continue;
  const key = `${c.city}|${c.startDate}|${c.specialty}`.toLowerCase();
  const prev = byKey.get(key);
  if (prev) {
    const msg = `same city+date+specialty: "${c.name}" and "${prev.name}"`;
    if (sameEventish(c, prev)) err(msg + " — looks like the SAME event twice");
    else warnings.push(msg + " — two different courses? verify both are real");
  } else byKey.set(key, c);
}

// Same URL under different names is usually fine (society landing pages are reused
// across years), so this is advisory only — but a shared URL plus a shared year
// is a strong hint the same event got entered twice under two names.
const byUrlYear = new Map();
for (const c of CONFERENCES) {
  if (!c || !c.url) continue;
  const key = `${c.url.replace(/\/$/, "").toLowerCase()}|${c.year}`;
  if (byUrlYear.has(key) && byUrlYear.get(key) !== c.name) {
    warnings.push(`same url + year: "${c.name}" and "${byUrlYear.get(key)}"`);
  } else byUrlYear.set(key, c.name);
}

// The exact city+startDate+specialty key misses the case that actually bit us:
// two researchers reporting the SAME congress with dates a day or two apart
// (e.g. WCN 2027 as Oct 23-25 vs Oct 24-27). But it also produces false alarms:
// a big CME office can genuinely run two different courses in the same specialty,
// in the same city, on the same days (Harvard ran Boston Sports Cardiology and the
// Rhodes Course concurrently). So overlap alone is a WARNING; it is only an ERROR
// when the two records also look like the same event (see sameEventish above).
for (let i = 0; i < CONFERENCES.length; i++) {
  const a = CONFERENCES[i];
  if (!a) continue;
  for (let j = i + 1; j < CONFERENCES.length; j++) {
    const b = CONFERENCES[j];
    if (!b) continue;
    if (a.specialty !== b.specialty) continue;
    if (String(a.city).toLowerCase() !== String(b.city).toLowerCase()) continue;
    if (!(a.startDate <= b.endDate && b.startDate <= a.endDate)) continue;
    const msg = `overlapping dates, same city+specialty: "${a.name}" (${a.startDate}→${a.endDate}) ` +
                `and "${b.name}" (${b.startDate}→${b.endDate})`;
    if (sameEventish(a, b)) err(msg + " — looks like the SAME event twice; verify official dates");
    else warnings.push(msg + " — two different courses? verify both are real");
  }
}

// One city spelled two ways inside one country. Costa Rica held "San José" and "San Jose"
// at IDENTICAL coordinates until 2026-11-16, which is worse than cosmetic: build-hubs.js
// groups by the city STRING, so the two events counted as one each and neither reached
// MIN_CITY, silently suppressing a city hub that the pair had earned. slug() strips accents,
// so both would also have competed for the same /city/san-jose/ path. The dataset's
// convention is to KEEP the accent (Córdoba, São Paulo, Medellín and 14 more), so the
// unaccented variant is the one to fix. Same root cause as the Manila / Mandaluyong City and
// Lexington KY/MA confusions: compare coordinates and slugs, never names alone.
const citySlug = (x) => String(x).toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/['\u2019.]/g, "").replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
const bySlugCountry = new Map();
for (const c of CONFERENCES.filter(Boolean)) {
  if (!c.city || !c.country) continue;
  const k = `${citySlug(c.city)}|${c.country}`;
  if (!bySlugCountry.has(k)) bySlugCountry.set(k, new Set());
  bySlugCountry.get(k).add(c.city);
}
for (const [k, names] of bySlugCountry) {
  if (names.size > 1) {
    warnings.push(`one city spelled ${names.size} ways in ${k.split("|")[1]}: ` +
      `${[...names].map((n) => JSON.stringify(n)).join(" vs ")} — pick one (keep the accent) ` +
      `or they will not group, and a city hub can be suppressed`);
  }
}

const specialties = new Set(CONFERENCES.filter(Boolean).map((c) => c.specialty));
const missing = [...VALID_SPECIALTIES].filter((s) => !specialties.has(s));
if (missing.length) warnings.push(`specialties with no conferences: ${missing.join(", ")}`);

for (const w of warnings) console.warn(`warn: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ERROR: ${e}`);
  console.error(`\nvalidate: FAILED — ${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}
console.log(`validate: OK — ${CONFERENCES.length} conferences, ` +
            `${specialties.size}/${VALID_SPECIALTIES.size} specialties, ` +
            `${new Set(CONFERENCES.map((c) => c.country)).size} countries, ` +
            `${warnings.length} warning(s).`);
