# Conference scan log

> Rotation covers only the sources that cannot be enumerated. The machine-readable
> third (CloudCME + mer.org) is checked in FULL every week by `scripts/diff-sources.js`
> and must not be rotated. Priority order and the reasoning behind the split live in
> [coverage-plan.md](coverage-plan.md).

What each weekly scan actually covered, and what it found. The scan cannot check
all 46 specialties every week — that would be hundreds of searches — so it rotates.
Without this file the rotation had no memory: each run re-picked targets by eye, so
well-covered specialties were never revisited and the same unannounced meetings got
re-searched from scratch.

Two things to read before starting a scan:

1. **Rotation** — pick the specialties with the fewest 2027+ entries that have NOT been
   swept in the last ~6 weeks. Both halves matter. Thin-only rotation starves the big
   specialties, which also gain new meetings.
2. **Not-yet-announced** — do not re-search anything in that table before its re-check
   date. Those searches already came back empty; repeating them wastes the budget.

Coverage counts come from:

```
node -e 'const fs=require("fs");const s=fs.readFileSync("conferences.js","utf8");
const C=eval("(function(){"+s+"\nreturn CONFERENCES;})()");
const up=C.filter(c=>c.endDate>=new Date().toISOString().slice(0,10));const f={};
up.filter(c=>c.year>=2027).forEach(c=>f[c.specialty]=(f[c.specialty]||0)+1);
Object.entries(f).sort((a,b)=>a[1]-b[1]).slice(0,15).forEach(([k,v])=>console.log(String(v).padStart(3),k))'
```

---

## Rotation ledger

Last swept, by specialty. Anything absent has never been swept by a logged scan.

| Specialty | Last swept | Found |
| --- | --- | --- |
| Cardiothoracic Surgery | 2026-09-04 | STS ×3, AATS ×3, ISHLT ×3 |
| Vascular Surgery | 2026-09-04 | SVS VAM ×3, VEITH 2026 |
| Plastic Surgery | 2026-09-04 | ASPS ×2 |
| Allergy & Immunology | 2026-09-04 | ACAAI ×3 |
| Physical Medicine & Rehabilitation | 2026-09-04 | AAPM&R ×2 |
| Radiation Oncology | 2026-09-08 | ASTRO 2027 |
| HPB / Transplant Surgery | 2026-09-08 | AHPBA 2027/2029, IHPBA 2028 (+ ATC 2027 on 09-04) |
| Surgical Oncology | 2026-09-08 | SSO 2028/2029 (+ ESSO 45 on 09-04) |
| Pediatric Surgery | 2026-09-08 | APSA 2028 |
| Colorectal Surgery | 2026-09-08 | nothing new |
| Medical Oncology | 2026-09-08 | ESMO 2027 |
| Endocrinology | 2026-09-08 | ADA 2027 |
| Rheumatology | 2026-09-08 | ACR Winter Symposium 2027 (Snowmass) |
| Ophthalmology | 2026-09-08 | AAO 2027/2028/2029 |
| Pulmonology | 2026-09-08 | ERS 2027 |
| Hospital Medicine | 2026-09-08 | nothing new |
| Critical Care | 2026-09-08 | ESICM LIVES 2027 |
| Pain Medicine | 2026-09-08 | IASP 2026 (deep-linked; removed a duplicate) |
| Dermatology | 2026-09-08 | EADV Symposium 2027 |
| Family Medicine | 2026-09-08 | nothing confirmable |
| Gastroenterology | 2026-09-08 | nothing new |
| Infectious Disease | 2026-09-08 | nothing new |
| Urology (Nordic) | 2026-09-18 | NUF 2027 |
| Nephrology (Nordic) | 2026-09-18 | NSN 2027 |
| Obstetrics & Gynecology (Nordic) | 2026-09-18 | NFOG 2027 |
| Otolaryngology (Nordic) | 2026-09-18 | NOK 2027 |
| Orthopedic Surgery (Nordic) | 2026-09-18 | NOF/DOS 2026 |
| Neurology (Nordic) | 2026-09-18 | NCCN 2027; Cedars neurovascular 2027 via diff |
| Dermatology (Nordic) | 2026-09-18 | NCDV 2028 |
| Cardiothoracic (Nordic) | 2026-09-18 | SATS 2026 already past; 2027 unannounced |

**Flagship coverage is now complete** in the sense that every major society acronym in
`update-prompt.md` has been checked for a 2027+ entry at least once. What has NOT been
swept is the *second tier* — national and regional societies, chapter meetings and
subspecialty groups below flagship level, in every specialty. That is tier 2 of
[coverage-plan.md](coverage-plan.md) and is where the next passes belong.

Specialties with no flagship gap left but thin second-tier depth: Neurology, Psychiatry,
Emergency Medicine, Anesthesiology, Geriatrics, Palliative, Bariatric, Trauma,
Lifestyle & Preventive, Sports, Hematology, Nephrology, Pathology.

---

## Not yet announced — do not re-search before the re-check date

| Meeting | Checked | Status | Re-check |
| --- | --- | --- | --- |
| EACTS 2027 | 2026-09-04 | 2026 Barcelona is the latest published | 2026-12 |
| EAACI Congress 2027 | 2026-09-04 | 2026 Istanbul latest; only the 2027 Skin Allergy meeting is out | 2026-12 |
| EUPSA 2027 | 2026-09-04 | 2026 Vienna joint congress was the latest | 2026-12 |
| ESCP 2027 | 2026-09-04 | dates 22–24 Sep 2027, host city TBC | 2026-11 |
| ILTS 2027 | 2026-09-04 | society event pages 404 | 2026-11 |
| SHM Converge 2028 | 2026-09-08 | 2027 Las Vegas is the latest published | 2027-01 |
| ACPGBI 2027 | 2026-09-08 | events list is login-gated | 2026-12 |
| BAPS 2027 | 2026-09-08 | listed as "August 2027 (or to be agreed)" — dates unconfirmed | 2026-12 |
| ACG 2027 | 2026-09-08 | future-dates page says "check back"; 2026 Nashville is latest | 2027-01 |
| ACR Convergence 2027 | 2026-09-08 | 2026 Orlando is latest published | 2027-01 |
| IDWeek 2027 | 2026-09-08 | 2026 Washington DC is latest published | 2027-01 |
| APA 2027 | 2026-09-08 | **city known (New York), no dates yet** — add as soon as dates post | 2026-11 |
| ADA 2028 | 2026-09-08 | Houston appeared in a search summary but NOT on the ADA meetings page | 2026-12 |
| UEG Week 2027 | 2026-09-08 | opportunities release mid-Q4 2026; no dates or city yet | 2026-12 |
| ESCRS 2027 (45th) | 2026-09-08 | page exists but says only "Save the date" | 2026-12 |
| AAFP FMX 2027 | 2026-09-08 | "Sep 20–24 2027, San Diego" appeared in a search summary but AAFP's own FMX pages show no 2027 at all | 2026-12 |
| EADV Congress 2027 | 2026-09-08 | 2026 Vienna is latest; the 2027 *Symposium* (Dresden) IS confirmed and added | 2027-01 |
| SITC 2027 | 2026-09-08 | Nov 3–7 2027 in a search summary, not on the SITC site | 2027-01 |
| ASTRO 2028 / 2029 | 2026-09-08 | dates published (21–25 Oct 2028, 6–10 Oct 2029), **no host city** | 2027-03 |
| Chest Wall Injury Summit 2027 (Renaissance Baltimore Harborplace, 14–17 Apr) | 2026-10-13 | dates and venue confirmed on cwisociety.org; **no accreditation statement** on the 2027 page, the education index, or anywhere on the site, and the 2026 agenda PDF is not text-extractable | 2027-01 |
| Panamerican Congress of Trauma 2027 (XXXIX) | 2026-10-13 | the 38th ran 18–21 Aug 2026 in Cartagena and has moved to Past Meetings; no 2027 congress published, Upcoming Events shows only a Paraguay course | 2027-02 |
| Australasian Trauma Society annual conference | 2026-10-13 | could not even locate a working domain — australasiantraumasociety.org/.au and trauma.org.au all fail DNS. Needs a search for the society's current site before anything else | 2027-01 |
| ASSH 2027 (San Antonio) / 2028 (Las Vegas) | 2026-10-05 | assh.org's whole annual-meeting section is a JS app that renders **"ASSH App can't be loaded!"** and serves 141 characters of text — no future-meetings data is reachable. Search summaries give 82nd 7–9 Oct 2027 San Antonio and 83rd 7–9 Sep 2028 Las Vegas, but that is a summary, not a primary source, so it is NOT added | 2026-12 |
| NCS 25th (New Orleans, Hyatt Regency) & 26th (Denver) Annual Meetings | 2026-09-22 | **start dates and venues published** (27 Sep 2027; 19 Oct 2028) but the future-meetings page gives no end dates — do not guess a 4-day span | 2027-01 |
| 16th Annual Gynecologic Robotic Surgery Conference (Four Seasons Baltimore, 15–17 Oct 2026) | 2026-09-22 | from an email invite; Mercy Medical Center, 16 years running, billed as "A Continuing Medical Education Symposium" with a RoboticsCME@ contact, but **no AMA PRA statement** on the Mercy page or Eventbrite. Runs in 3 weeks, so it will pass before the credit line appears | — |
| RMTS 69th Annual Meeting (Snowmass, 15–18 Jan 2027) | 2026-09-22 | real 69-year-old trauma society, dates + venue confirmed on rmts.org, but **no credit type stated anywhere on the site** and no programme archive to check. Ski-CME destination — worth getting | 2026-11 |
| Southeastern Fracture Symposium 2027 (Omni, Charlottesville, 28–30 Jan) | 2026-09-22 | dates and venue confirmed; site says "AMA PRA Credit information TBD! Stay tuned!" | 2026-11 |
| Rocky Mountain Trauma & EM Conference 2027 (Beaver Run, Breckenridge) | 2026-09-22 | Denver Health; 50th year; dates TBD, registration opens 1 Oct 2026 | 2026-10 |
| Chicago Symposium on Trauma 2027 | 2026-09-22 | 2026 ran 6–7 May (past); no 2027 page at cme.uchicago.edu/CST2027 yet | 2027-01 |
| Midwest Regional Trauma/ACS Symposium 2027 (MCW, Milwaukee) | 2026-09-22 | 2026 ran 12–13 Aug (past); 2027 unannounced | 2027-02 |
| Northwest States Trauma Conference (OHSU) | 2026-09-22 | **nursing CE only** (ANCC via Oregon Nurses Association), no AMA PRA Category 1 — excluded under the audience rule, not merely unannounced | — |
| Læknadagar 2027 (Icelandic Medical Association, Reykjavik) | 2026-09-14 | runs the third week of January at Harpa every year (2026: 19–23 Jan) but 2027 not posted; programme is in Icelandic, so marginal for a travelling physician anyway | 2026-11 |
| NUNAMED 2028 (Nuuk, Greenland) | 2026-09-14 | triennial; the 12th ran 3–5 Oct 2025 with 468 attendees — the **only** recurring physician meeting in Greenland. Next is ~Oct 2028, unannounced | 2027-10 |
| SSAI 2028 (Scandinavian anaesthesia) | 2026-09-14 | 2026 was Reykjavik (10–12 Jun, past); 2028 host not on ssai.info | 2027-01 |
| SATS 2027 (Scandinavian thoracic) | 2026-09-18 | 74th meeting was Trondheim 9–11 Sep 2026 (past); 2027 not on satsnordic.com | 2027-01 |
| NOF 2028 (Nordic orthopaedics) | 2026-09-18 | Norway confirmed on norf.org, no city or dates | 2027-06 |
| Nordic gastro / cardiology / psychiatry / paediatrics / geriatrics congresses | 2026-09-18 | searches for a Nordic-level congress in each came back empty — several of these federations no longer run one; do not re-search as a group, only if a specific society name turns up | 2027-03 |
| Kirurgveckan 2027 (Sweden) | 2026-09-08 | still unannounced 2026-09-18 | 2026-12 |

## Explicitly NOT CME — do not re-evaluate

Meetings that look like prime destination CME but whose own pages state they carry **no**
physician credit. Recorded so a future scan does not spend time re-verifying them.

| Meeting | Where | What its page says |
| --- | --- | --- |
| Highlights of ASH in Asia-Pacific | Bangkok, Feb 2027 | "This activity does not provide Continuing Medical Education (CME) Credit" — 12.5 contact hours only |
| Highlights of ASH in the Mediterranean, Middle East & North Africa | Istanbul/Athens | "This activity will not provide CME credit to participants" — 12.25 contact hours |
| Trauma Care UK, 29th Annual Conference | Yarnfield Park, Stone, 8–11 Mar 2027 | no accrediting body at all — "Certificates of attendance will be provided" plus self-directed CPD reflection. No UEMS/EACCME, no Royal College, no points figure |
| Highlights of ASH in Latin America | Santiago, Apr 2027 | "This activity will not provide Continuing Medical Education (CME) credit" — 12.5 contact hours |

The North American editions of the same series **do** carry CME (ASH is ACCME-accredited), which
is why four were added and three were not. The lesson: a single society can run one branded series
where the domestic legs are accredited and the international legs deliberately are not. Check the
individual leg, never the series.

## Held back for a missing credit statement

Real meetings from accredited providers whose own page carries no AMA PRA Category 1
designation yet. See the PENDING RE-CHECKS section of `scripts/update-prompt.md` for the
full list (Hopkins Beaver Creek / San Juan / Pediatrics for Practitioner, Cleveland Clinic
radonc / marfan / neuromuscular).

---

## Tier 2 — national societies by country

Tier 1 (flagship societies) is done. Tier 2 is the long tail, and the highest-yield way
into it is **by country, not by specialty**: each country's national societies run annual
congresses that no flagship list covers, and one society's congress page often yields
three or four events at once.

The gap is measurable. Upcoming entries by country, against the size of the medical
community:

| Country | Upcoming | Note |
| --- | ---: | --- |
| USA | 547 | 57% of the dataset |
| Canada | 56 | |
| **Germany** | 24 (was 11) | **major societies done** — see below |
| **France** | 9 (was 7) | **low yield** — see below |
| **United Kingdom** | 10 (was 8) | in progress |
| Austria | 6 | +1 incidentally (DGHO 2026 is in Vienna) |
| **Belgium** | 1 (was 0) | BSC only |
| **Ireland** | 2 (was 0) | RCSI events page |
| Netherlands | 5 | checked — nothing addable yet, see below |
| **Turkey** | 1 (was 0) | TKD only |
| **Switzerland** | 9 (was 6) | SGAIM ×3 |
| Sweden | 6 | checked — Kirurgveckan 2026 already past, 2027 unannounced |
| Israel | 0 | checked — society sites are Hebrew and poorly indexed; needs a different approach |
| **Greece** | +1 | HCS international congress (Athens) — 2026-09-14 |
| **Portugal** | +1 | SPC congress (Vilamoura) — 2026-09-14 |
| **Hungary** | 9 (was 1) | both national societies publish full calendars — 2026-10-05 |
| **Czechia** | 2 (was 0) | CSC annual congress Brno 2027, Research & Innovation Days Prague — 2026-09-28 |
| **Poland** | 2 (was 1) | 73rd TChP congress Warsaw 2027 — 2026-09-28 |
| **Iceland** | 6 (was 0) | **owner asked 2026-09-14** — Nordic rotation congresses + destination CME, see below |
| **Denmark** | +2 | NOF/DOS 2026, NUF 2027 — 2026-09-18 (DKS Årsmøde 2026 was already held) |
| **Norway** | +1 | NCDV 2028 Oslo — 2026-09-18 (Høstmøtet 2026 was already held) |
| **Sweden** | +2 | NCCN 2027 Uppsala, NSN 2027 Stockholm — 2026-09-18 |
| **Finland** | 4 (was 0) | Operatiiviset Päivät 2026, Lääkäripäivät 2027, NOK 2027 Turku, NFOG 2027 Tampere — 2026-09-18 |
| Greenland | 0 | checked — only NUNAMED (triennial, next ~2028); everything else in search is aggregator junk |

Before this pass Germany's 11 entries were almost all *European* congresses that merely
happen to be held there (ESPEN, ECNP, EULAR, ESPID, EAES) — the German national societies
themselves were nearly absent. Expect the same pattern elsewhere: a country can look
covered while its own societies are missing entirely.

**Worked example — Germany.** DGK (cardiology) alone yielded four congresses from one
page; DGPPN and the Deutsche Röntgengesellschaft one each.

**Germany — major societies done (11 → 24 upcoming).** DGK (4 congresses), DGPPN, DRG/RöKo,
DGHO (2), DGCH, DGN, DGAI, DOG, DGGG, DDG. Remaining German societies are smaller:
DGKJ (paediatrics), DGP (pneumology), DGHNO (ENT), DGU (2027), DGVS (2027), plus the
sub-society meetings on the DGCH calendar (DIVI, DGG vascular, ECTES 2027) which publish
a start date but no end date and so need individual checks.

**France is markedly harder than Germany.** Four societies checked, one addable (SFAR 2026).
The obstacles are technical, not editorial: `sfar.org` returns 403 to WebFetch but loads in
the browser; the JFR site (France's biggest congress, ~18k attendees) is **"Under
Construction"**; CNGOF publishes no forward dates. Use the browser rather than WebFetch for
French society sites, and expect roughly a 1-in-4 hit rate.

Also note two French acronym traps: **SFR** is both Rhumatologie and Radiologie, and **SFD**
is both Dermatologie and Diabète. Confirm which society owns the domain before trusting a
result.

**RULE, now confirmed twice: an event's own page beats the society's multi-year table.**
- RÖKO 2027 — event page 5–7 May, planning table 25–27 May.
- BTS Winter Meeting 2026 — event page 25–27 Nov, "meeting dates and programmes" table
  26–28 Nov.
In both cases the event page was right. The corollary matters more: **do not harvest
out-years from a table that is wrong about the current year.** BTS lists Winter 2027
(24–26 Nov) and 2028, and Summer 2027 Newcastle, but all come from the table that just
failed, so none were added.

**The commonest tier-2 blocker is a missing CITY, not a missing date.** Societies announce
dates far earlier than venues, and the map needs a city for lat/lng. Live examples:

- **Chirurgendagen (Netherlands)** publishes Chirurgendagen and Najaarsdag dates **through
  2035** on one page (`congres.heelkunde.nl/informatie/toekomstige-congressen`) — 27–28 May
  2027, 26 Nov 2027, and so on — but names no venue, and the location page 404s. The 2026
  edition was at NBC Nieuwegein. Excellent re-check candidate: one page, a decade of dates.
- BCS 2027, DGN 2027, APA 2027 and ESCRS 2027 are all in the same state.

**Inferring a city from the official congress hotels is acceptable; guessing is not.**
Turkey's TKD congress page gives dates but no city. Its own accommodation page lists four
congress hotels — Titanic Deluxe, Selectum Luxury, Ducale Lara, Rixos Park Belek — all in
Antalya province, so the entry is filed as Antalya. Recorded here because it is an
inference, not a stated fact: the venue is in the Belek/Lara resort strip, roughly 40 km
from Antalya city centre, which is within this dataset's city-level precision but worth
knowing.

**Still to check.** France: SNFGE, SFORL, SFR (both), SFD (both), SFCTCV. UK: RCP, RCS, BTS,
RCOG, RCR, ASGBI, BSG's own annual meeting. Ireland: RCPI, and the RCSI Charter Meeting
(9 Feb 2027 appears in search but is not on the RCSI events page, and the 2026 edition ran
five days, so the end date is unknown). Belgium: surgery, gastro, paediatrics.
**Every European country has now had at least one pass** (Hungary completed 2026-10-05). (Netherlands, Switzerland, Sweden, Denmark,
Norway, Finland, Iceland, Portugal, Greece, Turkey and Israel have each had at least one pass.)

**Checked, nothing addable yet:** BCS 2027 (Manchester Central confirmed, no dates
published), BSG LIVE 2027 (not announced), BSR 2027 (not announced).

**Realistic rate.** Roughly one society per two web requests, and only about half have
published 2027 dates. A country the size of Germany is 12–15 societies, so a thorough pass
per country is a session's work, not a few minutes. This is an ongoing programme — take
one or two countries per scan rather than trying to finish it.

**Two cautions learned here.**
- **Prefer the individual congress page over a society's multi-year planning table.**
  RÖKO 2027 appears as 5–7 May on its own event page and as 25–27 May on the society's
  "Kongresstermine bis 2030" table, which is footnoted *"alle Termine sind unter Vorbehalt
  der Änderung"*. The event page won. Do not add out-years from those tables.
- Non-US congresses qualify on the **national equivalent** of Category 1 (German
  Fortbildungspunkte, French DPC, EACCME). Accreditation is rarely stated on a landing
  page for these, exactly as with US society flagships.

## Scan history

### 2026-10-13 (later) — the trauma deep pass: 12 → 20

Run to **measure** the gap the owner identified: he is a trauma surgeon forwarding conference
emails, and three of his forwards this month were meetings our searches could never have found.
The question was whether trauma is unusually under-covered or whether every specialty looks like
this. Trauma was the right test because he can sanity-check the answer.

**Result: 12 upcoming → 20. A 40% undercount in a specialty we had already swept twice.**

**Added 8**, and the first four are the indictment: **EAST — the Eastern Association for the Surgery
of Trauma — was entirely absent**, and its site publishes *four years* at once (40th, New Orleans,
12–15 Jan 2027, 19 AMA PRA Cat 1 via Cine-Med; then Disney Yacht & Beach Club 2028, Arizona Grand
Resort 2029, Disney again 2030). A flagship society, four destination venues, zero entries. Also
added **ECTES 2027** (26th European Congress, Zurich, 25–27 Apr — Europe's flagship, also absent),
**Pediatric Trauma Society** 12th (Fort Lauderdale, 2–5 Nov 2026) and 13th (Westin La Paloma,
Tucson, 3–6 Nov 2027), and **TAC 2027** (Fairmont Le Chateau Frontenac, Quebec City, 20–22 Apr).

**Why the earlier sweeps missed them.** Our discovery has been *society-name-driven*: think of a
society, find its site, read its calendar. The ~90 flagship acronyms in `update-prompt.md` are the
list I think from — and **EAST and ESTES are not on it**. Nothing in the process surfaces a society
whose name nobody wrote down. That is the real defect, not laziness in any individual sweep.

**Two access problems worth recording as technique:**
- **east.org returns HTTP 403 to plain fetching** but renders fine in the browser. A 403 from a
  society site means "use the browser", not "unreachable".
- **estes-congress.org serves the same shell for every path** (client-side routing), so subpages
  look identical to plain fetching. Its CME page is unreadable even in the browser — the congress
  was added on the established non-US precedent (EACCME/national equivalent, rarely stated on a
  landing page), the same basis as DGK, RÖKO and SECOT.
- A banner image settled the PTS dates: the program's day headings implied 2–6 Nov, the banner says
  **2–5 Nov**. When a meeting's dates are only in a graphic, read the graphic.

**Held back:** Chest Wall Injury Summit 2027 (Baltimore — real, dated, venued, but no accreditation
statement anywhere), Panamerican Congress 2027 (unpublished), Australasian Trauma Society (its
domain does not resolve at all). **Excluded outright:** Trauma Care UK's 29th Annual Conference —
attendance certificates and self-directed CPD only, no accrediting body; added to the
"Explicitly NOT CME" table.

**The implication for the other 45 specialties.** Trauma was *better* covered than average when this
started — it had been swept in the September surgical passes and again during the ACS COT sweep,
and the owner had been feeding it. It was still 40% short. The gap in specialties nobody is
forwarding email for is almost certainly larger. **The fix is not more sweeps of the same kind** —
it is adding society names we have never written down, and the practical routes to those are
pattern searches ("Nth annual <specialty> symposium"), professional-body calendars used as leads,
and readers telling us.

### 2026-10-13 — owner sent detroittrauma.org

Not held. **Added the 74th Annual Detroit Trauma Symposium** (5–6 Nov 2026, MGM Grand Detroit) —
three weeks out, and by its own account the longest continuously running trauma symposium in the US.

**The archive technique worked for the third time, and the pattern is now clear enough to state as
a rule.** Nothing on detroittrauma.org carries an accreditation statement: not the homepage, the
about page, the 2026 agenda PDF, the RegFox registration page, or the pricing image. The RegFox
page says attendees "claim CME" but never says who accredits it. The statement is in the **2019
(67th) brochure**, which is a proper multi-page PDF:

> "The Wayne State University School of Medicine is accredited by the Accreditation Council for
> Continuing Medical Education to provide continuing medical education for physicians. The Wayne
> State University School of Medicine designates this live activity for a maximum of **17.75 AMA
> PRA Category 1 Credit(s)™**."

Added on that basis. **No credit count is in the entry** — 2019 was two full days plus sunrise
sessions; 2026 is a full Thursday plus Friday morning, so 17.75 does not transfer and no 2026
figure is published anywhere.

**Rule: when a conference's web presence has no accreditation statement, look for an older
*brochure* rather than an older agenda.** Agendas are session lists and rarely carry it; brochures
have a dedicated CME Credit page. Both Detroit agendas (2024, 2026) were silent; the 2019 brochure
had it on page 5.

**Secondary observation worth watching.** Detroit Trauma's agenda PDF and the Advances in Trauma
agenda the owner sent on 2026-09-22 are hosted on the *same* Cvent account
(`1190D1E72B3847B3AB241880E7E41301`) — both meetings are run by KnowledgeConnex. Two for two on
omitting CME statements from the public site. If a third KnowledgeConnex-run meeting appears, go
straight to the back catalogue rather than reading the current site first.

### 2026-10-12 — weekly run, and a key-collision bug the host expansion exposed

Traffic's 08:20 launchd run died on a DNS failure (`ENOTFOUND api.cloudflare.com`, machine offline)
— same failure mode as the 1 Oct subscriber job. Re-ran by hand: **731 visits, +18%**, and
**referred up 52% to 485**. Report filed as `2026-10-13.md` because an evening re-run crosses UTC
midnight; the window (6–12 Oct) is correct.

**First diff with all 38 hosts: 698 live records (was 480), new 77, changed 5, gone 9.** Three of
those five "changes" and five of the nine "gone" were FALSE, from two distinct bugs:

**1. EID keys collide across tenants — fixed.** `datasetKey()` keyed CloudCME courses on the bare
EID. EIDs are per-tenant: **EID 21326 is a breast-cancer conference at UCSD and an adolescent-health
webinar at CHOP; EID 71193 is one event at WashU and another at UAMS.** The diff therefore claimed
our (correct) UCSD and WashU entries had changed dates. **Applying them would have overwritten two
good entries with another institution's dates.** Harmless at 15 hosts; actively dangerous at 38.
Key is now `cloudcme:<host>:<eid>` on both sides. `source-diff-ignore.json` re-keyed too — 17 of 30
migrated by matching EID+name against a live scrape, 13 left on legacy keys because those courses
are no longer listed anywhere and can never match again.

**2. A trailing slash broke MER keys — mine, from last week.** I "fixed" four MER URLs to their
redirect targets (`/conference/<id>/`) instead of the `//` form the other 201 use. Base64 may
legally contain `/`, so the greedy capture swallowed the trailing slash and produced a key matching
nothing — all four reported "gone" seven days after I added them. Regex is now anchored and
non-greedy; the four URLs normalised to the house form.

**Two genuine date changes, both verified and applied:** Cedars-Sinai Hand Symposium 5 Dec → **12
Dec 2026**, and the Cedars International Endoscopy Symposium start 27 → **28 Jan 2027**.

**Added 8 — MER's December 2027 batch**, the best destination block in months: Hotel del Coronado,
**the Four Seasons Resort Costa Rica at Peninsula Papagayo** (16 credits), **Aulani on Oahu's
leeward coast** (20 credits), The Venetian, Disney's Grand Californian, the New York Marriott
Marquis, **Disney's Grand Floridian over New Year** (20 credits), and Caesars Palace. Seven US
cities plus Costa Rica.

The remaining ~60 candidates are the local hospital symposia left over from the 6 Oct sweep, now
surfacing through the diff as intended — triage them in the normal weekly pass.

### 2026-10-06 — third form submission, and a correction to the subscriber read

Owner asked whether any conferences have been submitted. **Three submissions to date, all spam,
none added.** The newest (2 Oct, sent twice a minute apart) is **"GCPR 2027", Barcelona,
PM&R — `physicalmedicine.irisscientificgroup.com`**. `irisscientificgroup` added to
`BANNED_HOSTS` in validate.js.

**The correction.** Iris Scientific Group is the same outfit whose four department mailboxes
(`ortho@`, `neurology@`, `addiction@`, `physicalmedicine@irisscientificgroup.org`) subscribed to
the newsletter in September and never confirmed. That means the subscriber report's headline
signal — **"/specialty/physical-medicine-and-rehabilitation/ is the top-converting page, 5 of 17
signups"** — is wrong: **four of those five are Iris**, and the fifth is the genuine PM&R resident.
PM&R is not a high-converting page; it is one mill signing up four times from the same page.

Real picture of the list: **8 confirmed, of whom 4 are physicians, 1 a resident, 1 a hospice
staffer, 1 a publisher**, and signups are spread roughly one per hub page with **no page
converting more than once**. Double opt-in is what keeps the mill mailboxes out of the send.

**Rule:** before reading any pattern out of the subscriber report, check whether a single domain
accounts for it. Aggregate counts hide the fact that one actor can supply a whole "trend".

### 2026-10-06 (later) — swept 22 unknown CloudCME hosts; Mammoth 2027 found by the owner

**The sweep.** Probed ~180 candidate `<institution>.cloud-cme.com` slugs; **22 live instances we
had never held a single entry from**: cchmc, chop, jefferson, musc, nationwidechildrens, osu,
umaryland, uva, vcu, cuanschutz, intermountain, sharp, uarizona, ucdavis, uw, avera, miami, slu,
ttuhsc, uams, mskcc, sentara. Scraped all 22 through the diff's own filters: **104 qualifying
candidates**. Watch list goes **16 → 33 hosts**; each seeded host now enters the weekly rotation
automatically.

**Added 29 from the sweep**, chosen for travel value rather than volume — the rest are local
one-day hospital symposia the weekly diff will now surface for normal triage. Highlights:
**three new ski-CME meetings** (Jefferson Winter CME at the Viceroy Snowmass, Jefferson Anesthesia
at Huntley Lodge Big Sky, and **MOGULS — Mountain Outdoor GU Lecture Series at Snowbird**),
CHOP's Cardiology 2027 at Disney's Yacht & Beach Club, Sharp's **Aloha! Conference at the Grand
Hyatt Kauai**, two Grand Hyatt Indian Wells meetings, four MUSC conferences at historic Charleston
hotels, and a Spanish-language diabetes intensive in Aventura.

**Two filter bugs the sweep exposed, both now fixed in `diff-sources.js`:**
- The online filter missed **hyphenated** forms — "On-Line" and "Live-Streamed" both passed as
  in-person. Regex is now `\bon-?line\b` and `live[- ]?stream`.
- The junk filter's "simulation training" missed "Simulation **Facilitator** Course" (five
  Intermountain instances). Also added: career-development classes, Reiki training,
  self-compassion training, a medicolegal death-investigator course, and a cardiac-centre reunion.

**Mammoth 2027 — the owner found it, and the reason the scrape missed it matters.** The 45th was
on UCI's CloudCME portal; the **46th (8–11 Mar 2027, The Village Lodge, Mammoth Lakes) is hosted on
eventcreate.com instead**. A conference can change registration platform between years, so a
provider's catalogue being current does not mean its own conferences are all in it. Added on the
prior edition's accreditation (the 45th listed 16 AMA PRA Cat 1 on UCI's portal); the 2027 page's
own credit line is stale copy that still says "45th Annual" and names no designating body — noted
here so the entry's basis is on record. The page also contradicts itself: headline dates are March
2027, the session blocks below still say March 2026. Headline dates used.

### 2026-10-06 — owner sent a UCI CloudCME link, exposing a blind spot

Owner sent a course at `uci.cloud-cme.com`. We did not have it — **and could never have found it**,
which is the important part.

**Structural finding: `diff-sources.js` only watches hosts already present in the dataset.**
`cloudcmeHosts()` derives its list by regexing `cloud-cme.com` hostnames out of `conferences.js`.
A CloudCME provider we hold zero entries from is therefore invisible to the weekly diff forever —
it is a closed loop. UCI was one of those. The weekly "new 0" report has always meant "nothing new
on the 15 hosts we already knew about", never "nothing new in CloudCME".

Adding the first UCI entry fixes it for UCI specifically — the host list is now 16 and UCI joins
automatically from next Monday. But the general gap remains: **there is no process that discovers a
new CloudCME provider.** Worth a one-off sweep of likely academic hosts (`<institution>.cloud-cme.com`)
to seed the list; logged under the next-steps queue rather than done today.

**The course itself had already run:** 45th Annual Mammoth Mountain Emergency Medicine Conference,
9–12 Mar 2026, The Village Lodge, Mammoth Lakes, 16 AMA PRA Cat 1. The 46th is not posted; it is in
the not-yet-announced table with a December re-check, because **ski CME at Mammoth is squarely the
kind of entry this site exists for**.

**Added 5 from the rest of the UCI catalogue** (7 live records, all Category 1): Comprehensive Stroke
Symposium (10 Oct), 18th Orange County Cardiovascular Disease Prevention (23–24 Oct), HARMONICS 2026 —
an international music, medicine and science conference (28–29 Oct), HoLEP Masterclass 2027 (Orange,
18–20 Feb), Gavin Herbert Eye Institute 20th Colloquium (19 Feb 2027). **Irvine and Orange are new city
hubs.** Skipped the Women's Health Summit (2.25 credits, below the 4-credit floor) and the Advanced
International Men's Health Course (online).

### 2026-10-05 (later) — owner asked about ASSH and sent the ASH meetings page
**ASSH: we had it.** The 81st Annual Meeting ran in Boston 17–19 Sep 2026 and is in the dataset —
it had simply dropped off the map's upcoming view by the time he looked. Worth remembering that
"did we miss it?" sometimes means "it already happened". **2027/2028 could not be added**: assh.org's
annual-meeting section is a JavaScript app that serves an error and 141 characters of text, so the
future-meetings page is unreadable. Logged for re-check.

**ASH: the annual meeting was held, the Highlights series was not.** Added the **four North American
editions** (Chicago 15–16 Jan, New York and Seattle both 22–23 Jan, Washington DC 29–30 Jan 2027).
**Did not add Bangkok, Istanbul/Athens or Santiago** — each page says in terms that the activity does
**not** provide CME credit, only contact hours and a certificate. New scan-log section "Explicitly NOT
CME" records them so nobody re-verifies three attractive destination meetings a second time.

**Rule learned:** one society can run a single branded series whose domestic legs are ACCME-accredited
and whose international legs deliberately are not. Verify the individual leg, never the series.

### 2026-10-05 — weekly run
**Diff:** 480 live | changed 0 | gone 3 | new 9. **Added 8:** Mount Sinai Healthspan Conference
(longevity — a thin specialty), U of Utah menopause medicine, WashU thyroidology 2027, Stanford
Adolescent Health 2027, and four MER destination courses for 2027 (Caesars Palace, Paris Las Vegas,
Fairmont Princess Scottsdale, Disney's Yacht & Beach Club).

**Technique: MER puts credit hours in the listing line, not an accreditation block.** The course page
has no "designates … AMA PRA Category 1" sentence anywhere; the number appears as
`<course name> - 12 Credit Hours` next to the venue. A naive grep for the designation sentence returns
nothing and the course looks unverifiable. Grep for `(\d+) Credit Hours` on mer.org instead.

**Declined 1:** U of Utah's Cancer Pain Summit — 17.5 credits over four days, obviously real, but the
listing gives **no city** (bare ", UT") for the second week running. Same defect as CRMC. Both are in
the ignore list with re-check notes. If a third Utah course shows the same blank venue it is a portal
defect worth writing to them about, not a per-course omission.

**Rotation: Hungary**, the last unswept European country. **Added 8** from the two national societies'
own calendars (mkardio.hu, mst.hu): Kardiológiai Horizont and the surgical-oncology section congress
(both Visegrád), interventional cardiology (Pécs), **cardiac surgery at Hotel Azúr on Lake Balaton**,
Budapest Cardiology Days, the 52nd Internal Medicine Grand Assembly, experimental surgery (Budapest),
and Onco-Cardiology Days 2027 (Kecskemét). Hungary goes **1 → 9**; Budapest and Visegrád are new city
hubs. **Europe is now fully swept at least once.**

Caveat recorded: the Hungarian entries point at the societies' **events-calendar pages**, not per-event
URLs, because neither society publishes one — hence 5 new "same url + year" validator warnings. This is
the same deep-link gap as the two UCSF entries. Accepted here because the calendar *is* the society's own
authoritative page; third-party agency sites (sonarmed.hu, ekho94.hu) host per-event pages but are not
the organiser.

Subscriber report: the 1 Oct launchd run died on a DNS failure (machine offline); re-ran by hand —
**17 total / 8 active**, up 3. Traffic: 617 visits, first week-over-week fall (820 → 617).

### 2026-09-30 — owner sent a conference link
Owner sent the Children's National ECMO meeting page. **Added the 43rd Annual Children's National
Symposium: ECMO and the Advanced Therapies** (Keystone Conference Center, Colorado, 21–24 Feb 2027).

**Technique: the page the owner sends may be the wrong year.** That page advertises the *42nd*
(Feb 2026, already past) and has not been updated. The live 2027 edition was behind the page's
`ecmomeeting.com` link, which 301s to a Cvent event site carrying the real dates and venue. When a
hospital CME page looks stale, follow its outbound meeting link before concluding nothing is announced.

**Credit call, recorded for consistency.** No AMA PRA designation appears on the Children's National
page, the Cvent site, its sub-pages, or the hospital's conferences index. Added anyway on the same
basis as UCSF's SF Orthopaedic Trauma course: the *accreditation mechanism* is stated — "jointly-
sponsored by the Children's National Hospital Division of Neonatology and the **George Washington
University School of Medicine and Health Sciences**" — and joint providership with an ACCME-accredited
medical school is a physician-CME statement even without a credit count. Supporting: it sits in the
hospital's Continuing Education section, the stated audience is neonatologists, paediatric and adult
intensivists and surgeons, it is 43 years old, and its proceedings are published in ASAIO Journal.
**The line to hold:** an accreditation mechanism naming an accredited provider counts; "CME available",
"credit information TBD", or silence does not (cf. RMTS and the Southeastern Fracture Symposium, both
still held back).

Side effect worth noting: **Keystone now has three meetings in a five-week window** — Topics in
Emergency Medicine (8–12 Feb), this ECMO symposium (21–24 Feb), Wilderness Medical Society winter
(7–10 Mar 2027). That is a conference-stacking story for the newsletter, and `/city/keystone/` already
drew traffic in the 28 Sep report.

### 2026-09-28 — weekly run
**Diff:** 496 live | changed 1 | gone 3 | new 8. **Second real date change caught:** MER's
Agios Nikolaos course (Crete) actually starts **27 Sep, not 28** — confirmed on mer.org, corrected.
It began the day before we said, so anyone flying in on our date would have missed the opening.
**Added 5 from the diff:** Cedars-Sinai International Endoscopy Symposium 2027 (LA, 4 days, 24.5
credits), Amyloidosis 2027 (WashU, St Louis), Penn Neuromuscular Symposium 2027, Yale COPD
Symposium 2027, Michigan Medicine GU Malignancies 2026. **Declined 3:** a presentation-skills
course; the MOQC gynae-oncology collaborative (a quality-consortium business meeting, administrator-
weighted); and U of Utah's CRMC — 7.5 credits and real, but the listing carries **no city at all**
(venue field is a bare ", UT"), so it is in the ignore list with a re-check note rather than guessed.

**Rotation: Poland and Czechia**, the last two European countries never swept. **Added 3:** 35th
Czech Society of Cardiology congress (Výstaviště Brno, 8–11 May 2027), Czech Cardiovascular Research
and Innovation Days (Hotel Diplomat Prague, 22–24 Nov 2026), and the 73rd Congress of the Polish
Society of Surgeons (Warsaw, 20–23 Oct 2027, confirmed on tchp.pl not the Termedia booking page).
**Czechia is a new country hub — 77 countries.** Only Hungary is now unswept in Europe.

Ran the new **URL+startDate duplicate sweep** for the first time: 2 pairs, both legitimate — different
conferences sharing a provider's generic listing URL (UCSF, eventleaf). No Manila-class duplicates left.
It did expose 2 entries pointing at a listing page instead of a deep link (UCSF `upcoming-ce-courses`).

### 2026-09-22 (later still) — swept the owner's Gmail for conference invites
Owner asked for a mailbox sweep (he is on the TQIP list from attending in Denver). 120 days of mail,
~200 threads. Most society mail is newsletters, not invitations — the signal is thin. **Added 1:**
**NCS 24th Annual Meeting 2026** (Neurocritical Care Society, Seattle Convention Center, 20–23 Oct).
Credit confirmed via the society's own hosted accreditation PDF for the 23rd meeting: Cine-Med,
jointly accredited, **24.5 AMA PRA Category 1 Credits** — the archive technique again.

**Also fixed a real duplicate the validator could not see:** the Philippine College of Surgeons 82nd
Annual Clinical Congress was in twice — same dates, same coordinates, same organiser and URL — under
"Manila" and "Mandaluyong City". The city+startDate+specialty key is defeated by a city-name split,
exactly the trap recorded in the data conventions. Kept Manila. **Worth a periodic sweep for entries
sharing a URL + start date under different city names.**

What the mailbox actually contains: ACS Clinical Congress promotion (held), JACS and ACS Bulletin
newsletters, NCS webinar/masterclass mail (virtual, excluded), and vendor invitations from Intuitive
and Stryker to industry events at other meetings. **A mailbox sweep is low-yield** — the societies a
physician already belongs to are the ones we cover best. Not worth repeating more than a couple of
times a year.

### 2026-09-22 (later) — ACS Committee on Trauma regions, all 17
Swept every COT region after Region 7 turned out to be missing. **Added 3:** ACS **TQIP Annual
Conference 2026** (13–15 Nov, Anaheim Convention Center, **37.5 AMA PRA Cat 1**, verified on
facs.org's own CME page) — a major national trauma conference we simply did not have; **NYC
Trauma/EM Symposium 2027** (12 May, Jacobi, Bronx); **Annual International San Francisco
Orthopaedic Trauma Conference 2027** (15–17 Apr, InterContinental, UCSF).

**The main finding is negative and worth recording so nobody re-runs this sweep:** only Region 7
runs a big public annual meeting of its own. The other 16 regions are governance bodies — chiefs,
state chairs, a resident paper competition feeding the national COT meeting — and the regional
trauma education is delivered by *institutions* instead (MCW, OHSU, Denver Health, Jacobi,
UChicago). So the productive query is "<region> trauma symposium", not "Region N Committee on
Trauma meeting". Regions 11–17 (Canada, military, Latin America, Norway, Australia, Egypt) have
no public annual meeting at all.

**Trap avoided: "ACS Regional Meetings" are the American Chemical Society.** A search for ACS COT
regional meetings returns MWRM / SERMACS / SWRM / NERM / NORM in Lubbock, Terre Haute, Corvallis
etc. — eight chemistry meetings on a cvent portal that reads exactly like a surgical one. Checked
the portal and it says "ACS Meeting Planning Partner" for the American Chemical Society. **Any
"ACS" hit must be confirmed as College of Surgeons before use.**

Five real meetings held back for a missing or TBD credit statement — see the table above; the
Snowmass one (RMTS, 69th annual, ski destination) is the one worth chasing.

### 2026-09-22 — owner sent a conference PDF
Owner pasted a Cvent-hosted agenda PDF and asked whether we had it. We did not, and neither
the meeting nor Overland Park appeared anywhere. **Added the 48th Annual Advances in Trauma
Meeting** (ACS Committee on Trauma Region 7, Marriott Kansas City Overland Park, 9–11 Dec 2026).

Two things worth reusing:
- **An agenda PDF is a usable lead, not a source.** The PDF gave name, dates and venue; the
  meeting's own site (`aitkc.com`) confirmed them. Follow the PDF back to the organiser.
- **When the current year's page omits the accreditation statement, check the archive.** aitkc.com
  has no /cme page and the Cvent registration page only mentions an evaluation deadline for
  claiming credits. The **2023 programme PDF** in the site's own Past Meetings archive carries the
  full statement: ACS is ACCME-accredited and "designates this live activity for a maximum of
  14.75 AMA PRA Category 1 Credits". A recurring meeting's back catalogue answers the credit
  question when the current brochure has not been posted yet — better than holding it back.
- Corroborating signal: the 2026 agenda marks the sponsored workshop "(NO CME)" and the sponsored
  lunch "(NOT FOR CME)". A programme that bothers to flag its non-certified sessions is certified.

Regional ACS COT meetings are a **gap worth a dedicated pass** — Region 7 was absent entirely and
there are 17 regions, each running an annual meeting.

### 2026-09-18 (later) — first form submissions, both spam
Two Formspree submissions arrived 16 and 17 Sep, the first the site has received. Both are
**Longdom Conferences** mill events submitted by `scimed@memeetings.com`: a "World Summit on
Surgery and Pain Medicine" (city field *Chiba*, description *Tokyo*) and a natural-products
conference in Dubai. Neither added. `BANNED_HOSTS` in `validate.js` widened to cover longdom,
omicsonline, memeetings and the other OMICS-family imprints so nothing from them can validate.
Note for the growth picture: zero physician submissions so far; the form's first users were
marketers, which is the normal fate of any open form on a site that ranks for "medical
conference".

### 2026-09-18 — weekly run (Friday; Monday was a work day)
**Diff:** 527 live | changed 0 | gone 4 | new 2. All four "gone" still have live pages —
two are past (17–18 Sep), two are the same registration-closed pair as last week. Added the
**17th Annual Symposium on Neurovascular Disease 2027** (Cedars-Sinai, Hotel Casa Del Mar,
Santa Monica, 23 Jan, 7.5 Cat 1); declined UMich "Exposure Therapy Training" (School of
Social Work). First diff run since the launchd python fix — clean, 0 errors.

**Rotation: the Nordic pass flagged on 09-14.** Federation "future congresses" pages plus
the four national surgical weeks. **Added 9:** NOF/DOS 2026 Copenhagen (11–13 Nov),
Operatiiviset Päivät 2026 Helsinki (25–27 Nov), Lääkäripäivät 2027 Helsinki (27–28 Jan),
NCCN 2027 Uppsala (14–16 Apr), NOK 2027 Turku (26–28 May), NUF 2027 Copenhagen (9–12 Jun,
Scandic), NFOG 2027 Tampere (24–27 Aug), NSN 2027 Stockholm (29 Sep–1 Oct, Karolinska),
NCDV 2028 Oslo (25–28 Apr, from the NDA's own news page). **Finland goes 0 → 4** and gets
a country hub; Helsinki and Oslo become city hubs.

Two duplicates caught by the validator, not by me: **Høstmøtet 2026 and DKS Årsmøde 2026
were already held** from an unlogged pass — the country table's "not begun" was wrong for
Norway and Denmark. Rule reinforced: grep the URL host *and* a name keyword before writing
an entry, not just the country. Both duplicates removed before commit.

Not found: SATS 2027, NOF 2028 city, and no Nordic-level congress at all for gastro,
cardiology, psychiatry, paediatrics or geriatrics (logged so the group is not re-searched).
Yield: 9 from ~12 society fetches — the best tier-2 rate so far, because the Nordic
federations publish one page per congress and rotate predictably.

### 2026-09-14 (later) — Iceland and Greenland, on request
Owner asked "anything in Greenland or Iceland?" — dataset had zero for both and neither
had ever been searched. **Added 6, all Reykjavik, all on the organiser's own page:**
SCR 2027 (41st Scandinavian Congress of Rheumatology, Harpa, 25–28 Aug), NSSC 2027
(24th Nordic Stroke Society Congress, Hilton, 15–17 Sep), NWAS Current Anesthesia Practice
(Iceland Parliament Hotel, 23–27 Aug 2027, 20 AMA PRA Cat 1), two Continuing Education Inc.
cruises (Cardiology/Critical Care round-trip Reykjavik 7–14 Aug 2027; Internal Medicine
Reykjavik→Rotterdam 18–25 Jul 2027; 14 credits each — cruise precedent is the Honolulu
entry, city = departure port), and **NCGP 2028** (25th Nordic Congress of General Practice,
14–16 Jun 2028, from NFGP's own next-congress page). Iceland is now a country hub and
Reykjavik a city hub; with 6 entries it entered the top-60 city chip strip, bumping Copenhagen.

Two things learned:
- **The Nordic rotation is a vein we have not tapped.** The dataset held exactly one
  "Nordic" entry before today. NOF (orthopaedics), SSAI (anaesthesia), NFGP, Nordic Stroke,
  SCR, NUF (urology), NFOG (gynaecology), Nordic ENT and others rotate among DK/NO/SE/FI/IS
  on 2–3-year cycles and publish the rotation years ahead. Each society's "future congresses"
  page is one fetch for several countries at once. Worth a dedicated pass — Denmark, Norway,
  Sweden, Finland are all still "not begun" in the country table.
- **Greenland has one physician meeting.** NUNAMED, triennial, Nuuk, last 3–5 Oct 2025.
  Every other "conference in Nuuk" hit is a predatory aggregator listing. ICCH (circumpolar
  health) is real but its 2027 congress is Anchorage, 6–8 Jun — worth adding on the next
  US pass; not held.

Skipped: NWAS's own listing page for its 2027 Keystone course is still a listing URL
(no deep link) — the 2027 Reykjavik entry uses the course's `/conference/view/` deep link,
and the Keystone one should be upgraded the same way. NWAS runs dozens of destination
courses on that pattern and is a Tier 3 provider we hold **one** entry from.

### 2026-09-14 — weekly run
**Source diff caught its first real date change.** San Diego Genitourinary Annual Course
in Oncology (GUACO) 2026 moved from 26 Sep to **17 Oct** — a key-matched EID on Scripps'
own page, verified there, corrected. This is the tool doing exactly what it was built for;
the entry would otherwise have sat a month wrong.

Diff also surfaced 3 new candidates: added the Pennsylvania Chapter of ASMBS 2026 (King of
Prussia — bariatric is thin) and the BCVI Cardiovascular Symposium 2026 (Huntley);
declined a VUMC "Maintaining Professional Boundaries" remedial programme. Three delisted
entries all still have live pages — registration closed, not cancelled.

Rotation: Greece and Portugal, two destination countries not yet started. **Added 2:**
HCS International Cardiology Congress 2026 (Grand Hyatt Athens, 13–15 Nov) and
**CPC 2027 (Vilamoura, Algarve, 18–21 Mar)**. Both confirmed on the society's own page.

Traffic: 431 visits this week, +70%. Hub count fell 284 → 276 as September events expired
and some cities dropped below `MIN_CITY` — expected pruning, not a defect.

### 2026-09-08 (ninth pass) — Switzerland, Sweden, Israel, UK colleges
**Added 5:** SGAIM Herbstkongress 2026 Bern, SGAIM Frühjahrskongress 2027 Basel, SGAIM
Herbstkongress 2027 **Montreux**, BTS Winter Meeting 2026 London, RCOG World Congress 2027
**Kuala Lumpur**. Switzerland 6 → 9.

SGAIM was the best single source of the whole tier-2 effort: one events page giving three
congresses with dates, cities *and* credit hours (16/24/16 AIM credits). Montreux on Lake
Geneva is a genuine destination entry.

Note RCOG's world congress counts toward **Malaysia**, not the UK — a UK college's meeting
held abroad. Worth watching for elsewhere; the organiser's country is not the venue's.

Sweden: Kirurgveckan 2026 (17–21 Aug, Malmö) had already passed; 2027 unannounced.
Israel: nothing findable — society sites are Hebrew-language and poorly indexed in English,
so it needs a different approach (perhaps via international societies' Israeli chapters).

### 2026-09-08 (eighth pass) — Netherlands, Turkey
**Added 1:** 42. Ulusal Kardiyoloji Kongresi 2026, Antalya — **Turkey 0 → 1**, taking the
map to 69 countries.

The Netherlands produced nothing addable despite good sources, and the reason generalises:
the NVvH publishes congress dates to 2035 but no venues. See the "missing CITY" note above.

### 2026-09-08 (seventh pass) — France, Belgium, Ireland
**Added 4:** Congrès SFAR 2026 Paris, BSC Congress 2027 Brussels, ISU Annual Meeting 2026
Killarney, Millin Meeting 2026 Dublin. **Belgium 0 → 1 and Ireland 0 → 2** — the country
count rose from 66 to 68.

France returned only one find from four societies; see the Tier 2 notes for why (403s, a
congress site under construction, no forward dates published). Germany remains the outlier
for yield, not the norm.

Technique that worked twice here: when a society's deep link 404s, **load its `/event` or
`/events` index in the browser** — bscardio.be's congress URL was dead but the events index
carried the 2027 dates and city, and RCSI's events page produced two datable meetings.

### 2026-09-08 (sixth pass) — Germany finished (major societies)
**Added 6:** 144. Deutscher Chirurgie Kongress 2027 Munich, DGN Kongress 2026 Berlin,
DGAI Jahreskongress 2026 Kassel, DOG 2027 Berlin, 66. DGGG-Kongress 2026 Munich,
DDG-Tagung 2027 Berlin. **Germany 11 → 24 across the two German passes.**

Two things that made this efficient:
- A society's **umbrella events page** can carry its member societies too. The DGCH
  calendar listed the vascular, knee, intensive-care (DIVI) and ECTES congresses alongside
  its own — one fetch, many leads. Those were not added because the page gives only a start
  date; they need individual checks.
- When a German page 404s on the URL search returns, try the society's own **calendar
  overview** and follow its links. `derma.de`'s deep link was dead but the calendar reached
  a detail page carrying venue *and* an explicit `CME-Zertifikat` flag.

Checked, nothing addable: DGN 2027 (Berlin known, no dates), DGAI 2027 (dates known, no
venue), DCK 2026 (already past-dated for our window).

### 2026-09-08 (fifth pass) — tier 2 continued: UK + DGHO
**Added 4:** BOA Annual Congress 2027 Liverpool, 107th BAD Annual Meeting 2027 Liverpool,
DGHO Jahrestagung 2026 Vienna and 2027 Leipzig (one entry each — these are joint
German/Austrian/Swiss congresses, so the joint-congress rule applies).
UK 8 → 10, Germany 17 → 18, Austria 5 → 6.

Useful pattern: a society's **"future congresses"** page beats its current-year page.
BOA's future page gave 2027 Liverpool while listing 2026 as "TBC" — stale for the near
year but correct for the far one, the opposite of what you would guess.

Yield note: three UK societies checked (BCS, BSG, BSR) had nothing addable — venue but no
dates, or no announcement. Expect roughly half of tier-2 societies to come back empty.

### 2026-09-08 (fourth pass) — TIER 2 begins: German and French national societies
First tier-2 pass, chosen by country rather than specialty. **Added 7:** DGK Jahrestagung
2027 Mannheim, Deutscher Echokardiographie-Kongress 2027 Leipzig, DGK Herztage 2026
Hamburg, DGK Kardiale Bildgebung 2026 Cologne, DGPPN Kongress 2026 Hamburg, 108. Deutscher
Röntgenkongress 2027 Leipzig, JESFC 2027 Paris. Germany 11 → 17. New hubs for **Hamburg**
and **Leipzig** — each crossed `MIN_CITY = 2`. Mannheim and Cologne did NOT get hubs: one
upcoming conference each, so they stay below the threshold until a second lands. A single
national congress in a new city adds a pin but no page.
See the Tier 2 section above for the method and the remaining society lists.

### 2026-09-08 (third pass) — remaining flagship gaps + a systematic city-name audit
Swept the flagship societies still lacking a 2027+ entry. **Added 5:** EASD 2027 Budapest,
EADV Symposium 2027 Dresden, SITC 2026 Phoenix (SITC had no entry at all), IASP 2026
World Congress Bangkok, ESICM LIVES 2027 Copenhagen.

**City-name audit.** After hitting a third city split (Seattle, then Washington DC, then
Snowmass), clustered every city by country and coordinate proximity. Most near-neighbours
are genuinely distinct towns (San Diego/La Jolla, Vail/Beaver Creek) and were left alone.
Thirteen were true splits — twelve of the form `X` vs `X, Region` (Wailea/Kapalua/Lahaina/
Ko Olina/Waikoloa/Big Sky/Napa/Sonoma/Mackinac Island/Honolulu/Park City) plus `Montréal`
vs `Montreal` — and were merged onto the dominant spelling and coordinates.

**One merge had to be reverted:** `Lexington, Kentucky` is NOT a variant of `Lexington` —
the bare entry is Lexington, *Massachusetts*, and the naive base-name rule moved an AAES
meeting 1,200 km. Two real cities can share a name, so a comma suffix is sometimes correct
disambiguation rather than a split. Any future automated merge must compare coordinates,
not just names.

The merges immediately exposed **three duplicates the splits had been hiding** from
validate.js's city+startDate+specialty key: FIGO 2027 (Montréal/Montreal), Mayo Interactive
Surgery Symposium 2027 (two ce.mayo.edu URLs), and IASP 2026 — the last one mine, added
minutes earlier because I had checked "no 2027+ entry" without checking whether that 2026
event already existed. Check the specific event, not just the year band.

### 2026-09-08 (second pass) — large medical specialties, flagship meetings
Per the priority order in [coverage-plan.md](coverage-plan.md), targeted the *flagship*
annual meetings rather than the thinnest specialties. Checked 50 flagship acronyms for a
2027+ entry; 17 had none. **Added 7:** ESMO 2027 Barcelona, ADA 2027 Washington DC,
ACR Winter Rheumatology Symposium 2027 Snowmass, AAO 2027/2028/2029, ERS 2027 Milan.

Also **removed a duplicate**: "Winter Clinics for Cranial & Spinal Surgery 2027" and
"Mayfield Winter Clinics…" were one event (same URL, dates and venue) split across two
spellings of the city — "Snowmass Village" vs "Snowmass Village, Colorado". The city split
hid it from the validator's city+date+specialty key, and because `MIN_CITY = 2` in
build-hubs.js, it also left Snowmass with 1+1 entries and therefore no hub page at all.
Merging plus the new ACR symposium created `/city/snowmass-village/` — a prime ski hub
that had been missing. Worth grepping for other city-name variants.

Still missing after this pass: ACG, UEG, EASD, ACR Convergence, IDWeek, SITC, APA, IASP,
ESICM, AAFP, EADV, ESCRS — see the not-yet-announced table.

### 2026-09-08 — thinnest surgical subspecialties
Targets: Pediatric Surgery (1 entry for 2027+), Radiation Oncology (1), Surgical
Oncology (1), Colorectal (2), HPB/Transplant (2), Hospital Medicine (2).
**Added 7.** ASTRO 2027 Chicago; AHPBA 2027 Miami Beach, IHPBA World Congress 2028
Vancouver, AHPBA 2029 Miami Beach; SSO 2028 Tampa, SSO 2029 Boston; APSA 2028 Washington DC.
Note: ASTRO's host city was NOT on its future-meetings page but WAS on the 2027 exhibitor
micro-site (`/micro-sites/2027/am-exhibitors/general-information`) — worth checking exhibitor
pages when a society publishes dates without a venue.

### 2026-09-04 — thin surgical + selected medical
Targets: Cardiothoracic (1 for 2027+), Vascular (1), Plastics (3), Allergy (2), PM&R (3),
Palliative, Geriatrics. **Added 22.** Cardiothoracic 2027+ went 1 → 10, vascular 1 → 4.
Caught that ESCP's 2027 slot is the Tripartite meeting already held as ASCRS 2027 —
one event, not two. AAPM&R 2026, AAHPM 2027 and AGS 2027 were already present.

### Before 2026-09-04
Unlogged. Earlier passes covered MER's catalogue (170 courses), the CloudCME academic
providers (see `scripts/update-prompt.md` §3d) and assorted ad-hoc society sweeps, but
no record was kept of which specialties were searched when.

## 13 Oct 2026 — per-specialty discovery pass (45 specialties)

Prompted by the trauma pass (12 → 20 upcoming) showing that discovery is
society-name-driven, so any society absent from the ~90-acronym flagship list
in `scripts/update-prompt.md` is invisible to us no matter how many times we
re-scan. One search per specialty, each told what we already hold and asked for
societies *not* on the obvious list.

**Result: 1,286 → 1,614 conferences (+328).** 33 of 45 specialties done.

### Still to run (12 specialties — session rate limit hit mid-wave)
General Surgery · Anesthesiology · Neurology · Pulmonology · Medical Oncology ·
Pediatrics · Radiology · Internal Medicine · Hematology · Obstetrics &
Gynecology · Sports Medicine · Sports & Wilderness Medicine

Partial findings glimpsed before those agents died (worth re-running, not
recorded as data): ECIM 2027 for Internal Medicine; AMSSM for Sports Medicine;
BExMed for wilderness; MDS and WSO congress sites for Neurology.

### Reports received but NOT yet entered
Psychiatry (~20 finds: APA, RCPsych, ACLP, AAGP, SOBP, SIRS, NEI, Psych
Congress, AAAP, ANPA, AADPRT) · Dermatology (~18: SID, ASLMS, ACMS, SPD, SOCS,
WDS, ESPD, IPC, SIDeMaST, SFD, SBD) · Emergency Medicine (~16: NAEMSP, AAEM,
RCEM, SAEM, DGINA, IAEM, NACCT, WMS) · Endocrinology (~16: ATTD, ISPAD, ESA,
DGE, ISCD, Diabetes UK, ESPE, Pituitary Society, ADS, ETA, PES) ·
Infectious Disease (~19: BHIVA, BSAC, ISID, ASTMH, ASID, FIS, SHEA, ISTM,
ICPIC, EACS, WSPID) · Critical Care (~15: ICS UK, ISCCM, ELSO chapters,
EuroELSO, IFAD, PCICS, SRLF, DIVI, SSAI, TUYUD, CCSSA)

### Flagged for follow-up
- **The VEINS 2027** — real meeting, dropped. Only URL available is the VIVA
  Foundation listing page it shares with VIVA 2027, which validate.js reads as
  one event twice. Needs a deep link.
- Two IAP entries (Thailand 64th, Singapore Breast Pathology) share the generic
  `iapcentral.org/events/` URL. Same weakness as the two UCSF listing-page
  entries already flagged.
- Blocked hosts worth a manual look: ascp.org, rcpa.edu.au, cap-acp.org,
  ahns.info, triological.org, eans.org, cxsymposium.com, hrsonline.org,
  hfsa.org, scct.org, corneasociety.org, aofas.org, esska.org, posna.org,
  iasociety.org, bts.org.uk, endocrinology.org, asbmr.org, adaa.org, aapl.org,
  asam.org, acoem.org, ifem.cc, aams.org — all returned 403/5xx to the fetcher
  but render in a browser.
- Dead/hijacked society domains found: cspcp.ca, bsrm.org.uk (now redirects to
  an unrelated site), iagg.info, esprm.net, pacificassociationofpediatricsurgeons.org,
  ossanz.com.au, wfsos.org, iasoindia.org, alatro.org, sccs-sa.org (redirects to
  a gambling domain), anzics.org, issp.co.in, icaai.in, apaaaci.org.

### Pass completed, 13 Oct 2026 — all 45 specialties done

**1,286 → 1,886 conferences (+600). 77 → 84 countries. 269 → 344 hub pages.**

New countries added by the pass: Serbia, Sri Lanka, Georgia, Saint Lucia,
Kyrgyzstan, Bangladesh, Uruguay, Panama, Costa Rica, Bahrain.

Biggest gaps found (upcoming count before → after):
Radiology 37→76 · Ophthalmology 25→45 · Neurology 29→47 · Orthopedic 28→46 ·
General Surgery 36→47 · Anesthesiology 23→43 · Gastroenterology 16→40 ·
Pediatrics 32→41 · Medical Oncology 30→38 · Psychiatry 17→37 · Dermatology
20→36 · Pulmonology 24→35 · Endocrinology 21→35 · ID 17→34 · Nephrology
16→31 · Endocrine/ENT 10→31 · Critical Care 14→29 · Neurosurgery 10→28 ·
Cardiothoracic 12→28 · Family Medicine 13→28 · Urology 15→27 · Vascular
8→24 · Lifestyle 9→24 · Plastic 10→25 · Rheumatology 14→25 · Surgical Onc
7→23 · Colorectal 2→9 · Pediatric Surgery 2→8 · Radiation Onc 3→13 ·
Bariatric 5→14 · Pain 6→14 · PM&R 7→15 · Geriatrics 4→12 · Pathology 4→12 ·
Hospital Medicine 6→8 · Palliative 4→7 · Sports Medicine 14→22 ·
Sports & Wilderness 14→26 · Hematology 22→34 · Internal Medicine 179→194 ·
Cardiology 74→83 · Allergy 8→15 · HPB/Transplant 9→21 · Trauma 20 (done
earlier)

**The lesson, confirmed at scale.** Discovery was society-name-driven, so
anything absent from the ~90-acronym flagship list in update-prompt.md was
invisible regardless of how often we rescanned. The worst misses were not
obscure: AAO-HNSF, NASS, EAU, ESCRS, SIU, AABB, ASRM, APA, ACR, ARRS,
SNMMI, CIRSE and the American Headache Society were all absent. CIRSE's
ESIR course programme alone yielded 18 entries across nine countries.
Subspecialty societies and course programmes, not national societies, are
where the volume sits.

**Durable follow-ups**
- Two entries dropped for sharing a listing URL with a sibling meeting and
  so reading as one event twice: The VEINS 2027 (shares the VIVA Foundation
  page) and the ASHNR 2027 programme (merged into the joint ASNR entry,
  which is the more accurate representation). Both want deep links.
- Skipped for want of a published city: ASGBI ISC 2027, SPUMS 55th, several
  IASLC regional conferences, DAN Bonaire, PRiSM 15th, EBCOG 2027.
- Skipped for want of an end date: Central Surgical Association 84th.
- Skipped as weakly sourced: four one-day SEPAR jornadas sharing one
  generic URL; the UBT Kosovo sports medicine conference (listed only on
  fims.org, not the organiser's site) — Kosovo would be a new country, so
  worth one direct fetch.
- Excluded on the physician-CME rule, correctly: ASTCT Gene Therapy Summit
  (states it offers no CE credit), SIAAIC XXXVIII ("CONGRESSO NO ECM"),
  ASBrS BSO Fellows Summit ("non-CME"), the UK National Clinical
  Endoscopist Conference, NASS APP course, SVM Fellows & APP course.
- `update-prompt.md` still drives the weekly job off the flagship acronym
  list. Until that list is widened with the societies found here, the
  weekly diff will keep missing their future editions.

---

## 2026-12-21 — weekly update

Diff 642 live records: 0 changed, 0 gone, 12 new. Recurrence sweep 306 gaps,
38 with a future date on their own page. sciconf 609 cards, 57 candidates,
0 date-drift. No form submissions this week.

**Added 10.** Eight from the CloudCME diff, each verified on its own course
page for AMA PRA Category 1 credit and physician audience: Superbowl Medical
Summit (Cedars-Sinai, 7.00), AI Across the Imaging Workflow (UCLA, 6.00),
Updates in Gastroenterology & Hepatology (Stanford/Sonoma, 19.00), UCLA HIV
Symposium (5.25), NFP-RISE (CHOP, 6.00), Healing Through Food (OSU, 12.00),
Travel Medicine & Global Health (UW, 15.00), CHD Anesthesia C.A.R.E. (CHOP,
9.00). Two from the recurrence sweep, verified at the organising society:
Surgical Innovation Summit 2027 (ESCP with EAES/EHS/ESSO, Amsterdam) and
AAAM 2027 (Rennes — a new French city).

**Rolled forward 4.** EM & Acute Care Year in Review → Key West, 29 Nov–3 Dec
2027; LIBSS → London, 25–26 Nov 2027; NPSA → Portland, 11–13 Nov 2027 (from
Seattle); ESCP → Geneva, 22–24 Sep 2027 (from Prague).

**Date correction.** APHRS Summit 2027 Shenzhen was held as 20 February only.
Three sources disagreed: our row said one day, the sciconf registration site
said 19–21, and aphrs.org — the organising society — says 19–20, with
industry-sponsored pre-summit sessions on the 19th and the main programme on
the 20th. Took the society's own page. The sciconf card's 21st is the
registration window in the end-date slot, the documented failure mode there.

**Declined 1.** Stanford "Holding Complexity, Creating Connections" carries
10.00 AMA PRA Category 1 credits but is subtitled *The Art and Impact of
Pediatric Social Work in Healthcare* and lists its professions as Social
Welfare and Non-clinical. Credits alone would have let it through.

**Held.** AASLD TLM27 a fourth week: aasld.org now publishes a first day
(12 November 2027) and a city (Philadelphia) but still no end date, and
tlm-27 still returns 403. Guessing the length is how a five-day congress
becomes a one-day row.

**Durable follow-ups**
- The CCME "Emergency Medicine & Acute Care: The Year in Review" series runs
  **seven** 2027 editions — Vail, Maui, Las Vegas, Hilton Head, New York,
  Girdwood and Key West — all on one evergreen `/course/ema/locations` URL
  with no per-edition links. Only Key West could be taken, as a roll-forward
  of the row already pointing there. The other six are verified, dated,
  venued, and unaddable under rule 1. With Columbia's three, the shared-URL
  problem is now blocking **nine** confirmed conferences.
- `recurrence-ignore.json` is still `{}`. Every dead end found since it was
  created has been re-judged by hand each week — the SASMO pharma activity
  expiry (`ZA-6886`) for the third time this run. The suppression mechanism
  exists and has never been used.
- The sciconf drift check only compares rows whose own URL is a sciconf
  subdomain. The APHRS Summit date error sat in a row citing aphrs.org, so
  the scanner reported 0 drift while the drift was on its own listing.
- Alpine Colorectal Meeting 2027 (31 Jan–2 Feb, Switzerland) skipped: ESCP
  lists it without a city.
