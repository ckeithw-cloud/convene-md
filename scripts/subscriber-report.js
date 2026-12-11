#!/usr/bin/env node
// Monthly subscriber report for convene.md's Buttondown list.
//
//   node scripts/subscriber-report.js          # write the report
//   node scripts/subscriber-report.js --raw    # dump one subscriber object, for debugging
//
// Why this exists separately from traffic-report.js: the list is the asset. Affiliate income
// caps out around a couple of thousand a month at any traffic level this site can reach,
// whereas a segmented list of verified physicians is worth several times that — but only if
// it can be described precisely. "1,400 dermatologists" is a rate card; "some subscribers"
// is not. So this reports the segments, not just the total.
//
// The API key is never stored in the repo: $BUTTONDOWN_API_KEY, or
// ~/.config/convene/buttondown-token. See marketing/subscribers/README.md.

const fs = require("fs");
const path = require("path");
const { localDay } = require("./day.js");

const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "marketing", "subscribers");
const HISTORY = path.join(OUT_DIR, "history.csv");
// joined_this_month is kept for continuity and is accurate for what it names, but it is
// near-zero in every scheduled run (see the note by windowDays). Judge growth on
// joined_since_prev, read together with window_days.
const HISTORY_HEADER =
  "generated,total,active,unactivated,joined_this_month,joined_since_prev,window_days";
const API = "https://api.buttondown.com/v1/subscribers";

function tokenOrDie() {
  if (process.env.BUTTONDOWN_API_KEY) return process.env.BUTTONDOWN_API_KEY.trim();
  const f = path.join(process.env.HOME, ".config", "convene", "buttondown-token");
  if (fs.existsSync(f)) return fs.readFileSync(f, "utf8").trim();
  console.error(
    "No Buttondown API key found.\n" +
    "Set $BUTTONDOWN_API_KEY, or save the key to ~/.config/convene/buttondown-token\n" +
    "(chmod 600). See marketing/subscribers/README.md."
  );
  process.exit(1);
}

const monthOf = (iso) => String(iso || "").slice(0, 7);

async function fetchAll(token) {
  const out = [];
  let page = 1;
  for (;;) {
    const res = await fetch(`${API}?page=${page}`, {
      headers: { Authorization: `Token ${token}` },
    });
    if (res.status === 401 || res.status === 403) {
      console.error(`Buttondown rejected the key (HTTP ${res.status}). Check the token and its permissions.`);
      process.exit(1);
    }
    if (!res.ok) {
      console.error(`Buttondown returned HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
      process.exit(1);
    }
    const body = await res.json();
    const rows = body.results || [];
    out.push(...rows);
    if (!body.next || rows.length === 0) return { rows: out, reported: body.count };
    page++;
    if (page > 200) return { rows: out, reported: body.count };   // runaway guard
  }
}

// Buttondown has renamed these fields across API versions, so read defensively rather
// than silently reporting zeros if a key moves.
const statusOf = (s) => s.subscriber_type || s.type || s.status || "unknown";
const createdOf = (s) => s.creation_date || s.created || s.utc_created || "";
const metaOf = (s) => s.metadata || {};

function tally(rows, pick) {
  const m = new Map();
  for (const r of rows) {
    const k = (pick(r) || "").trim() || "(not given)";
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

function table(rows, label, total) {
  if (!rows.length) return "_none_\n";
  const w = Math.max(label.length, ...rows.map((r) => String(r[0]).length));
  let s = `| ${label.padEnd(w)} | Count | Share |\n| ${"-".repeat(w)} | ----: | ----: |\n`;
  for (const [k, n] of rows) {
    s += `| ${String(k).padEnd(w)} | ${n} | ${total ? Math.round((n / total) * 100) : 0}% |\n`;
  }
  return s;
}

function previousSnapshot(before) {
  if (!fs.existsSync(HISTORY)) return null;
  let lines = fs.readFileSync(HISTORY, "utf8").trim().split("\n").slice(1).filter(Boolean);
  if (before) lines = lines.filter((l) => l.split(",")[0] < before);
  if (!lines.length) return null;
  const [generated, total, active] = lines[lines.length - 1].split(",");
  return { generated, total: +total, active: +active };
}

// Re-running on a day that already has a row replaces it, so running by hand after a failed
// scheduled run cannot leave two rows for one date.
function writeHistoryRow(day, fields) {
  const header = HISTORY_HEADER + "\n";
  let lines = fs.existsSync(HISTORY)
    ? fs.readFileSync(HISTORY, "utf8").trim().split("\n").filter(Boolean)
    : [HISTORY_HEADER];
  lines[0] = HISTORY_HEADER;
  lines = lines.slice(1).filter((l) => l.split(",")[0] !== day);
  lines.push(fields.join(","));
  lines.sort((a, b) => a.split(",")[0].localeCompare(b.split(",")[0]));
  fs.writeFileSync(HISTORY, header + lines.join("\n") + "\n");
}

(async () => {
  const token = tokenOrDie();
  const { rows, reported } = await fetchAll(token);

  if (process.argv.includes("--raw")) {
    console.log(rows.length ? JSON.stringify(rows[0], null, 2) : "no subscribers yet");
    return;
  }

  // localDay(): "this month" and the report's date follow the wall calendar, not UTC --
  // a run late on the 31st used to file itself under the next month.
  const today = new Date();
  const thisMonth = monthOf(localDay(today));

  const byStatus = tally(rows, statusOf);
  const active = rows.filter((r) => /regular|active/i.test(statusOf(r)));
  const unactivated = rows.filter((r) => /unactivated|unconfirmed|pending/i.test(statusOf(r)));
  const joinedThisMonth = rows.filter((r) => monthOf(createdOf(r)) === thisMonth);

  const prev = previousSnapshot(localDay(today));
  const delta = prev ? rows.length - prev.total : null;

  // joinedThisMonth above is literally correct but useless on the day this job is scheduled:
  // the launchd plist fires on the 1st at 08:40, when "this month" is a few hours old, so
  // every scheduled run reports ~0 regardless of real signups. The 0 recorded on 2026-11-01
  // was read as six weeks of flat growth when the list had in fact grown. Everything the
  // report leans on is therefore measured from the PREVIOUS REPORT, which is well defined
  // whatever the schedule, and the window is printed so a missed run is visible as a number.
  const windowDays = prev
    ? Math.round((new Date(localDay(today)) - new Date(prev.generated)) / 86400000)
    : null;
  const joinedSincePrev = prev
    ? rows.filter((r) => createdOf(r) && localDay(new Date(createdOf(r))) > prev.generated).length
    : rows.length;

  let md = `# convene.md subscribers — ${localDay(today)}\n\n`;

  if (rows.length === 0) {
    md += `**No subscribers yet.**\n\n`;
    md += `Capture is live on 279 pages plus the map popup. At current traffic a realistic rate `;
    md += `is 3–5 signups a month, so an empty list is expected until SEO brings volume — `;
    md += `see marketing/traffic/ for whether that has started.\n`;
  } else {
    md += `## Headline\n\n| Metric | Now | Previous report | Change |\n| --- | ---: | ---: | ---: |\n`;
    md += `| **Total subscribers** | **${rows.length}** | ${prev ? prev.total : "—"} | ${
      delta === null ? "first report" : (delta >= 0 ? "+" : "") + delta} |\n`;
    md += `| Confirmed / active | ${active.length} | ${prev ? prev.active : "—"} | ${
      prev ? (active.length - prev.active >= 0 ? "+" : "") + (active.length - prev.active) : "—"} |\n`;
    md += `| **Joined since previous report** | **${joinedSincePrev}** | | ${
      windowDays === null ? "first report" : `over ${windowDays} day(s)`} |\n`;
    md += `| Joined so far this calendar month | ${joinedThisMonth.length} | | ${
      `month is ${Number(localDay(today).slice(8))} day(s) old`} |\n\n`;

    // A monthly cadence gives gaps of 28-31 days, plus a day or two of schedule drift.
    // 38 is therefore the smallest threshold that cannot fire on a healthy run but does
    // fire on a single skipped one -- the 39-day gap left by the failed 2026-12-01 run.
    if (windowDays !== null && windowDays >= 38) {
      md += `> **${windowDays} days since the previous report** (${prev.generated}), where this job `;
      md += `is meant to run monthly. A run was missed or failed, so treat any month-shaped `;
      md += `comparison below with care — see marketing/subscribers/runs.log for what happened.\n\n`;
    }

    if (unactivated.length) {
      md += `> **${unactivated.length} subscriber(s) never confirmed.** They will not receive anything. `;
      md += `If this is a large share, double opt-in may be quietly eating the list — check the `;
      md += `confirmation email is landing, or consider turning it off.\n\n`;
    }

    if (prev && delta !== null && joinedSincePrev > delta) {
      const lost = joinedSincePrev - delta;
      md += `> **${joinedSincePrev} joined but the list grew by only ${delta}**, so ${lost} `;
      md += `subscriber(s) present at the previous report are no longer on it. Compare that with the `;
      md += `unactivated count in the previous row of history.csv: if the two are close, this is `;
      md += `never-confirmed signups being dropped rather than people unsubscribing. Either way, `;
      md += `judge acquisition on the ${joinedSincePrev}, not on the ${delta}.\n\n`;
    }

    md += `## Joined by month\n\nGross arrivals, which is the honest measure of whether the site `;
    md += `converts. The total above can sit still while this grows, if signups are being lost `;
    md += `after the fact.\n\n`;
    md += table(tally(rows, (r) => monthOf(createdOf(r))).sort((a, b) => String(a[0]).localeCompare(String(b[0]))),
                "Month", rows.length);
    md += `\n_Counts only subscribers still on the list today, so earlier months erode as `;
    md += `unconfirmed signups are dropped._\n`;

    md += `\n## Status\n\n` + table(byStatus, "Status", rows.length);

    md += `\n## Who they are\n\nThis is the part that has commercial value — a sponsor buys a described audience, not a number.\n\n`;
    md += table(tally(rows, (r) => metaOf(r).role), "Role", rows.length);
    md += `\n` + table(tally(rows, (r) => metaOf(r).specialty), "Specialty", rows.length);

    md += `\n## Where they signed up\n\n`;
    md += table(tally(rows, (r) => metaOf(r).source), "Page", rows.length);
    md += `\nUse this to decide where to put effort: a page that converts is worth more links than one that merely gets traffic.\n`;

    const noMeta = rows.filter((r) => !metaOf(r).role && !metaOf(r).specialty).length;
    if (noMeta) {
      md += `\n_${noMeta} subscriber(s) have no role or specialty — they signed up before those `;
      md += `fields existed (10 Aug 2026). Exclude them when quoting segment counts._\n`;
    }
  }

  if (reported != null && reported !== rows.length) {
    md += `\n_Note: the API reported a count of ${reported} but ${rows.length} records were fetched. `;
    md += `Pagination may have changed — worth a look._\n`;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const outFile = path.join(OUT_DIR, `${localDay(today)}.md`);
  fs.writeFileSync(outFile, md);

  writeHistoryRow(localDay(today),
    [localDay(today), rows.length, active.length, unactivated.length,
     joinedThisMonth.length, joinedSincePrev, windowDays === null ? "" : windowDays]);

  console.log(`subscriber-report: ${outFile}`);
  console.log(`  ${rows.length} total / ${active.length} active` +
    (delta === null ? " (first report)" : ` (${delta >= 0 ? "+" : ""}${delta} since last report`) +
    (delta === null ? "" : `, ${joinedSincePrev} joined over ${windowDays} day(s))`));
})();
