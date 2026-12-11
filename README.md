# convene.md

A scrollable world map of medical conferences — where the medical world meets.

Live at [convene.md](https://convene.md) (once deployed).

## What it is

An interactive Leaflet map with one pin per conference. Filter by specialty and year, hide past events, click a pin for dates, location, organizer, and a link to the official conference site.

Coverage is currently surgical conferences across 14 subspecialties (general, cardiothoracic, neuro, orthopedic, plastic, bariatric, ENT/endocrine, vascular, urology, colorectal, trauma, surgical oncology, pediatric, HPB/transplant), with more specialties planned.

## How it works

Fully static — no backend, no build step. Three real files do all the work:

| File | What it does |
|---|---|
| [`index.html`](index.html) | Page shell, loads Leaflet, header controls |
| [`conferences.js`](conferences.js) | All conference data as a JS array. **This is the file you edit to add or update conferences.** |
| [`script.js`](script.js) | Map setup, pin rendering, filtering, popups, color/legend logic |
| [`styles.css`](styles.css) | Styling |
| [`server.js`](server.js) | Tiny Node static server for local dev (`node server.js` → http://localhost:5173) |

## Adding a conference

Open [`conferences.js`](conferences.js) and append an object to the array. All fields are required:

```js
{
  name: "...",
  specialty: "General Surgery",   // must be one of the 14 valid values
  year: 2027,
  startDate: "2027-04-15",
  endDate: "2027-04-18",
  city: "...",
  country: "...",
  lat: 0.0,
  lng: 0.0,
  url: "https://...",
  organizer: "...",
  description: "One sentence."
}
```

To add a **new specialty**, three edits:
1. Add the label to `SPECIALTY_CLASS` and `SPECIALTY_COLOR` in [`script.js`](script.js)
2. Add a `.conf-pin.<class>` rule in [`styles.css`](styles.css)
3. Add the corresponding entry/entries to [`conferences.js`](conferences.js)

The filter dropdown and legend populate automatically from the data.

## Weekly routine — run on request, not on a timer

**The weekly launchd jobs are disabled as of 20 Oct 2026.** `com.medconf.traffic`
(Mondays 08:20) and `com.medconf.update` (Mondays 14:07) were booted out and their
plists parked in `~/Library/LaunchAgents/disabled/`. Re-enable with
`launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/<label>.plist` after moving
the plist back.

They were unreliable in exactly the way an unattended job on a laptop is: three runs in
four weeks died to `getaddrinfo ENOTFOUND` because the Mac was asleep or off-network at
the scheduled minute, and a failure looked identical to a quiet week. The scan's
discovery half had also been failing for weeks on `Not logged in` from the headless
Claude CLI. Running on request fixes both at once — the machine is demonstrably awake,
and the session doing the work is already authenticated, so no separate CLI login is
needed.

It also restores the approval gate: `traffic-report.sh` and `subscriber-report.sh` both
end in `git push`, which published whatever happened to be on `main` without anyone
reading it first. Nothing pushes unprompted now.

Ask for "the weekly report and scan". That means:

```
node scripts/traffic-report.js     # traffic + dataset movement + deploy state
node scripts/diff-sources.js       # CloudCME + mer.org diff -> marketing/source-diff/<date>.md
node scripts/recheck-expired.js    # expired entries whose next edition is announced
node scripts/scan-sciconf.js       # Chinese society congresses -> marketing/sciconf/<date>.md
```

then triage the diff's candidates by hand (see `scripts/update-prompt.md` for the rules,
`scripts/add-conferences.js` to append, and `marketing/source-diff-ignore.json` to record
declines so they stop resurfacing), and finally `git push` once the result has been read.

### Fifth step: the form's own submissions

Not a script, because nothing in this repo can read the inbox. In the same run, search Gmail
for

```
in:inbox subject:"New conference submission"
```

A thread in the inbox is untriaged; archived means dealt with. Verify each the same way as a
diff candidate -- at the organising body's own site, never the submission itself -- then
append the outcome to `marketing/submissions.md` and archive the thread. That log is the
state, so nothing gets triaged twice.

This step exists because of one entry in it. The form had received eleven submissions in its
life by 10 Dec 2026: nine were conference-mill events, one was a wiring test, and one was
ISET 2027, a well-known endovascular meeting that nobody had looked at. It arrived on
10 October, was found on 10 December, and starts on 18 January. It was five weeks from
opening when it was finally added, and the only reason it was missed is that it landed in a
pile that was nine-tenths noise.

Two things changed that pile. The form now screens the submitted url and the optional
submitter email against the same `BANNED_HOSTS` pattern `scripts/validate.js` uses, so mill
events are refused at submit and never arrive -- `node scripts/test-submit-screen.js` pins
that against every submission actually received, and validate fails the build if the two
copies of the pattern ever drift. And this step makes the remainder something that gets
looked at weekly rather than eventually. Expect roughly one genuine submission a quarter,
which is worth a thirty-second check given what one of them was.

A submission is a lead, not a record. The ISET one named the "International Society" when it
is the Symposium, and Miami when it is Miami Beach -- a separate city here, with its own
coordinates and hub. Both would have gone in wrong had it been trusted.

`recheck-expired.js` covers the leak the diff cannot see. `diff-sources.js` watches a list
derived from LIVE entries, so a row leaves its view the moment it expires -- and expiry is
the dataset's biggest drain (90 expired against 10 found on 9 Nov 2026). The recheck asks
the opposite question: of the conferences that have already ended, which have announced the
next one? Triage its report the same way, recording dead ends in
`marketing/recurrence-ignore.json`.

`scan-sciconf.js` covers China, which neither of the other two scanners can reach. On
16 Nov 2026 `/country/china/` was the third-most-visited page on the site -- 50 views in a
week -- with four upcoming conferences, three of them expiring that same week. The whole
Chinese catalogue was 22 Chinese Medical Association national congresses whose 2026 editions
had all run, and all 22 of their 2027 subdomains exist but serve "under construction"
placeholders, so there was nothing to roll forward to. sciconf.cn (Medcon) is the platform
the CMA and the provincial medical associations host their own congress sites on, which makes
`<acronym><year>.sciconf.cn` a primary source in exactly the way CloudCME and mer.org are,
and its directory lists ~1,050 meetings. The script ranks the few dozen that are plausible
physician congresses and, separately, flags **date drift**: sciconf urls we already hold
whose dates disagree with the platform. That section is why it exists as much as discovery
is -- it caught the 27th CMA National Congress of Internal Medicine holding 17-19 September
when its own site said 4-6 December, so the row had expired two months early and was hiding
a live conference. Record declines in `marketing/sciconf-ignore.json`.

Two outcomes, and the second is not an append:

- the society publishes a **new address per edition** (`events.aats.org/am26`) -> ordinary
  `add-conferences.js` row.
- the society publishes **one evergreen address** (`aphrs.org`, `dubaiderma.com`) that now
  describes next year -> `node scripts/roll-forward.js <tsv>` updates that record in place.
  `add-conferences.js` cannot do this: rule 1 refuses a duplicate url, and it should, because
  `diff-sources.js` keys every source by url. Rolling forward REPLACES the previous edition's
  row, so the dataset keeps describing where that link actually leads.

`com.medconf.subscribers` (monthly, 1st at 08:40) is still loaded.

Logs land in `logs/` (gitignored).

## Deployment

Hosted on Cloudflare Pages, connected to this repo. Every push to `main` auto-deploys.

## Running locally

```bash
node server.js
# open http://localhost:5173
```

That's it — no install, no build.
