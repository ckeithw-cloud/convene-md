#!/usr/bin/env node
// Weekly traffic snapshot for convene.md, pulled from Cloudflare's Web Analytics (RUM)
// GraphQL API. Invoked by scripts/traffic-report.sh via launchd; run by hand with:
//
//   node scripts/traffic-report.js            # last 7 days vs the 7 before
//   node scripts/traffic-report.js --days 30  # any window
//
// Why snapshot at all: Cloudflare's free Web Analytics retention is short, so the
// dashboard silently loses history. Each run appends a row to marketing/traffic/history.csv,
// which becomes the long-run series we compare posts and experiments against.
//
// The API token is never stored in this repo. It is read from $CLOUDFLARE_API_TOKEN or
// from ~/.config/convene/cloudflare-token (see scripts/traffic-report.sh).

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { localDay } = require("./day.js");

const ACCOUNT_TAG = "86e2df40100c00350328477fcccf8a31";
const SITE_TAG = "f52c7677238046e6a6e393db9609d308";
const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "marketing", "traffic");
const HISTORY = path.join(OUT_DIR, "history.csv");
const EXPERIMENTS = path.join(ROOT, "marketing", "experiments.md");

const argDays = (() => {
  const i = process.argv.indexOf("--days");
  return i > -1 ? Math.max(1, parseInt(process.argv[i + 1], 10) || 7) : 7;
})();

function tokenOrDie() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN.trim();
  const f = path.join(process.env.HOME, ".config", "convene", "cloudflare-token");
  if (fs.existsSync(f)) return fs.readFileSync(f, "utf8").trim();
  console.error(
    "No Cloudflare API token found.\n" +
    "Set $CLOUDFLARE_API_TOKEN, or save the token to ~/.config/convene/cloudflare-token\n" +
    "(chmod 600). See marketing/traffic/README.md for how to create one."
  );
  process.exit(1);
}

const iso = (d) => d.toISOString().replace(/\.\d{3}Z$/, "Z");
const day = (d) => d.toISOString().slice(0, 10);

// One block of stats for a window. Cloudflare counts a "visit" as a pageload whose
// referrer host differs from the site's own host, so visits < page views by design.
const BLOCK = `
  count
  sum { visits }
`;

function query(start, end) {
  return `
{
  viewer {
    accounts(filter: { accountTag: "${ACCOUNT_TAG}" }) {
      totals: rumPageloadEventsAdaptiveGroups(
        filter: { siteTag: "${SITE_TAG}", datetime_geq: "${iso(start)}", datetime_lt: "${iso(end)}" }
        limit: 1
      ) { ${BLOCK} }

      referrers: rumPageloadEventsAdaptiveGroups(
        filter: { siteTag: "${SITE_TAG}", datetime_geq: "${iso(start)}", datetime_lt: "${iso(end)}" }
        limit: 50, orderBy: [count_DESC]
      ) { count dimensions { refererHost } }

      pages: rumPageloadEventsAdaptiveGroups(
        filter: { siteTag: "${SITE_TAG}", datetime_geq: "${iso(start)}", datetime_lt: "${iso(end)}" }
        limit: 25, orderBy: [count_DESC]
      ) { count dimensions { requestPath } }

      countries: rumPageloadEventsAdaptiveGroups(
        filter: { siteTag: "${SITE_TAG}", datetime_geq: "${iso(start)}", datetime_lt: "${iso(end)}" }
        limit: 15, orderBy: [count_DESC]
      ) { count dimensions { countryName } }

      devices: rumPageloadEventsAdaptiveGroups(
        filter: { siteTag: "${SITE_TAG}", datetime_geq: "${iso(start)}", datetime_lt: "${iso(end)}" }
        limit: 10, orderBy: [count_DESC]
      ) { count dimensions { deviceType } }

      daily: rumPageloadEventsAdaptiveGroups(
        filter: { siteTag: "${SITE_TAG}", datetime_geq: "${iso(start)}", datetime_lt: "${iso(end)}" }
        limit: 100, orderBy: [date_ASC]
      ) { count sum { visits } dimensions { date } }
    }
  }
}`;
}

// `--probe` asks Cloudflare what this dataset actually exposes. Cloudflare validates the
// token before the query, so a wrong field name cannot be caught until a real token exists —
// if a run fails with "Unknown field", this prints the valid names in one command.
async function probe(token) {
  const q = `{ __type(name: "AccountRumPageloadEventsAdaptiveGroups") { fields { name } } }`;
  const res = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: q }),
  });
  const body = await res.json();
  if (body.errors) { console.error(JSON.stringify(body.errors, null, 2)); process.exit(1); }
  const t = body.data && body.data.__type;
  if (!t) { console.error("Introspection returned nothing; the type name may have changed."); process.exit(1); }
  console.log("Fields on rumPageloadEventsAdaptiveGroups:");
  for (const f of t.fields) console.log("  " + f.name);
  console.log("\n(dimensions live under the `dimensions` field; run with --probe-dims for those)");
}

async function probeDims(token) {
  const q = `{ __type(name: "AccountRumPageloadEventsAdaptiveGroupsDimensions") { fields { name } } }`;
  const res = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: q }),
  });
  const body = await res.json();
  const t = body.data && body.data.__type;
  if (!t) { console.error(JSON.stringify(body.errors || body, null, 2)); process.exit(1); }
  console.log("Available dimensions:");
  for (const f of t.fields) console.log("  " + f.name);
}

async function run(token, start, end) {
  const res = await fetch("https://api.cloudflare.com/client/v4/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: query(start, end) }),
  });
  const body = await res.json();
  if (body.errors && body.errors.length) {
    console.error("Cloudflare GraphQL returned errors:");
    for (const e of body.errors) console.error("  - " + (e.message || JSON.stringify(e)));
    process.exit(1);
  }
  const acct = body.data && body.data.viewer && body.data.viewer.accounts[0];
  if (!acct) { console.error("No account data returned — is the token scoped to this account?"); process.exit(1); }
  return acct;
}

const total = (rows) => rows.reduce((n, r) => n + r.count, 0);
// The undimensioned `totals` group came back EMPTY on 2026-09-21 while every dimensioned
// query in the same request returned data, so the report said "0 views / 0 visits /
// 410 referred" and wrote that row to history. Fall back to summing the per-day groups,
// which are the same events bucketed by date.
const visitsOf = (a) => (a.totals[0] && a.totals[0].sum
  ? a.totals[0].sum.visits
  : (a.daily || []).reduce((n, d) => n + ((d.sum && d.sum.visits) || 0), 0));
const viewsOf = (a) => (a.totals[0] ? a.totals[0].count : total(a.daily || []));

// Cloudflare reports same-site navigation and unknown referrers alongside real
// referrals. Only the third bucket tells us whether a post did anything.
function bucketReferrers(rows) {
  const direct = [], internal = [], external = [];
  for (const r of rows) {
    const h = (r.dimensions.refererHost || "").toLowerCase();
    if (!h) direct.push(r);
    else if (h === "convene.md" || h === "www.convene.md") internal.push(r);
    else external.push(r);
  }
  return { direct: total(direct), internal: total(internal), external };
}

function delta(now, prev) {
  if (!prev) return now ? "new" : "—";
  const pct = Math.round(((now - prev) / prev) * 100);
  return `${pct >= 0 ? "+" : ""}${pct}%`;
}

// Experiments the owner logged, so each week's numbers sit next to what caused them.
function experimentsInWindow(start, end) {
  if (!fs.existsSync(EXPERIMENTS)) return [];
  const out = [];
  for (const line of fs.readFileSync(EXPERIMENTS, "utf8").split("\n")) {
    const m = line.match(/^\|\s*(\d{4}-\d{2}-\d{2})\s*\|(.*)\|\s*$/);
    if (!m) continue;
    const d = new Date(m[1] + "T12:00:00Z");
    if (d >= start && d < end) out.push({ date: m[1], rest: m[2].split("|").map((s) => s.trim()) });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Dataset movement and deploy state.
//
// The updater (com.medconf.update, Mondays 14:07) lands its finds as local commits and
// explicitly does not push; this report runs Mondays 08:20, so its 7-day window always
// contains exactly one updater run — the previous Monday's. That is what makes "added in
// this window" a clean per-run figure rather than an arbitrary slice.
//
// In Oct 2026 600 conferences sat committed-but-unpushed for a whole session because
// nothing surfaced the gap. Hence the deploy block below: this report is the weekly
// moment the question gets asked.

const git = (args, fallback = null) => {
  try {
    return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch { return fallback; }
};

const countEntries = (src) => (src ? (src.match(/^\s{4}startDate: "/gm) || []).length : null);

function datasetDelta(start, end) {
  const live = fs.readFileSync(path.join(ROOT, "conferences.js"), "utf8");
  const total = countEntries(live);

  // Entries are parsed, not regex-counted, for the date arithmetic: endDate is what
  // decides whether a conference still shows on the site.
  let rows = [];
  try {
    rows = eval("(function(){" + live + "\nreturn CONFERENCES;})()").filter(Boolean);
  } catch { /* validate.js is the place that fails loudly on a broken file, not here */ }

  const d = (x) => day(x);
  const today = d(new Date());
  const in30 = d(new Date(Date.now() + 30 * 86400000));
  const upcoming = rows.filter((c) => c.endDate >= today).length;
  // "Expired in this window" = ended inside it, so it dropped off the site during the week.
  const expired = rows.filter((c) => c.endDate >= d(start) && c.endDate < d(end)).length;
  const expiringSoon = rows.filter((c) => c.endDate >= today && c.endDate < in30).length;

  // Compare the dataset at the start of the window against the dataset at the END of it.
  // Using HEAD instead of the window-end commit counts work done after the window closed —
  // which it always does when the report is run late (a Tuesday run for a window that
  // closed on Sunday), and which overstated the first week this ran.
  const base = git(["rev-list", "-1", "--first-parent", `--before=${iso(start)}`, "HEAD"]);
  const tip = git(["rev-list", "-1", "--first-parent", `--before=${iso(end)}`, "HEAD"]) || "HEAD";
  let added = null, net = null, baseTotal = null, tipTotal = null;
  if (base) {
    baseTotal = countEntries(git(["show", `${base}:conferences.js`]));
    tipTotal = countEntries(git(["show", `${tip}:conferences.js`]));
    if (baseTotal !== null && tipTotal !== null) net = tipTotal - baseTotal;
    const diff = git(["diff", "--unified=0", `${base}..${tip}`, "--", "conferences.js"]);
    if (diff !== null) added = (diff.match(/^\+\s{4}name: "/gm) || []).length;
  }
  // Anything committed after the window closed is real but belongs to next week's figure.
  const sinceWindow = tip === "HEAD" ? 0
    : ((git(["diff", "--unified=0", `${tip}..HEAD`, "--", "conferences.js"], "") || "")
        .match(/^\+\s{4}name: "/gm) || []).length;
  return { total, upcoming, added, net, expired, expiringSoon, baseTotal, tipTotal, sinceWindow };
}

function deployState() {
  const branch = git(["rev-parse", "--abbrev-ref", "HEAD"]);
  const upstream = git(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
  if (!branch || !upstream) return { branch, upstream: null };
  const ahead = parseInt(git(["rev-list", "--count", `${upstream}..HEAD`], "0"), 10) || 0;
  const dirty = (git(["status", "--porcelain"], "") || "").split("\n").filter(Boolean).length;
  const log = ahead ? (git(["log", "--oneline", `${upstream}..HEAD`]) || "").split("\n").filter(Boolean) : [];
  // Conferences held hostage by the unpushed commits specifically. NOT the same as the
  // window's "found" figure: on a week where the finds were pushed and only a script
  // change is pending, that would overstate this wildly.
  let pendingConfs = 0;
  if (ahead) {
    const d = git(["diff", "--unified=0", `${upstream}..HEAD`, "--", "conferences.js"], "");
    pendingConfs = ((d || "").match(/^\+\s{4}name: "/gm) || []).length;
  }
  return { branch, upstream, ahead, dirty, log, pendingConfs };
}

// Whether a commit is PUSHED and whether it is LIVE are different questions, and for six
// days in December 2026 the answer differed: a221357a sat on origin/main while Cloudflare
// kept serving 0bd474e9's build, and this report said "everything below is live" every time.
// Git can only see the push. The only honest liveness test is to fetch the deployed asset
// and compare it with the one in HEAD, so that is what this does. A failed fetch reports
// "could not verify" -- it never reports live, because not knowing is not the same as fine.
async function liveState() {
  const md5 = (s) => require("crypto").createHash("md5").update(s).digest("hex");
  let headHash = null;
  try { headHash = md5(git(["show", "HEAD:conferences.js"], "")); } catch (e) { /* no-op */ }
  if (!headHash) return { ok: false, reason: "could not read conferences.js from HEAD" };
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 45000);
    const r = await fetch("https://convene.md/conferences.js", { signal: ctl.signal });
    clearTimeout(t);
    if (!r.ok) return { ok: false, reason: `convene.md/conferences.js returned HTTP ${r.status}` };
    // git() trims its output, so the fetched copy is trimmed too: otherwise a trailing
    // newline alone makes every comparison fail and the report cries "not live" forever.
    const liveHash = md5((await r.text()).trim());
    if (liveHash === headHash) return { ok: true, live: true, hash: liveHash };
    // Name the commit the site IS serving, when it is one we still have, so a stall says how
    // far behind it is rather than just "not live".
    let behind = null;
    const log = (git(["log", "--format=%H", "-40"], "") || "").split("\n").filter(Boolean);
    for (let i = 0; i < log.length; i++) {
      if (md5(git(["show", `${log[i]}:conferences.js`], "")) === liveHash) {
        behind = { sha: log[i].slice(0, 8), commits: i };
        break;
      }
    }
    return { ok: true, live: false, headHash, liveHash, behind };
  } catch (e) {
    return { ok: false, reason: `could not reach convene.md (${e.message})` };
  }
}

function table(rows, label) {
  if (!rows.length) return `_none recorded_\n`;
  const w = Math.max(label.length, ...rows.map((r) => String(r.k).length));
  let s = `| ${label.padEnd(w)} | Views |\n| ${"-".repeat(w)} | ----: |\n`;
  for (const r of rows) s += `| ${String(r.k).padEnd(w)} | ${r.v} |\n`;
  return s;
}

(async () => {
  const token = tokenOrDie();
  if (process.argv.includes("--probe")) return probe(token);
  if (process.argv.includes("--probe-dims")) return probeDims(token);
  // Deliberately UTC: Cloudflare buckets its analytics by UTC day, so the window and its
  // label have to be UTC too. Only the report's own date (below) is local.
  const end = new Date(day(new Date()) + "T00:00:00Z");         // midnight UTC today
  const start = new Date(end.getTime() - argDays * 86400000);
  const prevStart = new Date(start.getTime() - argDays * 86400000);

  const cur = await run(token, start, end);
  const prev = await run(token, prevStart, start);

  const views = viewsOf(cur), visits = visitsOf(cur);
  const pViews = viewsOf(prev), pVisits = visitsOf(prev);
  const refs = bucketReferrers(cur.referrers);
  const prevExternal = total(bucketReferrers(prev.referrers).external);
  const externalTotal = total(refs.external);

  const label = `${day(start)} → ${day(new Date(end.getTime() - 86400000))}`;
  const exps = experimentsInWindow(start, end);
  const ds = datasetDelta(start, end);
  const dep = deployState();

  let md = `# convene.md traffic — ${label}\n\n`;
  md += `_${argDays}-day window, compared with the ${argDays} days before it. `;
  md += `Generated ${localDay()} from Cloudflare Web Analytics._\n\n`;

  // Asked first, not last: this is the one thing in the report that needs a decision, and
  // burying it under the stats is exactly how 600 conferences stayed unpublished once.
  if (dep.upstream && dep.ahead > 0) {
    md += `## Deploy — ${dep.ahead} commit${dep.ahead === 1 ? "" : "s"} not pushed\n\n`;
    md += `**None of the work below is on the live site yet.** Cloudflare rebuilds on every `;
    md += `push to \`${dep.branch}\`, and the weekly updater deliberately does not push, so `;
    md += `these are waiting on you:\n\n`;
    for (const l of dep.log) md += `- \`${l}\`\n`;
    if (dep.pendingConfs) {
      md += `\nThat includes **${dep.pendingConfs} new conference${dep.pendingConfs === 1 ? "" : "s"}** `;
      md += `that nobody can see yet.\n`;
    } else {
      md += `\nNo conference data in these — site content is current.\n`;
    }
    md += `\n**Push them?**\n\n\`\`\`bash\ngit -C ${ROOT} push origin ${dep.branch}\n\`\`\`\n\n`;
    if (dep.dirty) {
      md += `> Also ${dep.dirty} uncommitted change${dep.dirty === 1 ? "" : "s"} in the working `;
      md += `tree — commit or discard before pushing so a half-finished edit does not ship.\n\n`;
    }
  } else if (dep.upstream) {
    const L = await liveState();
    if (!L.ok) {
      md += `## Deploy\n\n`;
      md += `Pushed to \`${dep.upstream}\`, but **whether it is live could not be verified** — `;
      md += `${L.reason}. Check the Cloudflare Pages dashboard before trusting the figures below.`;
    } else if (L.live) {
      md += `## Deploy\n\n`;
      md += `Pushed to \`${dep.upstream}\` and **verified live**: the \`conferences.js\` `;
      md += `convene.md is serving is byte-identical to HEAD (\`${L.hash.slice(0, 8)}\`).`;
    } else {
      md += `## ⚠︎ Pushed but NOT LIVE\n\n`;
      md += `\`${dep.upstream}\` has the work, but convene.md is still serving an older build`;
      md += L.behind ? ` — \`${L.behind.sha}\`, ${L.behind.commits} commit(s) back` : ``;
      md += `. The deploy did not happen: open the Cloudflare Pages dashboard and retry it. `;
      md += `Nothing below reflects what visitors see.`;
    }
    md += `${dep.dirty ? ` Also ${dep.dirty} file(s) are uncommitted.` : ""}\n\n`;
  }

  // At convene.md's current volume Cloudflare's adaptive sampling scales a handful of real
  // events up by a fixed interval, so every figure lands on a round multiple. Saying so in
  // the report stops us reading "10 referred visits" as ten separate people.
  const allRound = [views, visits, externalTotal, refs.direct].every((n) => n % 10 === 0);
  if (allRound && views > 0) {
    md += `> **Read magnitudes loosely.** Every figure below is a multiple of 10, which means `;
    md += `Cloudflare's adaptive sampling is scaling up a small number of real events — `;
    md += `"10 visits" may be a single person. Trends and the direction of change are `;
    md += `meaningful; exact counts are not, and will not be until volume rises.\n\n`;
  }

  md += `## Headline\n\n`;
  md += `| Metric | This period | Previous | Change |\n| --- | ---: | ---: | ---: |\n`;
  md += `| Page views | ${views} | ${pViews} | ${delta(views, pViews)} |\n`;
  md += `| Visits | ${visits} | ${pVisits} | ${delta(visits, pVisits)} |\n`;
  md += `| **Referred visits** | **${externalTotal}** | ${prevExternal} | ${delta(externalTotal, prevExternal)} |\n\n`;

  md += `## Conferences\n\n`;
  md += `| | |\n| --- | ---: |\n`;
  md += `| Found this window | ${ds.added === null ? "unknown" : ds.added} |\n`;
  md += `| Expired this window | ${ds.expired} |\n`;
  if (ds.net !== null && ds.net !== ds.added) {
    md += `| Net change in file | ${ds.net >= 0 ? "+" : ""}${ds.net} |\n`;
  }
  md += `| **Upcoming now** | **${ds.upcoming}** |\n`;
  md += `| Total in dataset | ${ds.total} |\n`;
  if (ds.sinceWindow) {
    md += `| _Added since the window closed_ | _${ds.sinceWindow}_ |\n`;
  }
  md += `| Expiring in next 30 days | ${ds.expiringSoon} |\n\n`;
  // "Found" counts entries added to conferences.js by commits in the window, so it credits
  // hand-added finds as well as the updater's. "Expired" is the count whose endDate fell
  // inside the window — those left the site this week, which is the number that has to be
  // out-run for the upcoming total to grow.
  if (ds.added !== null && ds.added <= ds.expired) {
    md += `> **Attrition is winning.** ${ds.expired} conference(s) expired against `;
    md += `${ds.added} found, so the upcoming total shrank. The dataset only looks alive if `;
    md += `discovery out-runs the calendar.\n\n`;
  }
  if (ds.added === 0) {
    md += `> **Nothing was added in this window.** Since the weekly jobs were taken off the `;
    md += `timer (20 Oct 2026) the dataset only grows when someone runs the routine, so a `;
    md += `zero here means no run happened rather than a run that found nothing. Work done `;
    md += `today lands in next week's figure — see the row above if one is shown.\n\n`;
  }

  md += `## Where it came from\n\n`;
  md += `Referred visits are the only number that reflects a post working. `;
  md += `Direct includes anyone who typed the URL — and, importantly, most in-app browsers `;
  md += `(Instagram, Reddit, LinkedIn) strip the referrer, so real social clicks hide in there.\n\n`;
  // Verified 26 Aug 2026: Cloudflare Web Analytics discards the query string — every
  // requestPath comes back as "/city/whistler/", never with "?utm_source=...". So utm tags
  // are invisible here and cannot separate social clicks from direct. A distinct PATH per
  // campaign (e.g. /go/maui/ redirecting onward) is the only thing this stack can attribute.
  md += `> Note: utm tags do **not** work with Cloudflare Web Analytics — it stores the path `;
  md += `and drops the query string. To attribute a campaign, give it its own path rather than `;
  md += `a query parameter.\n\n`;
  md += `- **Referred: ${externalTotal}**\n- Direct / unknown: ${refs.direct}\n- Internal navigation: ${refs.internal}\n\n`;
  md += table(refs.external.map((r) => ({ k: r.dimensions.refererHost, v: r.count })), "External referrer");

  md += `\n## Top pages\n\n`;
  md += table(cur.pages.map((r) => ({ k: r.dimensions.requestPath, v: r.count })), "Path");

  md += `\n## Countries\n\n`;
  md += table(cur.countries.map((r) => ({ k: r.dimensions.countryName, v: r.count })), "Country");

  md += `\n## Devices\n\n`;
  md += table(cur.devices.map((r) => ({ k: r.dimensions.deviceType || "unknown", v: r.count })), "Device");

  md += `\n## Day by day\n\n| Date | Views | Visits |\n| --- | ---: | ---: |\n`;
  for (const d of cur.daily) {
    md += `| ${d.dimensions.date} | ${d.count} | ${d.sum ? d.sum.visits : 0} |\n`;
  }

  md += `\n## What we tried in this window\n\n`;
  if (!exps.length) {
    md += `_Nothing logged in \`marketing/experiments.md\`. Log posts and outreach there `;
    md += `so the next report can attribute changes instead of guessing._\n`;
  } else {
    for (const e of exps) md += `- **${e.date}** — ${e.rest.filter(Boolean).join(" · ")}\n`;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const outFile = path.join(OUT_DIR, `${localDay()}.md`);
  fs.writeFileSync(outFile, md);

  if (!fs.existsSync(HISTORY)) {
    fs.writeFileSync(HISTORY, "generated,window_start,window_end,days,page_views,visits,referred_visits,direct,internal\n");
  }
  // One row per generated day: a manual re-run after a bad automated run replaces its
  // row rather than leaving both in the series.
  const row = [localDay(), day(start), day(new Date(end.getTime() - 86400000)), argDays,
     views, visits, externalTotal, refs.direct, refs.internal].join(",");
  const lines = fs.readFileSync(HISTORY, "utf8").split("\n").filter(Boolean);
  const kept = lines.filter((l, i) => i === 0 || !l.startsWith(localDay() + "," + day(start) + ","));
  fs.writeFileSync(HISTORY, kept.concat(row).join("\n") + "\n");

  console.log(`traffic-report: ${outFile}`);
  console.log(`  ${views} views / ${visits} visits / ${externalTotal} referred (prev: ${pViews}/${pVisits}/${prevExternal})`);
  if (exps.length) console.log(`  ${exps.length} logged experiment(s) in window`);
  console.log(`  conferences: +${ds.added === null ? "?" : ds.added} found / -${ds.expired} expired / ${ds.upcoming} upcoming`);
  if (dep.upstream && dep.ahead > 0) {
    console.log(`  NOT DEPLOYED: ${dep.ahead} commit(s) unpushed${dep.pendingConfs ? `, ${dep.pendingConfs} conference(s) held back` : ""} — git -C ${ROOT} push origin ${dep.branch}`);
  }
})();
