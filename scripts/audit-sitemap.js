// Does the LIVE sitemap list any url that does not return 200?
// Run: node scripts/audit-sitemap.js [origin]      default origin https://convene.md
//
// WHY THIS EXISTS
// Search Console sends "New reasons prevent pages in a sitemap from being indexed" with a
// reason but never a page list; the list is behind the console itself. Two of those reasons
// are directly testable from outside -- "Page with redirect" (2026-10-26, 2026-12-03) and
// "Not found (404)" (2026-08-17, 2026-09-16) -- because both mean a url in the sitemap is
// not serving 200. Run this before assuming the sitemap is at fault.
//
// On 2026-12-15 all 298 live urls returned 200, which settled it: the sitemap was clean, and
// those notices are Google re-crawling hub pages that have since retired behind 301s as
// cities fell under MIN_CITY. That is the churn working as designed, not a build bug -- but
// each one is a page that was ranking and now is not, so it is worth knowing the scale.
//
// redirect: "manual" matters. Without it fetch follows the 301 and every url looks like 200.
const ORIGIN = process.argv[2] || "https://convene.md";
const CONC = 12;

(async () => {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) { console.error(`sitemap fetch failed: HTTP ${res.status}`); process.exit(1); }
  const urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urls.length) { console.error("no <loc> entries found"); process.exit(1); }

  const bad = [];
  const queue = urls.slice();
  await Promise.all(Array.from({ length: CONC }, async () => {
    for (;;) {
      const u = queue.shift();
      if (!u) return;
      let status;
      try { status = (await fetch(u, { redirect: "manual" })).status; }
      catch { status = -1; }
      if (status !== 200) bad.push([status, u]);
    }
  }));

  console.log(`audit-sitemap: ${urls.length} url(s) in ${ORIGIN}/sitemap.xml`);
  if (!bad.length) { console.log("  all return 200 — nothing in the sitemap redirects or 404s"); return; }
  bad.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
  console.log(`  ${bad.length} NOT returning 200:`);
  for (const [s, u] of bad) console.log(`    ${s}  ${u}`);
  process.exitCode = 1;
})();
