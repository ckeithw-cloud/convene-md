// Does the submission form's host screen still block what actually arrived, and still let
// real sources through? Run: node scripts/test-submit-screen.js
//
// The cases below are not invented. They are the nine distinct submissions the site's form
// had received as of 2026-12-10, two of which were sent twice for eleven in all: nine of the
// eleven were conference-mill events, one was the owner's own wiring test, and one, ISET
// 2027, was a real conference that had sat unread since October. The ALLOW cases are
// sources the dataset and the December newsletter actually cite, so a pattern that gets too
// greedy fails here rather than silently dropping genuine submissions.
//
// The regex is extracted from script.js rather than copied, so this tests what ships.
// scripts/validate.js separately fails the build if script.js and its own BANNED_HOSTS
// ever diverge.
const fs = require("fs");
const path = require("path");

const js = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const m = js.match(/const BANNED_SUBMIT_HOSTS = (\/.*?\/i);/s);
if (!m) {
  console.error("FAIL: could not find BANNED_SUBMIT_HOSTS in script.js");
  process.exit(1);
}
const RE = eval(m[1]);
const blocked = (url, email) => RE.test(url || "") || RE.test(email || "");

const CASES = [
  // --- the ten real submissions ---
  ["BLOCK", "https://www.addictionworldconference.com/", "addiction@pgconferences.com"],
  ["BLOCK", "https://gynecologyworldconference.com/", "gynecology@pgconferences.com"],
  ["BLOCK", "https://www.neurologyworldconference.com/", "neurology@pgconferences.com"],
  ["BLOCK", "https://www.dementiaworldconference.com/", "dementia@pgconferences.com"],
  ["BLOCK", "https://www.longdom.com/surgeryconference", "scimed@memeetings.com"],
  ["BLOCK", "https://www.longdom.com/naturalproducts", "scimed@memeetings.com"],
  ["BLOCK", "https://physicalmedicine.irisscientificgroup.com/", ""],
  ["ALLOW", "https://www.hmpglobalevents.com/iset", ""],
  ["ALLOW", "https://convene.md", "ckeithw@gmail.com"],
  // --- submitter_email is optional, so the mill domains must fail on the url alone ---
  ["BLOCK", "https://www.addictionworldconference.com/", ""],
  ["BLOCK", "https://www.neurologyworldconference.com/", ""],
  ["BLOCK", "https://cardiologyworldconference.com/", ""],   // the next one they will spin up
  // --- real sources the dataset and the newsletter cite ---
  ["ALLOW", "https://apasl2027.org/", ""],
  ["ALLOW", "https://www.aafp.org/cme-and-events/in-person/fmx", ""],
  ["ALLOW", "https://isgcon2027.com/", ""],
  ["ALLOW", "https://mauiderm.com/maui-derm-hawaii-2027/", ""],
  ["ALLOW", "https://ce.mayo.edu/content/39th-annual-selected-topics-internal-medicine-2027", ""],
  ["ALLOW", "https://www.idweek.org/", ""],
  ["ALLOW", "https://ucsd.cloud-cme.com/default.aspx?P=0&EID=21893", ""],
  ["ALLOW", "https://www.mer.org/conference//MTQ4OQ==", ""],
  ["ALLOW", "https://iacts.org/iactscon", ""],
  ["ALLOW", "https://bsmedicine.org/bsm-con/", ""],
];

let pass = 0;
const failures = [];
for (const [want, url, email] of CASES) {
  const got = blocked(url, email) ? "BLOCK" : "ALLOW";
  if (got === want) pass++;
  else failures.push(`want ${want}, got ${got}: ${url}${email ? ` <${email}>` : ""}`);
}

for (const f of failures) console.error(`  FAIL  ${f}`);
console.log(`test-submit-screen: ${pass}/${CASES.length} passed${failures.length ? `, ${failures.length} FAILED` : ""}`);
process.exit(failures.length ? 1 : 0);
